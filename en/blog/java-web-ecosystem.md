---
title: "The Java Ecosystem: From Language and Virtual Machine to Enterprise Architecture"
date: 2026-03-24
category: Tech
tags:
  - Java
  - Backend
  - JVM
description: Where JDK, JVM, Servlet, Tomcat, Spring and MyBatis each sit, and why a single project contains all of them.
---

# The Java Ecosystem: From Language and Virtual Machine to Enterprise Architecture

Java is one of the defining languages of modern software development, and after three decades it has grown into an ecosystem spanning the language, the virtual machine, the build tools, industry standards, application frameworks, database access, distributed systems, and cloud deployment.

What makes it hard for a newcomer is the sheer number of names that coexist: JDK, JVM, JRE, Java SE, Java EE, Servlet, Tomcat, Spring, Spring Boot, MyBatis, Hibernate, Maven. They have different responsibilities, sit at different levels of abstraction, come from different moments in history, and routinely appear in the same project.

Understanding it means starting from how a program actually executes, and then following the thread outward: how Java runs, how it serves network requests, how it manages components, and how a full enterprise application is put together.

## 1. The shape of the ecosystem

The word "Java" means different things depending on context: a programming language, a runtime platform, or the whole development ecosystem around it.

A typical Java web application can be laid out in layers:

| Layer | Responsibility | Examples |
| --- | --- | --- |
| Business application | Actual product requirements | banking, e-commerce, campus systems |
| Application framework | Organise the app, manage components | Spring Framework, Spring Boot |
| Web framework | Handle requests and endpoints | Spring MVC, WebFlux |
| Web infrastructure | Accept HTTP connections | Tomcat, Jetty, Netty |
| Enterprise standards | Shared specifications | Servlet, Jakarta EE, JPA |
| Data access | Query and persist data | JDBC, MyBatis, Hibernate |
| Language | Express program logic | Java, Kotlin, Scala |
| Tooling | Compile, debug, build | JDK, Maven, Gradle |
| Runtime | Execute and manage memory | JVM |
| Operating system | Manage system resources | Linux, Windows, macOS |
| Hardware | Provide computation | CPU, memory, disk, network |

Around all of that sits supporting infrastructure: Redis, Kafka, Docker, Kubernetes, Nginx, each providing caching, messaging, deployment, or proxying.

No single project uses all of it. The point of the table is to know where any given piece belongs.

## 2. Origins and design intent

Java was developed at Sun Microsystems and released in 1995. Its goals were portability, object orientation, automatic memory management, and relatively predictable execution.

Before Java, C and C++ dominated: programs were compiled for a specific operating system and processor, and developers carried much of the memory management burden themselves.

Java introduced a virtual-machine-based execution model with automatic memory management, a standard library, and a single language specification, which removed a class of complexity from application development.

Its famous slogan:

**Write Once, Run Anywhere.**

Source code compiles to bytecode that is independent of the operating system and processor, and any compatible JVM can execute it.

That made Java a good fit for software that has to be maintained for a long time, run on many platforms, and be built by large teams.

Portability is still conditional. It depends on the JDK version, native dependencies, operating-system interfaces, and the environment you deploy into.

## 3. How a Java program actually runs

Processors execute machine instructions. Every higher-level language needs some mechanism — compiler, interpreter, or both — to get from source text to those instructions.

A minimal program:

```java
public class Main {

    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}
```

Save it as `Main.java` and compile:

```bash
javac Main.java
```

which produces

```text
Main.class
```

That file holds Java bytecode. Then:

```bash
java Main
```

The JVM loads and executes the bytecode.

```text
Java source (.java)
          ↓
    javac compiler
          ↓
Java bytecode (.class)
          ↓
       JVM
          ↓
interpretation / JIT compilation
          ↓
     machine code
          ↓
        CPU
```

Compared with C, Go, or Rust, which compile straight to native code, Java inserts a virtual machine between source and machine instructions.

That layer is what makes cross-platform execution, runtime optimisation, memory management, and safety checks practical.

## 4. JDK, JRE, JVM

These three names are the entry point to everything else.

### JVM: the virtual machine

The JVM is an abstract machine specification, plus implementations of it, that loads and executes Java bytecode.

Its jobs:

- Load and verify bytecode.
- Execute instructions.
- Manage objects and memory.
- Run garbage collection.
- Support threads.
- Optimise execution while the program runs.

HotSpot is the most widely used implementation; Eclipse OpenJ9 is another.

The JVM is not limited to Java. Any language that can produce conforming bytecode runs on it, which is why Kotlin, Scala, Groovy and Clojure are part of the JVM ecosystem.

### JRE: the runtime environment

The JRE is the environment needed to run Java programs: the JVM, the standard library, and supporting components.

Conceptually it is everything required to execute an already-compiled Java application.

Modern distribution has changed this. Developers usually install a JDK directly, or use tools to produce a trimmed runtime.

Standalone JRE installation is no longer a required step in modern Java development.

### JDK: the development kit

The JDK contains the tools to develop, compile, debug, and run Java programs.

| Tool | Purpose |
| --- | --- |
| java | Launch a Java program |
| javac | Compile Java source |
| javap | Inspect bytecode and class structure |
| jar | Create and manage JAR files |
| javadoc | Generate API documentation |
| jcmd | Interact with and diagnose a running JVM |
| jstack | Dump thread stacks |
| jlink | Build a custom runtime image |
| jpackage | Package an app as a platform-specific installer |

Conceptually:

```text
JDK (development kit)
├── compilers and development tools
└── Java runtime
    ├── standard library
    └── JVM
```

That is a conceptual containment, not a guarantee about how a particular JDK lays out its directories today.

### OpenJDK and the distributions

OpenJDK is the open-source implementation project of the Java platform.

Around it, many distributions exist: Oracle JDK, Eclipse Temurin, Amazon Corretto, Microsoft Build of OpenJDK, Azul Zulu, and others.

They share the Java language and platform compatibility, but differ in licensing, commercial support, security update cadence, platform coverage, and runtime tuning.

So: Java is the language and platform; OpenJDK is the reference open-source implementation; a distribution is the actual product you install.

## 5. Inside the JVM: memory, class loading, optimisation

Most problems that look like framework problems are eventually JVM behaviour. It pays to know the basics.

### Class loading

To run a program, the JVM loads the bytecode of the classes involved.

```text
Loading
      ↓
Linking
├── verification
├── preparation
└── resolution
      ↓
Initialization
      ↓
Use
```

Class loaders find and define classes.

This is what lets a program use classes from different packages and third-party dependencies at runtime, and it is the foundation of plugin systems, component discovery, and dynamic extension in many frameworks.

### Memory layout

The JVM specification defines several runtime data areas.

| Area | Responsibility |
| --- | --- |
| Heap | Objects and arrays |
| JVM stack | Stack frames for method calls |
| PC register | Current execution position per thread |
| Method area | Class-level structures and metadata |
| Native method stack | Native method execution |

```java
public void createUser() {
    User user = new User("Alice");
}
```

The local reference `user` belongs to the current method's frame; the object created by `new` is conceptually allocated on the heap.

In a real implementation, compilation can eliminate allocations entirely, so treat this as a model for reasoning rather than a promise about instructions.

HotSpot stores class metadata in Metaspace, which is the concrete realisation of the method-area concept.

Understanding heap, stack, references, and object lifetime is what lets you diagnose out-of-memory errors, leaks, and performance problems.

### Garbage collection

Java collects garbage automatically.

Once an object can no longer be reached from the GC roots, it becomes eligible for collection, and a collector will eventually reclaim it.

| Collector | Design focus |
| --- | --- |
| Serial GC | Simple, low resource use |
| Parallel GC | Throughput |
| G1 GC | Balance of throughput and pause |
| ZGC | Low latency, short pauses |
| Shenandoah | Concurrent collection, low pause |

Availability depends on JDK version, distribution, and configuration.

Automatic collection does not mean Java cannot leak memory. If your program holds references to objects that no longer matter, the collector cannot free them.

### JIT compilation

The JVM can interpret bytecode, and for hot code it also compiles to optimised native code.

JIT can apply inlining, escape analysis, loop optimisation, and other transformations based on how the program actually behaves.

That is why a Java program may behave differently in its first minute and after hours of running.

In production, distinguish startup time, steady-state throughput, memory footprint, and response latency — they are different numbers with different causes.

GraalVM Native Image pushes this further with ahead-of-time compilation, which can improve startup and reduce some runtime overhead under the right conditions, at the cost of build complexity and compatibility constraints.

## 6. Object orientation in Java

Java is built on object-oriented design, and also supports generics, lambdas, and functional style.

The core idea of OOP is to organise data and behaviour into objects and let objects collaborate.

### Classes and objects

A class defines the structure and behaviour of a kind of object.

```java
public class User {

    private String name;

    public User(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }
}
```

```java
User user = new User("Alice");

System.out.println(user.getName());
```

The class is the definition; the object is a concrete instance at runtime.

### Encapsulation

Encapsulation means controlling access to an object's internal state through an explicit interface.

Making a balance private and exposing deposit and withdraw methods keeps the rules in one place and stops outside code from corrupting the state.

### Inheritance

```java
class Animal {
    void speak() {}
}

class Dog extends Animal {
    @Override
    void speak() {
        System.out.println("Woof");
    }
}
```

Inheritance gives some code reuse and type extension.

Overusing it produces deep hierarchies and tight coupling, which is why modern design favours composition and interfaces.

### Polymorphism

```java
interface NotificationService {
    void send(String message);
}
```

Email, SMS, and push implementations can each satisfy this interface.

Business code depends only on `NotificationService` and does not know which implementation it holds.

That is also the foundation Spring's dependency injection relies on.

### Generics

```java
List<String> names = new ArrayList<>();
```

The collection now declares that it holds strings.

Generics improve type safety and reuse. Java implements them with type erasure, which is why some type information is unavailable at runtime and why certain constructs are restricted.

### Annotations and reflection

Annotations attach metadata to classes, methods, and fields.

```java
@Override
```

```java
@RestController
```

The language provides the mechanism; frameworks consume it, either at compile time or through reflection at runtime.

Reflection lets a program inspect classes, methods, fields, and constructors, and perform limited dynamic operations.

Spring uses annotations, reflection, proxies, and bytecode manipulation to do component discovery, dependency injection, and cross-cutting behaviour.

## 7. Java SE, Java EE, Jakarta EE

The platform itself split into specifications over time.

### Java SE

Java SE is the standard platform: language specification, VM specification, and core APIs.

| Area | Typical API |
| --- | --- |
| Collections and data structures | java.util |
| Files and I/O | java.io, java.nio |
| Networking | java.net |
| Concurrency | java.util.concurrent |
| Database access | java.sql |
| Date and time | java.time |
| Mathematics | java.math |
| Reflection | java.lang.reflect |

Java SE alone is enough for command-line tools, desktop utilities, network services, and general software.

### Java EE

As enterprise requirements grew, the Java community produced specifications for enterprise applications.

Formerly J2EE, then Java EE, it addressed web requests, persistence, transactions, messaging, security, and component management.

Its key design property was standardised interfaces, so that different vendors' servers could implement the same enterprise capabilities.

### Jakarta EE

Java EE moved to the Eclipse Foundation and became Jakarta EE.

| Specification | Responsibility |
| --- | --- |
| Jakarta Servlet | HTTP request and response handling |
| Jakarta Persistence (JPA) | Object-relational persistence |
| Jakarta REST (JAX-RS) | RESTful web services |
| Jakarta Transactions (JTA) | Transaction management |
| Jakarta Messaging (JMS) | Messaging |
| Jakarta CDI | Components and dependency injection |
| Jakarta Validation | Validation |
| Jakarta WebSocket | WebSocket communication |
| Jakarta Faces | Server-side web UI components |
| Jakarta Security | Enterprise application security |

These are specifications. WildFly, Payara, Open Liberty, and similar servers implement them.

One historical change matters in practice: Jakarta EE 9 moved many enterprise APIs from the `javax.*` namespace to `jakarta.*`.

Migrating an old project to modern Jakarta EE or a matching Spring version therefore often means changing imports and dependency versions.

The relationship is simple: Java SE is the standard platform, Jakarta EE is the enterprise extension of it.

## 8. Java web from the bottom: Socket to HTTP

"Java web" means building web applications and network services with Java. Underneath, it is still operating systems, TCP/IP, and HTTP.

### Socket programming

The standard library gives you sockets.

```java
ServerSocket server =
    new ServerSocket(8080);

Socket client = server.accept();
```

- `ServerSocket` listens on a port.
- `accept()` waits for a client connection.
- `Socket` represents the established connection.

Data moves through input and output streams. If the client sends an HTTP request, the server reads the bytes and parses them as HTTP.

### A minimal HTTP server

Java also ships an HTTP server API that is adequate for simple cases.

```java
HttpServer server = HttpServer.create(
    new InetSocketAddress(8080), 0
);

server.createContext("/hello", exchange -> {

    byte[] data =
        "Hello World".getBytes(StandardCharsets.UTF_8);

    exchange.sendResponseHeaders(200, data.length);

    try (var output = exchange.getResponseBody()) {
        output.write(data);
    }
});

server.start();
```

Imports and full class structure are omitted. Visiting `http://localhost:8080/hello` gets a response.

But a real application needs connection management, concurrency, parameter parsing, file uploads, authentication, error handling, and resource lifecycle management.

Those shared requirements are exactly what produced the Servlet specification.

## 9. Servlet: the classic Java web contract

Servlet is the base specification for handling requests and responses.

A servlet is created, initialised, and managed by a container, and invoked when a matching request arrives.

```java
@WebServlet("/hello")
public class HelloServlet extends HttpServlet {

    @Override
    protected void doGet(
        HttpServletRequest request,
        HttpServletResponse response
    ) throws IOException {

        response.setContentType(
            "text/plain;charset=UTF-8"
        );

        response.getWriter().write("Hello World");
    }
}
```

| Piece | Role |
| --- | --- |
| @WebServlet | Declares the path mapping |
| HttpServlet | Base class for HTTP servlets |
| doGet() | Handles GET |
| doPost() | Handles POST |
| HttpServletRequest | Wraps the request |
| HttpServletResponse | Builds the response |

### Lifecycle

```text
Create servlet object
        ↓
      init()
        ↓
service() / doGet() / doPost()
        ↓
     destroy()
```

One servlet instance normally handles many requests. Never assume a fresh instance per request.

That is why shared mutable fields in a servlet are a concurrency bug waiting to happen.

The specification also defines filters, listeners, sessions, and request dispatching.

## 10. Tomcat, Jetty, and application servers

The Servlet specification defines behaviour; something has to implement it.

### Tomcat

Apache Tomcat is the most widely used servlet container. It accepts connections, parses HTTP, manages servlet lifecycle, and dispatches to the right servlet.

```text
Client
   ↓ HTTP
Tomcat
   ↓
Servlet container
   ↓
Servlet
   ↓
Business code
   ↓
HTTP response
```

Tomcat runs standalone or embedded inside an application.

### Jetty

Jetty offers the same HTTP server and servlet container capabilities with a strong tradition of embedding.

### Full Jakarta EE servers

WildFly, Payara, and Open Liberty implement much more than servlets: transactions, dependency injection, messaging, and the rest of the enterprise specifications.

Tomcat is a web container; a full Jakarta EE server is a broader runtime.

### Netty

Netty is an asynchronous, event-driven networking framework.

It provides lower-level abstractions for building HTTP servers, RPC frameworks, real-time protocols, and custom protocol implementations.

Netty and Tomcat overlap in the sense that both can serve network traffic, but they operate at different levels: Tomcat gives you a mature servlet runtime, Netty gives you the building blocks for a network program.

## 11. From JSP to decoupled frontends

Early Java web applications combined servlets with JSP (now Jakarta Pages).

JSP let developers write dynamic content into page templates. The server merged business data with the template, produced HTML, and returned it.

```text
Browser
   ↓
Servlet
   ↓
Business logic
   ↓
JSP template
   ↓
HTML generated
   ↓
Returned to browser
```

As the JavaScript frontend ecosystem matured, more applications moved to a decoupled arrangement: the Java backend serves JSON, and Vue, React, or a mobile client renders the interface.

```text
Vue / React / mobile app
          ↓ HTTP API
       Java backend
          ↓
        Database
```

Here one Java backend can serve web, iOS, Android, mini-programs, and anything else that speaks HTTP.

Server-side HTML rendering is still worth having. Modern Spring applications can use Thymeleaf or similar engines to render pages on the server.

## 12. Spring Framework: from web requests to application structure

As enterprise systems grew, handling requests stopped being the hard part. The hard part became creating and wiring large numbers of objects, managing configuration, controlling transactions, and avoiding duplicated cross-cutting logic.

Spring Framework grew out of that problem.

It is a general-purpose Java application framework whose core capabilities are:

- An IoC container and dependency injection.
- Component lifecycle management.
- Aspect-oriented programming.
- Transaction management.
- Data access integration.
- Web application development.
- Configuration and testing support.

It is not limited to web applications. Batch jobs, background workers, and non-HTTP services use Spring as well.

### IoC: inverting control

Suppose a service needs an email service:

```java
public class UserService {

    private EmailService emailService =
        new EmailService();
}
```

Here `UserService` creates its own dependency.

Once a system has many interdependent components, constructing and connecting them by hand produces tight coupling and painful testing.

Inversion of Control hands the creation, lifecycle, and wiring of components to an external container or framework.

In Spring, that container is the IoC container.

### DI: dependency injection

Dependency injection is the usual mechanism for achieving IoC.

```java
@Service
public class EmailService {

    public void send(String message) {
        // send the email
    }
}
```

```java
@Service
public class UserService {

    private final EmailService emailService;

    public UserService(
        EmailService emailService
    ) {
        this.emailService = emailService;
    }
}
```

`UserService` declares that it needs an `EmailService` through its constructor.

The container constructs objects according to component definitions and injects the dependencies.

The class now concentrates on its own job, dependencies are easy to swap, and tests can pass in a fake.

### Beans and the ApplicationContext

Objects managed by Spring's container are called beans.

`ApplicationContext` is the central container interface: it creates components, resolves configuration, wires dependencies, and manages lifecycle.

| Annotation | Purpose |
| --- | --- |
| @Component | A general Spring component |
| @Service | A business service |
| @Repository | A data access component |
| @Controller | A web controller |
| @RestController | A controller that returns response bodies |
| @Configuration | A configuration class |
| @Bean | A bean defined by a configuration method |

The default scope is singleton: one instance per bean definition per container.

Singleton does not mean thread-safe. A business component still has to manage shared mutable state deliberately.

### AOP: cross-cutting concerns

Aspect-oriented programming organises logic shared across many modules:

- Transactions.
- Method logging.
- Performance monitoring.
- Permission checks.
- Audit trails.

Spring AOP inserts that logic around the target method using proxies.

```text
Caller
   ↓
Proxy
   ↓
Before advice
   ↓
Target method
   ↓
After advice
   ↓
Return value
```

This keeps common logic out of business code.

Proxies also create a boundary: a call from one method of a class to another method of the same class does not pass through the external proxy, so the advice may not run.

## 13. Spring MVC: the request pipeline

Spring MVC is the Servlet-based web framework inside Spring Framework.

MVC stands for Model–View–Controller, a way of separating data, presentation, and control.

| Part | Responsibility |
| --- | --- |
| Model | Data and domain state |
| View | Presentation |
| Controller | Receive requests, coordinate the work |

Classic Spring MVC renders HTML. In a REST API, controllers return data to be serialised instead.

### DispatcherServlet

The core is `DispatcherServlet`, an implementation of the front controller pattern: one entry point for many requests.

"Front controller" here is a server-side design pattern. It has nothing to do with Vue or React.

```text
HTTP request
      ↓
Tomcat
      ↓
Servlet filter
      ↓
DispatcherServlet
      ↓
HandlerMapping
      ↓
HandlerAdapter
      ↓
Controller
      ↓
Service / Repository
      ↓
HttpMessageConverter
      ↓
HTTP response
```

- HandlerMapping finds the handler matching the request.
- HandlerAdapter coordinates invoking it.
- The controller runs the endpoint logic.
- HttpMessageConverter serialises the result, for example to JSON.

### Annotation-based routing

```java
@RestController
@RequestMapping("/api/users")
public class UserController {

    @GetMapping("/{id}")
    public Map<String, Object> getUser(
        @PathVariable Long id
    ) {
        return Map.of(
            "id", id,
            "name", "Alice"
        );
    }
}
```

A request to `GET /api/users/123` matches the method, converts the path variable to `Long`, and — given a configured converter — serialises the map:

```json
{
    "id": 123,
    "name": "Alice"
}
```

The idea is identical to routing in Hono, Express, or FastAPI. Only the abstraction and the syntax differ.

## 14. Spring Boot: making Spring practical

Early Spring applications required a lot of configuration: choosing dependency versions, registering components, configuring the web container, configuring the data source.

Spring Boot sits on top of Spring Framework and simplifies creating, configuring, building, and running an application.

Its main ideas: auto-configuration, starter dependencies, an embedded web server, externalised configuration, and production support.

### Auto-configuration

Spring Boot inspects the dependencies, properties, and existing components on the classpath and configures accordingly.

If the appropriate web dependency is present, it sets up the web infrastructure. If a data access dependency is present and a connection is configured, it sets up the data access components.

It is a condition-based configuration mechanism, and every default can still be overridden or excluded.

### Starters

Starters bundle commonly used dependency sets.

| Area | Typical use |
| --- | --- |
| Web / Web MVC | HTTP APIs and web applications |
| WebFlux | Reactive web applications |
| Data JPA | JPA data access |
| Security | Authentication and authorisation |
| Validation | Request and data validation |
| Actuator | Health checks and runtime monitoring |
| Test | Application testing |

Exact artifact names and default components change between Boot versions.

The value is that you stop hand-assembling a dozen interlocking dependencies and version combinations.

### Starting an application

```java
@SpringBootApplication
public class Application {

    public static void main(String[] args) {

        SpringApplication.run(
            Application.class,
            args
        );
    }
}
```

`@SpringBootApplication` combines configuration, auto-configuration, and component scanning.

At startup, Spring Boot initialises the container according to the application type, loads configuration, and creates the infrastructure.

On the Servlet stack it also starts an embedded Tomcat.

Which means the application runs as a standalone process:

```bash
java -jar application.jar
```

You no longer install a Tomcat separately before deploying. It is inside the jar.

## 15. The Spring projects

Spring is an ecosystem of cooperating projects.

| Project | Responsibility |
| --- | --- |
| Spring Framework | IoC, AOP, transactions, core infrastructure |
| Spring MVC | Servlet-based web request handling |
| Spring WebFlux | Reactive web applications |
| Spring Boot | Auto-configuration, startup, build, runtime support |
| Spring Security | Authentication, authorisation, security |
| Spring Data | Data access abstraction |
| Spring Data JPA | JPA repository support |
| Spring Batch | Batch processing |
| Spring Integration | Enterprise integration |
| Spring Cloud | Common distributed system capabilities |
| Spring AMQP | AMQP messaging integration |
| Spring for Apache Kafka | Kafka integration |
| Spring AI | AI model and application integration |

Each addresses a different engineering problem.

A simple API needs Spring Boot and Spring MVC. A large enterprise system may add security, transactions, data access, messaging, and distributed infrastructure.

The size of a stack should follow the complexity of the problem, not ambition.

## 16. Data access in Java

Persistence is a core part of backend work, and Java has several layers of solutions.

### JDBC

JDBC is the standard database access API. It defines how a Java program opens a connection, runs SQL, and reads results.

```java
String sql =
    "SELECT id, name FROM users WHERE id = ?";

try (
    Connection connection =
        dataSource.getConnection();

    PreparedStatement statement =
        connection.prepareStatement(sql)
) {
    statement.setLong(1, 123L);

    try (ResultSet result = statement.executeQuery()) {

        while (result.next()) {
            System.out.println(
                result.getString("name")
            );
        }
    }
}
```

`dataSource` is a preconfigured data source. The JDBC driver translates the generic API into whatever protocol the database speaks, so MySQL and PostgreSQL each have their own driver.

```text
Business code
      ↓
JDBC API
      ↓
JDBC driver
      ↓
Database
```

JDBC is direct, but you end up writing a lot of boilerplate around execution, resource closing, and result mapping.

### JdbcTemplate

Spring's JdbcTemplate reduces that boilerplate: connection handling, exception translation, SQL execution, resource cleanup.

You still control the SQL; you just stop reimplementing the plumbing.

### MyBatis

MyBatis is a SQL mapping and persistence framework. You write the SQL, and mapping configuration or annotations convert parameters and results.

```java
@Mapper
public interface UserMapper {

    @Select("""
        SELECT id, name
        FROM users
        WHERE id = #{id}
        """)
    User findById(Long id);
}
```

MyBatis generates the interface implementation and executes the statement through JDBC.

Its appeal is exactly that it keeps SQL under your control while removing repetitive access code.

### ORM, JPA, Hibernate

Object-relational mapping maps Java objects to relational tables.

```java
@Entity
@Table(name = "users")
public class User {

    @Id
    private Long id;

    private String name;
}
```

The ORM uses that mapping to manage persistence.

JPA (now Jakarta Persistence) defines the standard interfaces and behaviour for object-relational persistence.

Hibernate ORM is the most widely used implementation of JPA.

Spring Data JPA builds a repository abstraction on top of JPA.

```java
public interface UserRepository
        extends JpaRepository<User, Long> {

    Optional<User> findByName(String name);
}
```

Many common queries are derived from the method signature alone.

```text
Business code
       │
       ├── JDBC / JdbcTemplate
       │
       ├── MyBatis
       │
       └── Spring Data JPA
                  ↓
                 JPA
                  ↓
              Hibernate
                  ↓
               JDBC driver
                  ↓
                Database
```

| Technology | Character |
| --- | --- |
| JDBC | Direct database access, full control |
| JdbcTemplate | Simplifies JDBC |
| MyBatis | Explicit SQL and result mapping |
| JPA | Standard for object persistence |
| Hibernate | ORM and JPA implementation |
| Spring Data JPA | Simplifies repository code |

ORMs remove repetitive SQL but introduce their own problems: implicit queries, the N+1 query problem, entity lifecycle management, and complex mapping.

You still need to understand SQL, indexes, and how the database executes a query.

### Connection pooling

Opening a physical connection per request is expensive.

A connection pool keeps a set of reusable connections, improving resource efficiency and bounding concurrency.

HikariCP is the standard JDBC pool in the Java ecosystem.

Pool size has to match database capacity, request duration, and concurrency. Too many connections can hurt the database more than help the application.

## 17. Transactions

A transaction groups database operations that must succeed or fail together.

A bank transfer needs all three:

1. Debit account A.
2. Credit account B.
3. Record the transaction.

If one step fails, the others must be undone.

Relational transactions are described by ACID.

| Property | Meaning |
| --- | --- |
| Atomicity | All or nothing |
| Consistency | Data satisfies constraints |
| Isolation | Concurrent transactions do not interfere incorrectly |
| Durability | Committed results survive |

Spring offers declarative transactions:

```java
@Transactional
public void transfer(
    Long from,
    Long to,
    BigDecimal amount
) {
    accountRepository.withdraw(from, amount);

    accountRepository.deposit(to, amount);
}
```

Spring coordinates begin, commit, and rollback through a transaction interceptor and a transaction manager.

But `@Transactional` is not magic. You still need to understand isolation levels, locking, rollback rules, proxy boundaries, and propagation.

And a local database transaction cannot make a remote API call, a second database, or a message broker part of the same atomic unit. Distributed consistency requires idempotency, the outbox pattern, sagas, compensation, or another coordination strategy.

## 18. Concurrency and web performance

Backend systems handle many requests at once. Java has unusually complete language and library support for concurrency.

### Threads

```java
Thread thread = new Thread(() -> {
    System.out.println("Running");
});

thread.start();
```

Multiple threads can touch shared objects, so races, visibility, and atomicity matter.

The Java Memory Model defines the semantics of shared variable access across threads.

`synchronized`, `volatile`, locks, atomic classes, and concurrent collections are the tools for coordinating them.

### Thread pools

Creating and destroying threads is not free.

A pool reuses a bounded set of threads and controls concurrency.

Java provides `ExecutorService` and related APIs.

A classic servlet application dedicates a worker thread to each request. While that thread waits on a database or an external API, it is doing nothing else.

### Asynchronous I/O and reactive programming

To use resources better when there is a lot of waiting, the ecosystem produced asynchronous networking and reactive programming.

Spring WebFlux is the reactive web framework in Spring, usually paired with Reactor and Reactor Netty.

It organises request handling around non-blocking I/O and events.

```java
@GetMapping("/hello")
public Mono<String> hello() {
    return Mono.just("Hello World");
}
```

Reactive programming helps with high concurrency and asynchronous data streams, but only if the database drivers, external clients, and the whole chain are actually non-blocking.

A blocking call inside a reactive pipeline quietly destroys the advantage.

### Virtual threads

Modern Java provides virtual threads: a much lighter abstraction for huge numbers of concurrent tasks.

Virtual threads are scheduled by the JVM and can release the underlying platform thread while blocked, which lets you express large numbers of I/O-bound tasks in ordinary synchronous code.

They improve how concurrency is organised and how thread resources are used. They do not make CPU-bound computation faster, and they do not remove the capacity limits of a database or a network link.

| Approach | Character |
| --- | --- |
| Platform threads and pools | Traditional, direct, mature ecosystem |
| Async and reactive | Non-blocking I/O, asynchronous streams |
| Virtual threads | Lightweight threads, synchronous style |

The right concurrency model depends on the workload, the resources, and the cost of maintaining the code. Reactive is not automatically better; it is a trade.

## 19. Maven, Gradle, and building

A real project has many source files, third-party libraries, resources, and tests. Something has to organise that.

### JAR files

A JAR is an archive of class files and resources.

```text
application.jar
├── META-INF/
├── com/example/
│   ├── Main.class
│   └── UserService.class
└── application.yml
```

A plain JAR does not necessarily contain its dependencies. A Spring Boot executable JAR uses a specific layout to package application code, dependencies, and the launcher together.

### Maven

Maven is the traditional build and dependency management tool.

It describes the project, dependencies, and build plugins in `pom.xml`.

Dependencies are identified by coordinates:

```text
groupId
artifactId
version
```

Maven resolves them and downloads artifacts from repositories. Maven Central is the main public one.

### The Maven lifecycle

| Command | Purpose |
| --- | --- |
| mvn clean | Remove build output |
| mvn compile | Compile main sources |
| mvn test | Run tests |
| mvn package | Package the application |
| mvn verify | Run further verification |
| mvn install | Install artifacts into the local repository |
| mvn deploy | Publish artifacts to a remote repository |

Running a later phase also runs the earlier phases it depends on.

Note that `mvn deploy` publishes artifacts. It does not deploy your application to a server; the word is overloaded.

### Gradle

Gradle provides dependency management and build automation with a Kotlin or Groovy DSL.

It has a more flexible model and is the standard for Android builds.

### Comparison

| Java | JavaScript | Python |
| --- | --- | --- |
| Maven / Gradle | npm / pnpm plus build tools | pip / uv plus build tools |
| pom.xml / build.gradle | package.json | pyproject.toml |
| Maven Central | npm registry | PyPI |
| JAR | npm package | wheel |

The mapping is not exact, but every ecosystem has to solve dependency, build, test, and distribution problems.

## 20. Layered architecture in a modern Java web project

As business logic accumulates, the project needs explicit boundaries.

The usual layers: Controller, Service, Repository, plus domain models and data transfer objects.

```text
HTTP request
      ↓
Controller
      ↓
Service
      ↓
Repository
      ↓
Database
```

### Controller

Receives requests, reads parameters, coordinates the call, builds the response.

It should stay thin. Business rules belong elsewhere.

### Service

Owns business flow, permission rules, transaction boundaries, and coordination between components.

Posting content, creating an order, executing a transfer — that is service work.

### Repository or Mapper

Responsible for data access.

With MyBatis, the data access layer commonly appears as a mapper interface.

### Entity, DTO, VO

| Type | Responsibility |
| --- | --- |
| Entity | A persisted or domain entity |
| DTO | Data transfer object |
| VO | Often a view/response object in web projects |
| Domain model | Business concepts, rules, state |
| POJO | A plain Java object |

VO can also mean value object in domain-driven design, so the meaning depends on the project.

These names describe architectural roles. Java itself does not enforce any of them.

### Project layout

```text
java-backend/
├── pom.xml
├── src/
│   ├── main/
│   │   ├── java/com/example/
│   │   │   ├── Application.java
│   │   │   ├── controller/
│   │   │   ├── service/
│   │   │   ├── repository/
│   │   │   ├── domain/
│   │   │   ├── dto/
│   │   │   ├── config/
│   │   │   ├── security/
│   │   │   └── exception/
│   │   └── resources/
│   │       ├── application.yml
│   │       └── db/migration/
│   └── test/
└── target/
```

Larger projects split by business domain instead — accounts, community, orders, payments — with the same layering inside each.

Clean Architecture, hexagonal architecture, and domain-driven design are all used in complex Java systems to keep business rules independent of infrastructure.

## 21. Spring Security

Security is not an add-on; it is part of the system design.

Spring Security provides authentication, authorisation, security filters, and integrations for several protocols.

The distinction that matters:

- Authentication: who is making the request.
- Authorisation: what that identity is allowed to do.

```text
HTTP request
      ↓
Security filter chain
      ↓
Credential verification
      ↓
Security context
      ↓
Access check
      ↓
Controller
```

It integrates sessions, cookies, bearer tokens, JWT, OAuth 2.0, and OpenID Connect.

OAuth 2.0 is an authorisation framework. OpenID Connect layers standardised authentication on top of it. JWT is a token format for carrying claims.

A reliable backend also has to think about password storage, input validation, resource ownership checks, CSRF, CORS policy, key management, and audit logging.

A framework provides mechanisms. The security boundary itself is still a design decision.

## 22. From monolith to distributed systems

Java is heavily used for large enterprise systems, so its ecosystem is closely tied to distributed architecture.

### Monolith

A monolith builds several business modules into one deployable unit.

```text
Spring Boot application
├── users
├── community
├── orders
├── payments
└── notifications
          ↓
       Database
```

It is simple to deploy, has short call paths, and manages transactions directly.

With clear internal module boundaries, a monolith handles a lot of complexity very well.

### Microservices

Microservices split the system into independently deployable services with explicit business boundaries.

```text
Client
   ↓
API gateway
   ├── user service
   ├── order service
   ├── payment service
   └── notification service
```

Services communicate over HTTP, RPC, or messaging.

You gain independent deployment, team autonomy, and per-service scaling. You pay in network latency, service discovery, failure propagation, cross-service consistency, and operational complexity.

### Spring Cloud

Spring Cloud provides integrations and abstractions for common distributed concerns: gateways, configuration, service discovery, load balancing, fault tolerance.

The Java ecosystem also has Apache Dubbo and gRPC for RPC, and Nacos for discovery and configuration.

None of it is mandatory. Kubernetes or another platform can provide the same infrastructure.

## 23. Redis, messaging, and other infrastructure

Real applications need more than a database.

| Technology | Responsibility |
| --- | --- |
| Redis | Caching, ephemeral data, some coordination |
| Kafka | Distributed event streaming |
| RabbitMQ | Message queues and async tasks |
| Elasticsearch / OpenSearch | Search and log analysis |
| Nacos | Service discovery and configuration |
| Nginx / Caddy | Web serving and reverse proxying |
| HikariCP | JDBC connection pooling |

Each improves one capability and adds resources, failure modes, and maintenance cost.

Redis reduces database load and introduces cache invalidation and consistency problems.

A message queue decouples systems and introduces duplicates, failed consumers, ordering, and idempotency.

Infrastructure should be introduced because a real bottleneck exists, not because it is on a diagram.

Also: Redis, Kafka, and RabbitMQ are not Java-specific. Python, Go, JavaScript, and Rust use the same servers.

## 24. Testing, observability, deployment

The lifecycle does not end at "it compiles".

### Testing

| Tool | Purpose |
| --- | --- |
| JUnit | Unit and automated tests |
| Mockito | Mocking dependencies |
| Spring Test | Spring application test support |
| MockMvc | MVC endpoint tests |
| Testcontainers | Real dependencies in containers |
| JaCoCo | Coverage reporting |

Tests come in layers: unit, integration, API, end-to-end.

Transaction behaviour, concurrency, and permissions are usually only trustworthy when verified by integration tests against real dependencies.

### Logs, metrics, traces

| Signal | Purpose |
| --- | --- |
| Logs | Discrete events and errors |
| Metrics | Request rate, latency, resource usage |
| Traces | Request flow across components |

SLF4J, Logback, Micrometer, Actuator, and OpenTelemetry cover different parts of this in Java, and Prometheus with Grafana turns metrics into dashboards and alerts.

### Deployment

The simplest deployment is a Linux server.

```text
Internet users
      ↓ HTTPS
Nginx / Caddy
      ↓
Spring Boot
      ↓
Database and other services
```

systemd keeps the process alive and restarts it on failure.

Docker packages the application and its runtime into an image.

Kubernetes manages many container instances, providing deployment, discovery, scheduling, and scaling — at the cost of a new operational surface.

A small or medium Java system does not need microservices or Kubernetes to be well built.

## 25. How the ecosystem accumulated

A large part of Java's apparent complexity is that technologies from different eras remain in use.

| Era | Representative technology |
| --- | --- |
| Core platform | JDK, JVM, standard library |
| Early enterprise | J2EE, Servlet, JSP, EJB |
| Framework era | Spring, Struts, Hibernate |
| Layered web applications | Spring MVC, MyBatis, SSM |
| Automated configuration | Spring Boot, embedded servers |
| Distributed and cloud native | Spring Cloud, Docker, Kubernetes |
| Modern runtime | virtual threads, AOT, GraalVM |
| AI integration | Spring AI, LangChain4j |

Older combinations still appear in projects and in teaching material:

**SSH:** Struts + Spring + Hibernate.

**SSM:** Spring + Spring MVC + MyBatis.

**Spring Boot + MyBatis:** Boot for configuration and startup, Spring MVC for requests, MyBatis for data access.

They share the same foundation and differ in web framework, configuration style, data access technology, and project conventions.

Knowing the history helps you read an old codebase and judge which knowledge is still durable and which belongs to a specific era.

## 26. Java web versus other backend ecosystems

Nothing about Java changes the underlying principles.

Comparing Spring Boot with Hono, Express, or FastAPI shows how much is shared.

| Concern | Java web | JavaScript / TypeScript | Python |
| --- | --- | --- | --- |
| Language | Java | JavaScript / TypeScript | Python |
| Runtime | JVM | Node.js | CPython and others |
| HTTP infrastructure | Tomcat, Netty | Node HTTP server, runtime adapters | Uvicorn, other WSGI/ASGI servers |
| Web framework | Spring MVC | Hono, Express | FastAPI, Flask |
| Opinionated framework | Spring Boot | NestJS | Django |
| Routing | @GetMapping | app.get() | @app.get() |
| Shared request logic | filters, interceptors | middleware | middleware |
| Dependencies | Maven, Gradle | npm, pnpm | pip, uv |
| Data access | JDBC, MyBatis, JPA | drivers, Drizzle, Prisma | drivers, SQLAlchemy |
| Deployment | JAR, JVM, containers | Node.js app, containers | Python app, containers |

The correspondence is about responsibility, not identical mechanics.

Spring Boot emphasises component management and auto-configuration; NestJS emphasises modules and injection; Hono stays close to raw HTTP; FastAPI leans on type hints and validation.

All of them rest on languages, operating systems, network protocols, databases, and software engineering.

## 27. One request, end to end

Putting it together, a request to fetch user 123 in a typical Spring Boot servlet application:

```text
Client
   ↓
DNS, TCP/TLS, HTTP
   ↓
Nginx / Caddy (optional)
   ↓
Tomcat
   ↓
Servlet filter
   ↓
Spring Security
   ↓
DispatcherServlet
   ↓
HandlerMapping / HandlerAdapter
   ↓
UserController
   ↓
UserService
   ↓
UserRepository
   ↓
MyBatis / Hibernate
   ↓
Connection pool
   ↓
JDBC driver
   ↓
MySQL / PostgreSQL
```

The database returns rows, the call stack unwinds, and the web layer converts the object into a response:

```json
{
    "id": 123,
    "name": "Alice"
}
```

Along that path:

- The operating system provides networking, threads, and memory.
- The JVM executes the code and manages runtime resources.
- Tomcat provides the HTTP and servlet environment.
- Spring MVC matches and dispatches the request.
- The Spring container owns controllers, services, and repositories.
- Spring Security applies the access rules.
- JDBC and the persistence framework talk to the database.
- Spring Boot configured and started all of it.

This is a typical arrangement, not a requirement. No application needs every box.

## 28. Learning the ecosystem in order

There is a lot of surface area, but there is a coherent path through it.

| Stage | Focus | Goal |
| --- | --- | --- |
| 1 | Language, OOP, collections, exceptions, generics | Write standalone Java programs |
| 2 | JDK, JVM, bytecode, memory, threads | Understand how programs run |
| 3 | Sockets, HTTP, Servlet, Tomcat | Understand the web layer underneath |
| 4 | Maven, Spring IoC, DI, AOP | Understand component management |
| 5 | Spring Boot, Spring MVC | Build a complete HTTP API |
| 6 | SQL, JDBC, MyBatis or JPA | Persist data |
| 7 | Transactions, security, errors, tests | Build something reliable |
| 8 | Linux, Docker, logs, monitoring | Deploy and operate it |
| 9 | Redis, messaging, distributed systems | Scale the architecture |

Pick one project and let it grow: a small user management system, a community site, a task manager.

Start with the standard library, add an HTTP server, reorganise with Spring Boot, then attach a database, authentication, tests, and deployment.

Adding one layer at a time is how each technology's reason for existing becomes obvious.

## Closing

The Java ecosystem is a long-running accumulation.

Java expresses the logic. The JDK provides the tools. The JVM executes and manages the program. Java SE defines the standard platform. Jakarta EE defines the enterprise contracts. Servlet and Tomcat gave the web layer its shape. Spring Framework organises the application. Spring MVC handles requests. Spring Boot makes it practical to build and ship. JDBC, MyBatis, and Hibernate connect the application to a database. Maven and Gradle organise the build.

Around the core, Spring Security, Redis, messaging, Docker, and Kubernetes extend what an application can do and how it is operated.

The key to understanding any piece of it is to know its abstraction level, its responsibility, what it depends on, and when it appeared.

Seen from a longer perspective, Java web is one implementation of modern software systems. Underneath are computer architecture, operating systems, compilers, networking, databases, and software engineering.

Those fundamentals are what let you see why the ecosystem looks the way it does — and carry the same understanding into JavaScript, Python, Go, or Rust.

## References

- [dev.java — the official Java learning platform](https://dev.java/learn/)
- [OpenJDK](https://openjdk.org/)
- [Java language and JVM specifications](https://docs.oracle.com/javase/specs/)
- [Jakarta EE specifications](https://jakarta.ee/specifications/)
- [Apache Tomcat](https://tomcat.apache.org/)
- [Spring Framework reference](https://docs.spring.io/spring-framework/reference/)
- [Spring Boot reference](https://docs.spring.io/spring-boot/)
- [Spring Initializr](https://start.spring.io/)
- [Spring Security](https://spring.io/projects/spring-security)
- [MyBatis documentation](https://mybatis.org/mybatis-3/)
- [Hibernate ORM](https://hibernate.org/orm/)
- [Apache Maven guides](https://maven.apache.org/guides/)
- [Gradle docs](https://docs.gradle.org/)
- [GraalVM](https://www.graalvm.org/)


