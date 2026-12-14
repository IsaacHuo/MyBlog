---
title: From a Vague Idea to Software That Runs
date: 2026-05-07
category: Tech
tags:
  - Software Engineering
  - Architecture
  - Rust
  - Compiler
description: Turning I want to build a compiler into implementable engineering problems through problem definition, requirements, design, architecture, scaffolding, implementation, testing and iteration, walked end to end with a small compiler in Rust.
---

# From a Vague Idea to Software That Runs

Most tutorials start with an editor and a first line of code. Real projects do not begin there. They begin with a sentence like I want to build something. That sentence cannot be shipped, and it cannot be accepted. The first job of a professional developer is to turn it into a chain of engineering problems, each with a clear boundary, an implementation, and a way to verify it.

The chain has eight steps:

1. Problem definition: what problem is being solved
2. Requirements: which features belong in the first version
3. Technical design: how the underlying mechanism works
4. Architecture: how to split modules and define interfaces
5. Scaffolding: directories, toolchain, dependencies
6. Data structures and implementation: get the smallest loop running
7. Verification: how to confirm the behavior is correct
8. Iteration: refactor, optimize, release

The rest of this post walks all eight with a small compiler in Rust. A compiler is only an example. An agent runtime, a website, a mobile app, and a game all follow the same path.

## 1. Problem definition: fix the input and the output

I want to build a compiler is a good opening, but it does not guide a single line of code. A compiler can be GCC or three hundred lines for a toy language. Pin down the input, the output, and the constraints first.

Say the language is called MiniLang:

```
let x = 10;
let y = 20;
print(x + y);
```

It should compile to instructions for a stack virtual machine:

```
PUSH 10
STORE x
PUSH 20
STORE y
LOAD x
LOAD y
ADD
PRINT
```

The machine runs the program and prints `30`. The whole system is then one line:

```
MiniLang source → compiler → bytecode → virtual machine → 30
```

At this point a vague idea has become a concrete text transformation: source code in, instruction sequence out. Whether the transformation is correct can now be judged.

Targeting bytecode instead of x86 or ARM machine code is a deliberate reduction in difficulty. Register allocation, calling conventions, and object file formats consume most of a beginner's attention while contributing little to understanding how a compiler works. Get the main line working first, meaning lexing, parsing, semantics, and code generation, and look at real target platforms later.

## 2. Requirements: draw a line

The complexity of the first version needs human control. This table is the line.

| Feature | V0.1 |
| --- | --- |
| Integer arithmetic | yes |
| Addition, subtraction, multiplication, division | yes |
| Variable declaration | yes |
| print output | yes |
| Syntax error messages | yes |
| if statements | later |
| while loops | later |
| Functions | later |
| Type system | later |
| Memory management | later |
| Compiler optimizations | later |
| Native machine code | later |

This is called scope definition. Writing it down means that everything in the later column is not a defect during V0.1. Without the table, the project grows while it is being built, and nobody can say afterwards whether it is finished.

Notice that every yes in the table carries an acceptance condition: arithmetic must produce correct results, and an error message must point at a location. A requirement without an acceptance condition is only a wish.

## 3. Technical design: understand the mechanism first

A compiler takes text written by a human and turns it, layer by layer, into structures a machine can process, ending in target instructions.

1. Lexer: cut the character stream into tokens, so `10 + 20 * 3` becomes `10`, `+`, `20`, `*`, `3`.
2. Parser: arrange tokens into an abstract syntax tree (AST) according to operator precedence, so the right child of `+` is `20 * 3`.
3. Semantic analysis: check that variables are declared and that operations are legal.
4. Code generation: walk the AST and emit `PUSH 10`, `PUSH 20`, `PUSH 3`, `MUL`, `ADD`.
5. Virtual machine: execute the instructions and produce 70.

Once the mechanism is clear the module list follows almost automatically. Each stage is a module, and the output of one stage is the input of the next.

In an unfamiliar domain, reading documentation and textbooks is not the only move. Write a few dozen lines as a technical spike to prove that the thing can be done at all. The spike does not need to be pretty, and it can be thrown away once it runs. Its value is eliminating the wrong technical path early.

## 4. Architecture: modules, interfaces, dependencies

Turn the mechanism into a table.

| Module | Input | Output |
| --- | --- | --- |
| Lexer | source string | token stream |
| Parser | token stream | AST |
| Semantic | AST | checked AST |
| Codegen | AST | instruction stream |
| VM | instruction stream | execution result |
| CLI | command line arguments | drives the whole pipeline |

Splitting modules is mostly about stating three things: responsibility, input and output, and dependency direction. Dependencies should point one way. The lexer should not know that a virtual machine exists.

Before any implementation, write the interfaces down:

```rust
fn tokenize(source: &str) -> Result<Vec<Token>, LexError>;

fn parse(tokens: &[Token]) -> Result<Ast, ParseError>;

fn analyze(ast: &Ast) -> Result<(), SemanticError>;

fn compile(ast: &Ast) -> Vec<Instruction>;

fn execute(code: &[Instruction]) -> Result<(), RuntimeError>;
```

The function bodies are still empty, but the skeleton of the software is visible. Five modules can go to five people working in parallel, as long as they agree on the data structures and error types. Interfaces first is what makes parallel work possible, and what later makes swapping an implementation cheap.

## 5. Scaffolding: let the architecture show up in directories

With Rust and Cargo installed, create the project:

```
cargo new minilang
cd minilang
cargo run
```

The initial directory is short:

```
minilang/
├── Cargo.toml
├── .gitignore
└── src/
    └── main.rs
```

As modules actually appear, it grows into something like this:

```
minilang/
├── src/
│   ├── main.rs        entry point
│   ├── lib.rs         module exports
│   ├── token.rs       token types
│   ├── lexer.rs       lexing
│   ├── ast.rs         syntax tree
│   ├── parser.rs      parsing
│   ├── semantic.rs    semantic checks
│   ├── instruction.rs instruction set
│   ├── codegen.rs     code generation
│   ├── vm.rs          virtual machine
│   └── error.rs       error types
├── tests/
│   └── integration.rs end-to-end tests
├── examples/
│   └── hello.mini
├── docs/
│   ├── SPEC.md
│   └── ARCHITECTURE.md
├── Cargo.toml
├── README.md
└── .gitignore
```

A directory structure is the architecture projected onto the file system. There is no need to create every file on day one, and no need to display a row of empty folders to look professional. Files follow code. Modules get folders when they exist.

## 6. Data structures: define the language before the logic

This is the step beginners skip most often. Programming comes down to two questions: how information is represented, and how it is processed. Get the first one wrong and the cleanest logic has to be rewritten.

Tokens have to capture the smallest meaningful units of the source:

```rust
pub enum Token {
    Number(i64),
    Plus,
    Minus,
    Star,
    Slash,
    LeftParen,
    RightParen,
    Eof,
}
```

Expressions need a tree, because precedence is tree-shaped:

```rust
pub enum Expr {
    Number(i64),
    Binary {
        left: Box<Expr>,
        op: Operator,
        right: Box<Expr>,
    },
}
```

The virtual machine only understands instructions:

```rust
pub enum Instruction {
    Push(i64),
    Add,
    Sub,
    Mul,
    Div,
    Print,
}
```

With these three types, the work of every module becomes a data transformation:

```
String → Vec<Token> → AST → Vec<Instruction> → result
```

Now who writes what, and when a piece is finished, stops being debatable. This is why experienced programmers spend a lot of time on data structures. They decide on behalf of everyone else.

## 7. Implementation: start from the smallest loop

There are two directions. Top-down starts from the overall goal and splits it layer by layer. Bottom-up starts from data structures and simple modules and stacks upward. Real work uses both, and in practice it lands on vertical slices: build one minimal feature that runs through the entire system.

For MiniLang the slices can be laid out as a roadmap.

| Milestone | Content | Acceptance |
| --- | --- | --- |
| V0.0.1 | Project setup | `cargo run` prints Hello, world! |
| V0.0.2 | Integer compilation | `10` compiles to `PUSH 10`, executes as 10 |
| V0.0.3 | Addition | `10 + 20` yields 30 |
| V0.0.4 | Four operations | `10 + 20 * 3` yields 70, parentheses work |
| V0.0.5 | Variables | `let x = 10;` declares, loads, stores |
| V0.0.6 | Output | `print(x + 20);` prints 30 |
| V0.0.7 | Error handling | illegal characters, syntax errors, undefined variables, division by zero |
| V0.1.0 | Release | tests, documentation, CLI in place |

Every row is a result that runs and can be checked. The main benefit of the order is that interface mismatches surface early instead of after thousands of lines. By V0.0.4 you already know whether the lexer and the parser fit together.

Vertical slices also expose design mistakes while they are cheap to fix. If V0.0.5 shows that variables need a symbol table and the original interfaces have nowhere to put it, the architecture has to change. Changing it then costs far less than changing it at the end.

## 8. Verification: write down what correct means

Professional developers know the answer before they start. For a project like this, test cases can be listed in a table first.

| Input | Expected |
| --- | --- |
| `1 + 2` | 3 |
| `2 + 3 * 4` | 14 |
| `(2 + 3) * 4` | 20 |
| `10 / 0` | division by zero error |
| `1 + +` | syntax error |
| `print(x);` | undefined variable error |

Then turn each row into an automated test:

```rust
#[test]
fn operator_precedence() {
    assert_eq!(run_expression("2 + 3 * 4").unwrap(), 14);
}

#[test]
fn division_by_zero_is_an_error() {
    assert!(run_expression("10 / 0").is_err());
}
```

After every change, run:

```
cargo test
cargo fmt
cargo clippy
```

That is behavior verification, formatting, and static analysis. The value of tests is not a coverage number. It is that they fix what correct means. Refactor the parser later and, as long as these assertions stay green, there is reason to believe the behavior did not change.

## 9. Beyond the code

A full software project carries more concerns. They do not all appear on day one, but someone has to keep them in mind at each stage.

| Area | Question |
| --- | --- |
| Feasibility | Can it be built, and how long will it take |
| Requirements | Who uses it, what problem it solves |
| Technology | Why Rust, and are there libraries that already do this |
| Architecture | How modules split, how dependencies stay controlled |
| Data model | How information is stored and passed around |
| Error handling | What happens with invalid input and failures |
| Testing | How correct behavior is proven |
| Security | Can hostile input crash the program |
| Performance | Time complexity and memory footprint |
| Maintainability | How much code a single change touches |
| Version control | How changes, rollbacks, and releases are managed |
| Documentation | Whether others can understand and use it |
| Distribution | How users install and run it |

None of these has to be settled at kickoff, but each needs a moment at the right stage. Distribution is a good example. Start thinking about cross-platform builds a week before release and rework is almost guaranteed.

## 10. Four documents to start a project

Whatever the project is, write these four documents before writing code. Half a page each is enough.

| Document | Answers |
| --- | --- |
| README.md | What this is and why it exists |
| SPEC.md | Which features to implement |
| ARCHITECTURE.md | How the system is organized and how modules cooperate |
| ROADMAP.md | In what order, and how each stage is accepted |

For a small personal project, merging all four into a README is fine. Process for its own sake is wasted effort. Add formal documents when the project and the team grow.

## 11. With AI writing the code, keep three layers apart

Much of the code can now be generated, and that does not change the chain. It helps to look at the work in three layers.

| Layer | Content | Who leads |
| --- | --- | --- |
| Strategy (what and why) | problem definition, product goal, requirement boundaries | the human |
| Design (how) | architecture, modules, data structures, interfaces | human and AI together |
| Implementation | writing, testing, debugging, refactoring | mostly AI, reviewed by the human |

Handing implementation to a model only works when the two layers above are clear. The most useful parts of a prompt are rarely write it better. They are which files must not be touched and which test the result has to pass. That is still problem definition and acceptance criteria, with a different counterpart.

The reverse also holds. If strategy and design are fuzzy, faster generation just means faster rework.

## 12. What to study

To build these skills systematically, the order is roughly:

1. Computer science fundamentals: how computers represent and process information.
2. Data structures and algorithms: how information is organized and transformed.
3. Software engineering: how a project is organized from zero.
4. Software architecture: how large systems split and cooperate.
5. System design: how reliable, scalable systems are built.

Languages change, tools change, models change. The ability to define a problem, model it abstractly, decompose the system, and verify the result does not.

What is worth training is this: handed a completely unfamiliar problem, you still know how to research it, take it apart, and turn it into a software system that runs reliably.
