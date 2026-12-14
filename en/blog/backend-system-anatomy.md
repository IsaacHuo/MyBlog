---
title: "What a Backend System Is Actually Made Of"
date: 2026-02-11
category: Tech
tags:
  - Backend
  - Architecture
  - API
description: API design, data models, the life of a request, local development, and the edge cases that decide whether a service survives production.
---

# What a Backend System Is Actually Made Of

The frontend's job is to let people see and act. The backend's job is to turn one action into a record that is reliable, traceable, and recoverable when something goes wrong. That is why backend work is never just "writing endpoints." Behind a single endpoint sit four layers and a ring of logic that cuts across all of them. Put it on one page and a lot of scattered work suddenly has a place to live.

## 1. The shape of the thing: four layers and a ring

| Layer | Responsibility | Typical pieces |
| --- | --- | --- |
| Edge | Terminate TLS, authenticate, rate limit, route | Gateway or Nginx, middleware chain, reverse proxy |
| Application | Implement use cases, orchestrate flows, own transaction boundaries | Controllers, services, domain objects |
| Data | Persist, cache, deliver messages | MySQL or PostgreSQL, Redis, queue |
| Infrastructure | Deploy, configure, observe, roll back | Containers, config service, logs, metrics, alerts |

Around those layers runs a ring that belongs to none of them: configuration, logging, error codes, authorization, idempotency, timeouts, tracing. Every layer needs them, so they should be provided by the framework and merely declared by business code.

A short version to check a design against: the edge answers "can this get in", the application answers "what should happen", the data layer answers "will we remember it", and the infrastructure answers "will we see it when it breaks". If one of those questions has no home in the design, something is missing.

## 2. Turning requirements into endpoints

Take a concrete case: every service in the team needs to read the same configuration, so we build a small config service.

Start from use cases, not routes.

| Use case | Who triggers it | What must be true afterwards |
| --- | --- | --- |
| Read one config value for an app in an environment | A service at startup | The value, or an unambiguous "not found" |
| Read all values for an app in an environment | A service at startup | One round trip instead of N |
| Write or update a value | Ops and developers | A new version exists, the old one is kept |
| Notify subscribers of a change | The config service | Subscribers see the new value within seconds |
| Inspect history and roll back | Ops | The chosen version is restored, with an audit trail |

Then map them onto resources. Name resources with nouns, put the version in the path, keep the verb in the method:

| Method | Path | Purpose | Idempotent |
| --- | --- | --- | --- |
| GET | /api/v1/configs/{app}/{env}/{key} | Read one value | Yes |
| GET | /api/v1/configs/{app}/{env} | Read everything for an environment | Yes |
| PUT | /api/v1/configs/{app}/{env}/{key} | Write or overwrite | Yes |
| GET | /api/v1/configs/{app}/{env}/{key}/revisions | Version history | Yes |
| POST | /api/v1/configs/{app}/{env}/{key}/rollback | Roll back to a version | No, needs an idempotency key |
| GET | /api/v1/configs/{app}/{env}/watch | Long-poll for changes | Yes |

A few conventions are worth fixing now, because changing them later is expensive:

- Every error shares one shape: `{"code": "CONFIG_NOT_FOUND", "message": "...", "requestId": "..."}`. The HTTP status carries the category, `code` carries the reason, and clients branch on `code` only.
- List endpoints paginate with a cursor, not an offset. Offsets get slower precisely as the table grows.
- Every write accepts an `Idempotency-Key` header and replays the first result on retry instead of writing twice.
- Store time in UTC, transmit ISO 8601, and deal with time zones only at the presentation edge.

## 3. The data model is the real design

Endpoints are the surface; the schema is the shape of the system. The config service needs two tables.

```sql
CREATE TABLE configs (
  id          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  app         VARCHAR(64)  NOT NULL,
  env         VARCHAR(16)  NOT NULL,
  cfg_key     VARCHAR(128) NOT NULL,
  cfg_value   TEXT         NOT NULL,
  version     BIGINT       NOT NULL DEFAULT 1,
  deleted_at  DATETIME     NULL,
  created_at  DATETIME     NOT NULL,
  updated_at  DATETIME     NOT NULL,
  UNIQUE KEY uk_app_env_key (app, env, cfg_key)
);

CREATE TABLE config_revisions (
  id         BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  config_id  BIGINT UNSIGNED NOT NULL,
  version    BIGINT          NOT NULL,
  cfg_value  TEXT            NOT NULL,
  operator   VARCHAR(64)     NOT NULL,
  created_at DATETIME        NOT NULL,
  KEY idx_config_version (config_id, version)
);
```

Each decision earns its place:

- The unique key enforces "exactly one current row per app, environment, and key". Most write races end up being settled by a database constraint rather than by a check-then-insert in application code.
- `version` supports optimistic locking. Write `UPDATE configs SET cfg_value = ?, version = version + 1 WHERE id = ? AND version = ?`; zero affected rows means someone got there first, so return a conflict and let the caller retry.
- `config_revisions` is append-only. A rollback writes a new version pointing at an old value, so the timeline never develops holes.
- Deletion is soft. A service may still be reading the old value, and a hard delete removes the evidence you need on Monday morning.

Choosing where data lives is part of the design too, not an implementation afterthought:

| Data | Store | Why |
| --- | --- | --- |
| Authoritative values | MySQL | Transactions, uniqueness, replayable history |
| Hot read copies | Redis | Read-heavy, seconds of staleness are acceptable |
| Change notifications | Pub/Sub or a queue | Must fan out to many subscribers |

## 4. The life of one request

Wiring it together, a `GET /api/v1/configs/order/prod/db.url` passes through the following. Every backend engineer should be able to run this path in their head, because production failures cluster at the seams between steps.

1. The client calls in; the gateway terminates TLS, routes by path, applies global rate limits and allow lists.
2. An auth middleware verifies the token or signature, resolves the caller's identity, and puts it in the request context.
3. A validation middleware checks path parameter formats and returns 400 immediately on a bad one, before any business code runs.
4. The service checks Redis, returns on a hit, otherwise reads MySQL, then fills the cache with a TTL.
5. If the row is missing, it returns 404 with a specific `code` and caches the negative result briefly, so a single missing key cannot hammer the database.
6. The response carries `requestId` and an `ETag`; read endpoints honour `If-None-Match`, which saves the client the payload when nothing changed.
7. The access log records latency, status, and cache hit or miss against the `requestId`, so a single request can be reconstructed later.

Writes differ mainly in where the transaction boundary sits.

```text
BEGIN
  ├─ check version (optimistic lock)
  ├─ update configs
  └─ insert into config_revisions
COMMIT
  └─ only now publish the change event
```

That last ordering matters. Publishing inside the transaction gives you either a message for a rolled-back write or a committed write with no message. Publishing after the commit at least leaves room for a local outbox table and a retry loop. The rule is simple: database work inside the transaction, network calls outside it, and assume they can fail.

## 5. Local development: get to a running system fast

If a new teammate cannot get the project running within half an hour of cloning it, every other engineering standard is decoration. The work here is small and the payoff is immediate.

One compose file for the dependencies:

```yaml
services:
  mysql:
    image: mysql:8.4
    environment:
      MYSQL_ROOT_PASSWORD: dev
      MYSQL_DATABASE: config_center
    ports: ["3306:3306"]
  redis:
    image: redis:7.4
    ports: ["6379:6379"]
```

And the conventions that go with it:

- Schema changes live in numbered migration files, append-only. Everyone builds a local database with the same command instead of following a document by hand.
- Local config comes from environment variables and a local file; secrets stay out of the repository, with placeholders in `.env.example`.
- Seed data ships with the repo, so a fresh checkout has a few usable configs and the endpoints are callable immediately.
- Hot reload on, and structured logs. Human-readable single lines locally, JSON in production, one code path switched by config.
- Use a debugger for breakpoints instead of guessing with print statements. Being able to see the call stack and the SQL at the moment of failure is a different order of productivity.

## 6. Reliability lives in the edge cases

Finishing the features is when the system starts being judged. The gap between a demo and a service is almost entirely a set of conditions that will eventually occur:

| Situation | Symptom | Handling |
| --- | --- | --- |
| Cache penetration | Traffic for keys that do not exist hits the database | Cache the negative result briefly, or add a bloom filter |
| Cache stampede | A hot key expires and every request refills it at once | Single-flight rebuild, or logical expiry with background refresh |
| Pool exhaustion | Requests queue, timeouts cascade | Cap the pool, set acquire timeouts, fix the slow queries first |
| Retry storms | A wobbling dependency is amplified into an outage | Exponential backoff with jitter, retry only idempotent calls |
| Duplicate submits | The same write runs twice | Idempotency key plus a unique constraint as a backstop |
| Data and events diverge | The row is written but nothing is notified, or vice versa | Local outbox table with asynchronous repair |
| Inverted timeouts | The caller gives up while the callee keeps working | Upstream timeouts strictly shorter than downstream ones |

One condition is easy to overlook: every external dependency needs a timeout and a retry policy, database and cache included. A call without a timeout holds a thread and a connection indefinitely, and the resulting failure looks less like a crash and more like "everything got slow, no errors, until nothing works."

## 7. Questions worth asking before shipping

- If this endpoint is called twice, is the result the same? If not, what is the idempotency key?
- Does every query use an index? Are there `SELECT *` statements or N+1 loops?
- How long can the cache and the database disagree? Who decided that number?
- At ten times the traffic, which component fails first?
- When it breaks, how do I get from an alert to one endpoint, one query, and one dependency within five minutes?
- How many steps does a rollback take, and does it involve editing data by hand?

None of these need an answer on day one, but they should all have one before release. This is the professional part of the job. Business logic is something almost anyone can write; the difference shows up in boundaries, failure handling, and observability.

A backend at its core takes an unreliable world and narrows it into a set of promises. The API is one promise, the schema is another, and the timeout policy is a promise as well.
