---
title: 完整的 Java 与 Java Web 生态：从编程语言、虚拟机到企业级软件架构
date: 2026-03-24
category: 技术
tags:
  - Java
  - 后端
  - JVM
description: JDK、JVM、Servlet、Tomcat、Spring、MyBatis 各自处在哪一层，为什么同一项目里会同时出现。
---

# 完整的 Java 与 Java Web 生态：从编程语言、虚拟机到企业级软件架构

Java 是现代计算机软件开发中具有代表性的编程语言之一。经过数十年的发展，它已经形成了一套覆盖编程语言、虚拟机、软件开发工具、行业标准、应用框架、数据库访问、分布式系统和云计算的庞大技术生态。

对于初学者而言，Java 生态的复杂性往往来自大量同时存在的技术概念：JDK、JVM、JRE、Java SE、Java EE、Servlet、Tomcat、Spring、Spring Boot、MyBatis、Hibernate、Maven 等。这些技术具有不同的职责、抽象层次和历史背景，并且经常共同出现在同一个项目中。

理解 Java 生态，需要从计算机程序的执行原理出发，逐步认识 Java 语言如何运行、如何提供网络服务、如何管理软件组件，以及如何构建完整的企业级应用系统。

## 一、Java 生态的整体结构

Java 这个名称在不同语境下具有不同含义。它可以指一门编程语言，也可以指一套软件运行平台，还可以泛指围绕 Java 形成的开发生态。

从技术层次来看，可以将一个典型 Java Web 应用划分为以下部分：

| 技术层次 | 主要职责 | 代表技术 |
|---|---|---|
| 业务应用 | 实现具体业务需求 | 银行、电商、校园、管理系统 |
| 应用框架 | 组织应用及管理组件 | Spring Framework、Spring Boot |
| Web 框架 | 处理网络请求与接口 | Spring MVC、WebFlux |
| Web 基础设施 | 接收 HTTP 请求 | Tomcat、Jetty、Netty |
| 企业级标准 | 定义通用开发规范 | Servlet、Jakarta EE、JPA |
| 数据访问 | 查询与持久化数据 | JDBC、MyBatis、Hibernate |
| 编程语言 | 描述程序逻辑 | Java、Kotlin、Scala |
| 开发工具 | 编译、调试、构建 | JDK、Maven、Gradle |
| 运行环境 | 执行程序、管理内存 | JVM |
| 操作系统 | 管理系统资源 | Linux、Windows、macOS |
| 计算资源 | 提供实际计算能力 | CPU、内存、磁盘、网络 |

此外，还有 Redis、Kafka、Docker、Kubernetes、Nginx 等外围基础设施，为应用提供缓存、消息通信、部署和网络代理等能力。

这些技术共同构成现代 Java 软件开发的整体环境，但一个具体项目通常只需要其中一部分。

## 二、Java 语言的起源与设计思想

Java 由 Sun Microsystems 开发，于 1995 年正式发布。它的设计目标包括跨平台运行、面向对象开发、自动内存管理和相对可靠的软件执行机制。

在 Java 出现之前，C 和 C++ 等语言已经被广泛用于软件开发。这些语言通常需要针对目标操作系统和处理器架构编译程序，并由开发者直接或间接负责大量内存管理工作。

Java 引入了一种以虚拟机为基础的程序执行体系，并通过自动内存管理、标准类库和统一语言规范降低部分软件开发复杂度。

Java 著名的设计理念是：

**Write Once, Run Anywhere，即一次编写，到处运行。**

开发者可以将 Java 源代码编译为相对独立于操作系统和处理器架构的字节码，再通过兼容的 Java 虚拟机执行。

这种设计使 Java 特别适合需要长期维护、跨平台运行和大规模团队协作的软件系统。

不过，跨平台能力仍然受到具体 JDK 版本、本地依赖、操作系统接口和外部运行环境等条件的影响。

## 三、Java 程序究竟是如何运行的？

理解 Java，首先需要理解计算机执行程序的基本原理。

计算机处理器最终执行的是机器指令。开发者编写的高级语言源代码，需要通过编译器、解释器或者其他运行机制转换为能够被计算机执行的操作。

以一个简单的 Java 程序为例：

```java
public class Main {

    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}
```

将代码保存为 `Main.java`，然后执行：

```bash
javac Main.java
```

Java 编译器会生成：

```text
Main.class
```

这个 `.class` 文件包含 Java 字节码（Bytecode）。

随后执行：

```bash
java Main
```

Java 虚拟机将加载并执行相应的字节码。

完整过程可以表示为：

```text
Java 源代码（.java）
          ↓
    javac 编译器
          ↓
Java 字节码（.class）
          ↓
       JVM
          ↓
解释执行 / JIT 即时编译
          ↓
       机器指令
          ↓
        CPU
```

与通常直接编译为本地机器码的 C、Go、Rust 程序相比，传统 Java 程序在源代码和机器指令之间增加了一个虚拟机运行层。

这个运行层为跨平台执行、运行时优化、内存管理和安全检查提供了基础。

## 四、JDK、JRE 与 JVM

这三个概念是理解 Java 技术体系的起点。

### 1. JVM：Java 虚拟机

JVM（Java Virtual Machine）是一套抽象计算机规范及其相应实现，用于加载和执行 Java 字节码。

JVM 的主要职责包括：

- 加载和验证字节码。
- 执行程序指令。
- 管理对象和内存。
- 执行垃圾回收。
- 提供线程运行支持。
- 在运行过程中优化程序执行。

HotSpot 是一种广泛使用的 JVM 实现，Eclipse OpenJ9 则是另一种实现。

JVM 本身并不局限于 Java 语言。只要一种语言能够生成符合 JVM 规范的字节码，就可以在相应的 JVM 上运行。

因此，Kotlin、Scala、Groovy、Clojure 等语言也构成了 JVM 生态的重要组成部分。

### 2. JRE：Java 运行环境

JRE（Java Runtime Environment）是 Java 程序运行所需要的环境，传统上包括 JVM、标准类库及相关运行组件。

从概念上看，JRE 提供执行已经编译完成的 Java 应用所需的能力。

现代 Java 的发行与部署方式发生了变化，开发者经常直接安装 JDK，或者使用工具生成定制运行环境。

因此，独立安装 JRE 已经不再是现代 Java 开发的必要步骤。

### 3. JDK：Java 开发工具包

JDK（Java Development Kit）包含开发、编译、调试和运行 Java 程序所需要的工具。

常见工具包括：

| 工具 | 作用 |
|---|---|
| java | 启动 Java 程序 |
| javac | 编译 Java 源代码 |
| javap | 查看字节码及类结构 |
| jar | 创建与管理 JAR 文件 |
| javadoc | 生成 API 文档 |
| jcmd | 与运行中的 JVM 交互和诊断 |
| jstack | 查看线程栈信息 |
| jlink | 构建定制 Java 运行环境 |
| jpackage | 将 Java 应用打包为平台相关安装包 |

三者的概念关系可以表示为：

```text
JDK：开发工具包
├── 编译器及开发工具
└── Java 运行环境
    ├── 标准类库
    └── JVM
```

这是一种概念上的包含关系，现代 JDK 的实际目录结构和发行方式不一定严格按照这一层次组织。

### 4. OpenJDK 与不同 JDK 发行版

OpenJDK 是 Java 平台的重要开源实现项目。

围绕 OpenJDK，形成了多个不同的 JDK 发行版，包括 Oracle JDK、Eclipse Temurin、Amazon Corretto、Microsoft Build of OpenJDK 和 Azul Zulu 等。

这些发行版在核心 Java 语言和平台兼容性方面具有共同基础，但可能在许可证、商业支持、安全更新周期、平台支持和运行时优化方面存在差异。

因此，Java 是语言及平台体系，OpenJDK 是重要的开源实现项目，而不同 JDK 发行版则是可以实际安装和使用的软件产品。

## 五、深入理解 JVM：内存、类加载与程序优化

JVM 是 Java 技术生态的重要基础。许多看似属于高级框架的问题，最终都与 JVM 的运行机制有关。

### 1. 类加载机制

当 JVM 执行 Java 程序时，需要将相关类的字节码加载到运行环境中。

一个类的典型生命周期包括：

```text
加载（Loading）
      ↓
链接（Linking）
├── 验证
├── 准备
└── 解析
      ↓
初始化（Initialization）
      ↓
程序使用
```

类加载器（ClassLoader）负责寻找和加载相应类的定义。

类加载机制使 Java 程序能够在运行时使用来自不同软件包和第三方依赖的类，也是许多框架实现插件机制、组件发现和动态扩展的重要基础。

### 2. JVM 内存结构

JVM 规范定义了多种运行时数据区域。

| 内存区域 | 主要职责 |
|---|---|
| Heap（堆） | 通常用于存储对象与数组 |
| JVM Stack（虚拟机栈） | 保存方法调用对应的栈帧 |
| PC Register（程序计数器） | 记录线程当前执行位置 |
| Method Area（方法区） | 保存类级别结构及相关信息 |
| Native Method Stack | 支持本地方法执行 |

以如下代码为例：

```java
public void createUser() {
    User user = new User("Alice");
}
```

方法执行时，局部引用变量 `user` 通常与当前方法的栈帧相关，而通过 `new` 创建的对象在概念上分配于堆中。

在具体 JVM 实现中，编译优化可能消除部分对象分配，因此这一模型主要用于理解程序运行机制。

此外，HotSpot 使用 Metaspace（元空间）保存大量类元数据，属于 JVM 方法区相关能力的具体实现。

理解堆、栈、对象引用和内存生命周期，有助于分析内存溢出、对象泄漏和程序性能问题。

### 3. 垃圾回收（GC）

Java 提供自动垃圾回收机制。

当一个对象无法再通过有效引用路径从 GC Roots 到达时，它通常就具备了被回收的条件。

垃圾回收器会识别不再使用的对象，并在适当时机回收其占用的内存。

常见垃圾回收器包括：

| 垃圾回收器 | 主要设计方向 |
|---|---|
| Serial GC | 简单、较少运行资源 |
| Parallel GC | 关注整体吞吐量 |
| G1 GC | 平衡吞吐量与停顿控制 |
| ZGC | 关注低延迟与较短停顿 |
| Shenandoah | 关注并发回收与低停顿 |

具体可用性取决于 JDK 版本、发行版和运行配置。

自动垃圾回收并不意味着 Java 不会发生内存泄漏。如果程序长期持有已经没有业务价值的对象引用，垃圾回收器仍然无法释放这些对象。

### 4. JIT 即时编译

Java 程序可以通过解释器执行字节码。对于频繁执行的代码，JVM 还可以通过 JIT（Just-In-Time Compilation，即时编译）生成经过优化的本地机器码。

JIT 可以根据程序实际运行情况实施方法内联、逃逸分析、循环优化等技术。

这种机制使 Java 程序可能在启动初期与长时间运行后的性能表现有所不同。

在实际工程中，通常需要区分启动时间、稳定运行后的吞吐量、内存占用和响应延迟。

此外，GraalVM Native Image 等技术还提供提前编译（AOT）的应用构建方式，可以在特定条件下改善启动速度和降低部分运行开销，但也带来额外的构建及兼容性约束。

## 六、Java 的面向对象编程体系

Java 是一门以面向对象编程为重要设计基础的语言，同时也支持泛型、Lambda 表达式和函数式编程等机制。

面向对象编程（Object-Oriented Programming，OOP）的核心思想，是将程序中的数据和相关行为组织为对象，并通过对象之间的协作完成复杂任务。

### 1. 类与对象

类（Class）用于定义一类对象具有的数据结构和行为。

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

使用该类创建对象：

```java
User user = new User("Alice");

System.out.println(user.getName());
```

类提供结构定义，对象则是类在程序运行过程中的具体实例。

### 2. 封装

封装（Encapsulation）强调通过明确的接口控制对象内部数据的访问方式。

例如，将账户余额定义为私有字段，并通过专门的方法完成存款和取款，可以避免外部代码随意修改账户状态。

封装使业务规则能够集中在适当的模块中，降低程序内部状态被错误操作的风险。

### 3. 继承

继承（Inheritance）允许一个类继承其他类的部分属性和行为。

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

继承能够实现部分代码复用和类型扩展。

不过，过度依赖继承可能形成复杂的类层次和较强的模块耦合。因此，现代软件设计经常强调组合与接口设计。

### 4. 多态

多态（Polymorphism）允许程序通过统一的类型接口使用不同的具体实现。

```java
interface NotificationService {
    void send(String message);
}
```

可以分别实现邮件通知、短信通知和应用推送。

业务代码只需要依赖 `NotificationService` 接口，而不必了解每种通知方式的内部实现。

这种设计使模块能够相对独立地替换和扩展，也是 Spring 依赖注入机制的重要应用基础。

### 5. 泛型

泛型（Generics）允许类和方法使用参数化类型。

例如：

```java
List<String> names = new ArrayList<>();
```

这表示集合中的元素应当具有 `String` 类型。

泛型能够改善类型安全和代码复用能力。

Java 泛型主要通过类型擦除机制实现，因此泛型的部分类型信息在运行时具有特定限制。

### 6. 注解与反射

注解（Annotation）允许开发者为类、方法和字段附加元数据。

例如：

```java
@Override
```

或者：

```java
@RestController
```

Java 语言提供注解机制，框架则可以通过编译时处理、运行时反射等方式使用这些信息。

反射（Reflection）允许程序在运行过程中检查类、方法、字段和构造函数，并执行一定程度的动态操作。

Spring 等框架广泛使用注解、反射、代理和字节码相关技术，实现组件发现、依赖注入及统一的业务处理机制。

## 七、Java 标准平台：Java SE、Java EE 与 Jakarta EE

Java 技术生态的发展形成了不同的平台与规范体系。

### 1. Java SE

Java SE（Java Standard Edition）是 Java 标准平台。

它提供 Java 开发的基本语言规范、虚拟机规范及标准 API。

其能力涉及：

| 功能领域 | 典型 API |
|---|---|
| 集合与数据结构 | java.util |
| 文件与输入输出 | java.io、java.nio |
| 网络通信 | java.net |
| 并发编程 | java.util.concurrent |
| 数据库访问 | java.sql |
| 日期与时间 | java.time |
| 数学计算 | java.math |
| 反射 | java.lang.reflect |

Java SE 已经能够用于开发命令行程序、桌面工具、网络服务及各种通用软件。

### 2. Java EE

随着企业软件需求的发展，Java 社区进一步制定了面向企业级应用的技术规范。

这套体系曾被称为 J2EE，后来发展为 Java EE（Java Enterprise Edition）。

它主要关注企业软件中的 Web 请求、数据库持久化、事务、消息通信、安全和组件管理等问题。

Java EE 的重要设计特点是通过标准化接口，使不同厂商的服务器和软件产品能够实现相应的企业级能力。

### 3. Jakarta EE

Java EE 后续转移至 Eclipse Foundation，并发展为 Jakarta EE。

其规范体系包括：

| 规范 | 主要职责 |
|---|---|
| Jakarta Servlet | HTTP 请求与响应处理 |
| Jakarta Persistence（JPA） | 对象关系持久化 |
| Jakarta REST（JAX-RS） | REST 风格 Web 服务 |
| Jakarta Transactions（JTA） | 事务管理 |
| Jakarta Messaging（JMS） | 消息通信 |
| Jakarta CDI | 组件与依赖注入 |
| Jakarta Validation | 数据校验 |
| Jakarta WebSocket | WebSocket 通信 |
| Jakarta Faces | 服务端 Web UI 组件 |
| Jakarta Security | 企业应用安全 |

Jakarta EE 具有规范属性。WildFly、Payara、Open Liberty 等应用服务器或运行环境可以实现相应的规范体系。

一个重要的历史变化是，Jakarta EE 9 将许多企业级 API 的命名空间从 `javax.*` 迁移至 `jakarta.*`。

因此，旧项目迁移至现代 Jakarta EE 或相关 Spring 版本时，可能需要调整依赖及代码中的包名。

Java SE、Java EE 与 Jakarta EE 的关系，可以理解为标准 Java 平台与企业级扩展规范之间的关系。

## 八、Java Web 的底层：从 Socket 到 HTTP

Java Web 泛指使用 Java 技术开发 Web 应用和网络服务的软件开发领域。

它的基础仍然是操作系统、计算机网络和 HTTP 协议。

### 1. Socket 网络编程

Java 标准库提供 Socket 网络编程能力。

例如，可以创建一个监听指定 TCP 端口的程序：

```java
ServerSocket server =
    new ServerSocket(8080);

Socket client = server.accept();
```

这里：

- `ServerSocket` 在指定端口监听连接。
- `accept()` 等待客户端建立连接。
- `Socket` 表示已经建立的网络连接。

程序可以通过输入输出流读取和发送数据。

如果客户端发送 HTTP 请求，服务器就可以读取相应的字节数据，并按照 HTTP 协议进行处理。

### 2. 原生 HTTP 服务器

Java 也提供适用于简单场景的 HTTP Server API。

例如：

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

该示例省略了 import 声明和完整的类结构。

它已经能够建立一个基本的 HTTP 服务。

客户端访问：

```text
http://localhost:8080/hello
```

就可以获得相应响应。

不过，正式的 Web 应用还需要处理连接管理、并发、请求参数、文件上传、身份认证、异常和资源生命周期等复杂问题。

这些共同需求推动了 Servlet 规范和 Java Web 框架的发展。

## 九、Servlet：传统 Java Web 的基础规范

Servlet 是 Java 企业级 Web 开发中用于处理请求与响应的基础规范。

一个 Servlet 通常由 Servlet 容器进行创建、初始化和管理，并在收到相应请求时执行。

例如：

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

这段代码定义了一个处理 `/hello` 请求的 Servlet。

其中：

| 组成部分 | 作用 |
|---|---|
| @WebServlet | 声明 Servlet 的路径映射 |
| HttpServlet | HTTP Servlet 基础类 |
| doGet() | 处理 GET 请求 |
| doPost() | 处理 POST 请求 |
| HttpServletRequest | 封装 HTTP 请求 |
| HttpServletResponse | 构造 HTTP 响应 |

### Servlet 的生命周期

Servlet 容器通常负责以下生命周期过程：

```text
创建 Servlet 对象
        ↓
      init()
        ↓
service() / doGet() / doPost()
        ↓
     destroy()
```

Servlet 对象通常可以处理多个请求。开发者不能假定每次请求都会创建全新的 Servlet 实例。

因此，在处理并发请求时，需要特别注意对象成员变量中的共享可变状态。

Servlet 规范还提供 Filter、Listener、Session 和 RequestDispatcher 等机制，用于过滤请求、监听事件、维护会话以及在服务器内部转发请求。

## 十、Tomcat、Jetty 与 Java 应用服务器

Servlet 规范定义了服务端 Web 组件的基本接口与行为，但仍然需要软件实现相应功能。

### 1. Tomcat

Apache Tomcat 是一个广泛使用的 Web 服务器和 Servlet 容器。

它负责接收网络连接、解析 HTTP 请求、管理 Servlet 生命周期，并将请求交给相应的 Servlet 组件。

典型请求处理链如下：

```text
客户端
   ↓ HTTP
Tomcat
   ↓
Servlet 容器
   ↓
Servlet
   ↓
业务代码
   ↓
HTTP Response
```

Tomcat 可以独立运行，也可以嵌入 Java 应用程序内部。

### 2. Jetty

Jetty 同样提供 HTTP 服务器及 Servlet 容器能力，并具有嵌入式运行等使用方式。

### 3. 完整的 Jakarta EE 应用服务器

WildFly、Payara、Open Liberty 等服务器或运行环境能够提供更广泛的企业级规范支持。

它们可以包含 Servlet、事务管理、依赖注入、消息通信等多种企业级能力。

Tomcat 主要提供 Web 容器及相关功能，完整 Jakarta EE 应用服务器则覆盖更加广泛的企业级规范。

### 4. Netty

Netty 是一个基于 Java 的异步、事件驱动网络应用框架。

它提供更加底层的网络通信抽象，能够用于构建 HTTP 服务、RPC 框架、实时通信服务和其他网络协议实现。

Netty 与 Tomcat 在部分网络服务能力上存在交集，但两者的抽象层次和主要使用方式有所不同。

Tomcat 提供成熟的 Servlet Web 运行环境，而 Netty 更侧重于构建和组织异步网络通信程序。

## 十一、从 JSP 到现代前后端分离

早期 Java Web 应用常使用 Servlet 与 JSP（JavaServer Pages，现对应 Jakarta Pages）共同构建网站。

JSP 允许开发者在页面模板中组织动态内容。服务器可以将业务数据与模板结合，生成 HTML 后返回浏览器。

典型架构如下：

```text
浏览器
   ↓
Servlet
   ↓
业务逻辑
   ↓
JSP 模板
   ↓
生成 HTML
   ↓
返回浏览器
```

随着 JavaScript 前端生态的发展，越来越多应用采用前后端分离架构。

Java 后端主要提供 JSON API，Vue、React 或其他客户端技术负责界面渲染。

```text
Vue / React / 手机 App
          ↓ HTTP API
       Java 后端
          ↓
       数据库
```

在这种架构中，Java Web 后端可以同时服务网页、iOS、Android、小程序及其他客户端。

当然，服务端 HTML 渲染仍然具有实际价值。现代 Spring 应用也可以使用 Thymeleaf 等模板引擎构建服务端渲染的网站。

## 十二、Spring Framework：从 Web 开发走向应用组织

随着企业软件规模扩大，开发者不仅需要处理网络请求，还需要解决大量对象的创建、模块协作、配置管理、事务控制及通用逻辑复用问题。

Spring Framework 正是在这一背景下发展起来的。

Spring Framework 是一个通用 Java 应用开发框架，其核心能力包括：

- IoC 容器与依赖注入。
- 应用组件生命周期管理。
- 面向切面编程。
- 事务管理。
- 数据访问集成。
- Web 应用开发。
- 配置与测试支持。

Spring Framework 并不局限于 Web 应用。许多批处理程序、后台任务和非 HTTP 服务也可以使用 Spring。

### 1. IoC：控制反转

假设有一个业务类需要使用邮件服务：

```java
public class UserService {

    private EmailService emailService =
        new EmailService();
}
```

这里由 `UserService` 主动创建依赖对象。

当系统中存在大量相互依赖的组件时，手动创建和连接这些对象可能导致较高的耦合度。

IoC（Inversion of Control）是一种设计思想，它将部分程序组件创建、生命周期及协作关系的控制交给外部容器或框架。

在 Spring 中，这些工作通常由 IoC 容器承担。

### 2. DI：依赖注入

DI（Dependency Injection）是实现控制反转的常见机制。

```java
@Service
public class EmailService {

    public void send(String message) {
        // 发送邮件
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

`UserService` 通过构造函数声明自己需要 `EmailService`。

Spring 容器可以根据组件定义创建相应对象，并将依赖注入其中。

业务类因此可以更加集中地处理自身职责，同时方便替换依赖及编写测试。

### 3. Bean 与 ApplicationContext

被 Spring IoC 容器管理的对象通常称为 Bean。

`ApplicationContext` 是 Spring 容器的重要接口，负责组件创建、配置、依赖解析和生命周期管理等工作。

常见组件注解包括：

| 注解 | 主要用途 |
|---|---|
| @Component | 声明通用 Spring 组件 |
| @Service | 标识业务服务组件 |
| @Repository | 标识数据访问组件 |
| @Controller | 标识 Web 控制器 |
| @RestController | 标识直接返回响应内容的控制器 |
| @Configuration | 声明配置类 |
| @Bean | 通过配置方法定义 Bean |

Spring 默认的 Bean 作用域通常为 Singleton，即在相应容器中为一个 Bean 定义维护单个实例。

Singleton Bean 并不自动具备线程安全性，因此业务组件仍然需要合理设计共享状态。

### 4. AOP：面向切面编程

AOP（Aspect-Oriented Programming）用于组织多个业务模块所共有的横切逻辑（Cross-cutting Concerns）。

例如：

- 事务管理。
- 方法执行日志。
- 性能监控。
- 权限检查。
- 统一审计。

Spring AOP 通常通过代理机制在调用目标方法前后插入相应处理逻辑。

其运行过程可以概括为：

```text
调用方
   ↓
代理对象
   ↓
前置处理
   ↓
目标业务方法
   ↓
后置处理
   ↓
返回结果
```

这种机制使公共逻辑能够与业务代码相对分离。

不过，基于代理的 AOP 具有调用边界。例如，类内部直接调用自身方法时，可能不会经过外部代理，从而导致相关切面逻辑未被触发。

## 十三、Spring MVC：Java Web 的请求处理框架

Spring MVC 是 Spring Framework 中基于 Servlet 体系的 Web 开发框架。

MVC 全称为 Model–View–Controller，是一种用于分离数据、界面和控制逻辑的设计思想。

| 组成 | 主要职责 |
|---|---|
| Model | 表示数据及相关模型 |
| View | 负责界面呈现 |
| Controller | 接收请求、协调处理流程 |

传统 Spring MVC 应用可以生成 HTML 页面。在现代 REST API 应用中，Controller 也可以直接返回需要序列化的业务数据。

### 1. DispatcherServlet

Spring MVC 的核心组件是 `DispatcherServlet`。

它采用前端控制器（Front Controller）设计模式，将许多 HTTP 请求集中交给统一的请求处理入口。

这里的“前端控制器”是服务端软件设计模式中的术语，与 Vue、React 等客户端前端框架没有直接关系。

一个典型请求的处理过程如下：

```text
HTTP Request
      ↓
Tomcat
      ↓
Servlet Filter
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
HTTP Response
```

其中：

- HandlerMapping 负责寻找匹配请求的处理器。
- HandlerAdapter 负责协调处理器的调用。
- Controller 负责具体接口逻辑。
- HttpMessageConverter 负责响应内容转换，例如 JSON 序列化。

### 2. 注解式路由

Spring MVC 可以通过注解声明 URL 路径和 HTTP 方法。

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

客户端访问：

```text
GET /api/users/123
```

Spring MVC 会匹配相应方法，将路径参数转换为 `Long` 类型，并在配置相应转换器的情况下，将返回对象序列化为 JSON。

例如：

```json
{
    "id": 123,
    "name": "Alice"
}
```

这一机制与 Hono、Express、FastAPI 等框架的路由处理具有相同的基本原理，只是具体抽象和编程方式不同。

## 十四、Spring Boot：现代 Spring 应用的工程化方案

早期 Spring 应用通常需要大量配置工作，包括依赖版本选择、组件注册、Web 容器配置和数据库连接配置。

Spring Boot 在 Spring Framework 基础上提供了更加简化的应用创建、配置、构建和运行机制。

其主要设计包括自动配置、Starter 依赖、嵌入式 Web 服务器、外部化配置与生产运行支持。

### 1. 自动配置

Spring Boot 可以根据当前依赖、配置属性和已有组件等条件，自动建立相应的应用配置。

例如，当项目引入适当的 Web 依赖时，Spring Boot 可以配置相应的 Web 应用基础设施；当项目引入数据库访问依赖并提供连接配置时，可以自动建立相应的数据访问组件。

自动配置本质上是一套基于条件判断的配置机制，开发者仍然可以覆盖或排除不适用的默认配置。

### 2. Starter

Starter 是 Spring Boot 中用于简化常见依赖组合的机制。

常见 Starter 及相关模块覆盖：

| 功能 | 典型用途 |
|---|---|
| Web / Web MVC | HTTP API 与 Web 应用 |
| WebFlux | 响应式 Web 应用 |
| Data JPA | JPA 数据访问 |
| Security | 身份认证与权限控制 |
| Validation | 参数与数据校验 |
| Actuator | 健康检查与运行监控 |
| Test | 应用测试 |

具体依赖名称及默认组件可能随 Spring Boot 版本发生变化。

Starter 的价值在于减少手动组合大量关联依赖的工作，并帮助管理兼容版本。

### 3. Spring Boot 应用启动

一个典型 Spring Boot 应用的入口如下：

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

`@SpringBootApplication` 组合了 Spring Boot 常用的配置、自动配置和组件扫描能力。

启动时，Spring Boot 会根据应用类型初始化 Spring 容器、加载配置，并创建相应的基础设施。

如果应用采用 Servlet Web 技术栈，还可以同时启动嵌入式 Tomcat 等服务器。

这使 Java Web 应用能够通过以下方式独立运行：

```bash
java -jar application.jar
```

因此，现代 Spring Boot Web 应用通常可以作为一个独立进程部署，无需提前手动安装独立 Tomcat 服务。

## 十五、Spring 生态中的主要项目

Spring 已经发展成为由多个相互协作项目组成的软件生态。

| 项目 | 主要职责 |
|---|---|
| Spring Framework | IoC、AOP、事务及应用基础框架 |
| Spring MVC | Servlet Web 请求处理 |
| Spring WebFlux | 响应式 Web 应用 |
| Spring Boot | 自动配置、启动、构建及运行支持 |
| Spring Security | 身份认证、安全与授权 |
| Spring Data | 数据访问抽象 |
| Spring Data JPA | JPA Repository 支持 |
| Spring Batch | 批量数据处理 |
| Spring Integration | 企业应用集成 |
| Spring Cloud | 分布式应用常见能力 |
| Spring AMQP | AMQP 消息通信集成 |
| Spring for Apache Kafka | Kafka 消息处理集成 |
| Spring AI | AI 模型与相关应用开发集成 |

这些项目分别解决不同类型的软件工程问题。

一个简单 API 项目可能只需要 Spring Boot 与 Spring MVC，而复杂企业系统可能进一步引入安全、事务、数据访问、消息通信和分布式基础设施。

技术栈的规模通常由业务复杂度、性能要求和团队组织方式决定。

## 十六、Java 数据库访问生态

数据持久化是后端开发的重要组成部分。

Java 已经形成了从底层数据库访问 API 到高级对象关系映射框架的多层技术体系。

### 1. JDBC

JDBC（Java Database Connectivity）是 Java 标准平台提供的数据库访问 API。

它定义了 Java 程序如何建立数据库连接、执行 SQL 和读取结果的通用接口。

例如：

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

这里的 `dataSource` 代表预先配置好的数据源。

JDBC 驱动负责将通用 JDBC 操作转换为特定数据库能够理解的通信过程。

例如，MySQL 与 PostgreSQL 分别拥有相应的 JDBC 驱动。

```text
Java 业务代码
      ↓
JDBC API
      ↓
JDBC Driver
      ↓
数据库
```

JDBC 提供了较为直接的数据库访问能力，但开发者需要自行处理大量 SQL 执行、资源关闭和结果映射工作。

### 2. JdbcTemplate

Spring 提供 JdbcTemplate 等 JDBC 数据访问抽象。

它能够减少数据库连接管理、异常转换、SQL 执行和资源清理中的重复代码。

开发者仍然可以直接控制 SQL，但无需反复实现所有底层访问流程。

### 3. MyBatis

MyBatis 是一个 SQL 映射与持久层框架。

它允许开发者编写 SQL，并通过映射配置或注解将查询参数和数据库结果转换为 Java 对象。

例如：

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

MyBatis 根据映射定义提供相应接口实现，并通过 JDBC 执行实际数据库操作。

其设计特点是保留开发者对 SQL 的控制能力，同时减少重复的数据访问代码。

### 4. ORM、JPA 与 Hibernate

ORM 全称为 Object-Relational Mapping，即对象关系映射。

它解决 Java 对象模型与关系型数据库表结构之间的映射问题。

例如：

```java
@Entity
@Table(name = "users")
public class User {

    @Id
    private Long id;

    private String name;
}
```

ORM 框架可以依据这些映射信息管理对象的持久化行为。

JPA（现代规范名称为 Jakarta Persistence）定义了 Java 对象关系持久化的标准接口和行为。

Hibernate ORM 是广泛使用的 ORM 框架，也是 JPA 规范的重要实现之一。

Spring Data JPA 则在 JPA 基础上提供进一步的 Repository 抽象。

例如：

```java
public interface UserRepository
        extends JpaRepository<User, Long> {

    Optional<User> findByName(String name);
}
```

开发者可以通过约定的方法定义，完成许多常见的数据查询操作。

完整关系如下：

```text
Java 业务代码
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
               JDBC Driver
                  ↓
                Database
```

MyBatis 与 Hibernate 属于不同的数据访问技术选择。

| 技术 | 主要特点 |
|---|---|
| JDBC | 直接访问数据库，控制程度高 |
| JdbcTemplate | 简化 JDBC 操作 |
| MyBatis | 明确控制 SQL 与结果映射 |
| JPA | 定义对象持久化标准 |
| Hibernate | 实现 ORM 及 JPA 相关能力 |
| Spring Data JPA | 简化 Repository 开发 |

使用 ORM 可以减少部分重复 SQL，但也可能引入隐式查询、N+1 查询问题、实体生命周期管理及复杂映射等额外工程问题。

因此，开发者仍然需要理解 SQL、索引和数据库查询原理。

### 5. 数据库连接池

如果每次数据库请求都重新建立物理连接，可能产生较高的连接开销。

连接池通过维护一定数量的可复用数据库连接，提高资源利用效率并控制并发访问规模。

HikariCP 是 Java 生态中的典型 JDBC 连接池。

连接池大小需要结合数据库承载能力、请求处理时间和业务并发量进行配置。连接数量过多也可能增加数据库负担。

## 十七、事务管理：企业级应用的重要基础

事务（Transaction）用于组织一组需要按照特定一致性要求完成的数据库操作。

例如，在银行转账过程中，需要同时完成：

1. 从账户 A 扣除金额。
2. 向账户 B 增加金额。
3. 保存相应的交易记录。

如果其中一个操作失败，其他操作也可能需要撤销。

关系型数据库事务通常通过 ACID 描述其核心特性。

| 特性 | 含义 |
|---|---|
| Atomicity（原子性） | 事务操作作为整体完成或撤销 |
| Consistency（一致性） | 数据满足相应约束和业务一致性要求 |
| Isolation（隔离性） | 控制并发事务之间的相互影响 |
| Durability（持久性） | 已提交事务的结果具有相应持久性保证 |

在 Spring 中，可以通过声明式事务管理简化事务边界。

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

Spring 通常通过事务拦截器和事务管理器协调事务开启、提交和回滚。

但 `@Transactional` 并非万能机制。

开发者需要理解事务隔离级别、锁、回滚规则、代理调用边界和事务传播行为。

此外，本地数据库事务通常无法自动保证远程 API 调用、多个独立数据库或消息系统之间的全局一致性。

这些问题在分布式系统中需要通过幂等性、Outbox、Saga、补偿机制或其他协调方案进行处理。

## 十八、Java 的并发编程与 Web 服务性能

现代后端系统经常需要同时处理大量用户请求。

Java 在并发编程领域具有较为完整的语言和标准库支持。

### 1. 线程

线程是程序中的执行单元。

一个 Java 进程可以包含多个线程，从而同时执行多个任务。

```java
Thread thread = new Thread(() -> {
    System.out.println("Running");
});

thread.start();
```

多个线程可能访问共享对象，因此需要考虑数据竞争、可见性和原子性等问题。

Java Memory Model（Java 内存模型）定义了多线程环境中共享变量的相关访问语义。

开发者可以使用 `synchronized`、`volatile`、Lock、原子类和并发集合等机制组织线程之间的协作。

### 2. 线程池

频繁创建和销毁线程可能产生额外开销。

线程池通过管理和复用线程来执行任务，同时控制并发程度。

Java 提供 `ExecutorService` 等标准 API 支持线程池编程。

传统 Servlet Web 服务通常可以使用工作线程处理请求。

当一个线程等待数据库或外部 API 返回时，它可能暂时无法继续执行其他任务。

### 3. 异步 I/O 与响应式编程

为了提高大量 I/O 等待场景下的资源利用效率，Java 生态发展了异步网络通信和响应式编程机制。

Spring WebFlux 是 Spring Framework 中的响应式 Web 框架，常与 Reactor、Reactor Netty 等技术共同使用。

它通常采用非阻塞 I/O 和事件驱动方式组织请求处理。

例如：

```java
@GetMapping("/hello")
public Mono<String> hello() {
    return Mono.just("Hello World");
}
```

响应式编程对于大量并发连接和异步数据流具有一定价值，但需要相关数据库驱动、外部接口和业务处理链具备适当的非阻塞能力。

在响应式程序中直接执行阻塞操作，可能削弱其并发优势。

### 4. 虚拟线程

现代 Java 提供 Virtual Threads（虚拟线程），为大量并发任务提供更加轻量的线程执行抽象。

虚拟线程由 JVM 调度，并可以在适当的阻塞场景中释放底层平台线程，使程序能够以相对直观的同步代码风格组织大量 I/O 密集型任务。

它改善的是并发任务的组织与线程资源利用方式，并不会自动提高 CPU 密集型计算的速度，也无法消除数据库和网络资源的容量限制。

| 并发方式 | 主要特点 |
|---|---|
| 平台线程与线程池 | 传统、直观、生态成熟 |
| 异步与响应式编程 | 非阻塞 I/O、异步数据流 |
| 虚拟线程 | 轻量线程、同步代码风格 |

后端并发模型需要结合业务类型、系统资源和维护成本选择。复杂的异步模型并不必然适合所有应用。

## 十九、Maven、Gradle 与 Java 工程构建

一个真实 Java 项目通常包含大量源码文件、第三方库、配置资源和测试代码。

因此，需要专门的构建工具组织工程。

### 1. JAR 文件

JAR（Java Archive）是用于打包 Java 类文件及相关资源的归档格式。

一个 Java 应用可以将大量 `.class` 文件和配置文件打包为 JAR。

```text
application.jar
├── META-INF/
├── com/example/
│   ├── Main.class
│   └── UserService.class
└── application.yml
```

传统 JAR 不一定包含所有第三方运行依赖。

Spring Boot 可执行 JAR 通常通过特定打包结构，将应用代码、依赖和启动相关组件组织在一起。

### 2. Maven

Maven 是 Java 生态中的项目构建与依赖管理工具。

它通过 `pom.xml`（Project Object Model）描述项目配置、依赖关系和构建插件。

例如，依赖通常通过以下坐标标识：

```text
groupId
artifactId
version
```

Maven 可以根据项目配置解析依赖，并从软件仓库下载对应构件。

Maven Central 是广泛使用的公共软件构件仓库。

### 3. Maven 构建生命周期

Maven 定义了一套标准构建生命周期。

| 命令 | 主要用途 |
|---|---|
| mvn clean | 清理构建产物 |
| mvn compile | 编译主程序 |
| mvn test | 执行测试 |
| mvn package | 打包应用 |
| mvn verify | 执行进一步验证 |
| mvn install | 将构件安装到本地仓库 |
| mvn deploy | 将构件发布到远程仓库 |

执行后面的生命周期阶段时，Maven 通常会依次执行该生命周期中所需的前置阶段。

这里的 `mvn deploy` 主要指向远程软件构件仓库发布构件，与将应用部署到云服务器属于不同的操作。

### 4. Gradle

Gradle 同样提供依赖管理与构建自动化能力，并支持使用 Kotlin DSL 或 Groovy DSL 描述构建逻辑。

Gradle 具有较灵活的构建模型，也被广泛用于 Android 开发。

### 5. 与其他语言生态的关系

| Java | JavaScript | Python |
|---|---|---|
| Maven / Gradle | npm / pnpm 与构建工具 | pip / uv 与构建工具 |
| pom.xml / build.gradle | package.json | pyproject.toml |
| Maven Central | npm Registry | PyPI |
| JAR | JavaScript 软件包 | Wheel 等分发格式 |

这些技术并非完全一一对应，但都涉及软件依赖、构建、测试和分发等工程问题。

## 二十、现代 Java Web 项目的分层架构

随着业务复杂度增加，Java Web 项目通常需要建立明确的模块边界。

常见的应用分层包括 Controller、Service、Repository，以及领域模型和数据传输对象。

```text
HTTP Request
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

Controller 负责接收请求、读取参数、协调业务调用并组织响应。

它通常应保持相对轻量，避免承担过多具体业务规则。

### Service

Service 负责业务流程、权限规则、事务边界以及多个业务组件之间的协调。

例如，发布帖子、创建订单、执行转账等操作，通常可以由相应的 Service 组织。

### Repository 或 Mapper

Repository 负责数据访问相关职责。

如果项目使用 MyBatis，数据访问层也经常以 Mapper 的形式出现。

### Entity、DTO、VO

Java 项目中还经常出现多种数据对象。

| 对象类型 | 典型职责 |
|---|---|
| Entity | 表示持久化实体或领域实体 |
| DTO | Data Transfer Object，数据传输对象 |
| VO | 在部分 Web 项目中指 View Object，界面或响应对象 |
| Domain Model | 表示业务概念、规则和状态 |
| POJO | 普通 Java 对象的一般性称呼 |

VO 在领域驱动设计中也可能表示 Value Object（值对象），其具体含义需要根据项目上下文判断。

这些名称主要反映不同数据对象在应用架构中的职责，并不对应 Java 语言强制规定的对象类型。

### 项目目录结构

一个典型 Spring Boot 项目可能如下组织：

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

大型项目也可以按照具体业务领域划分模块，例如账户、社区、订单和支付，并在各模块内部建立相应分层。

此外，Clean Architecture（整洁架构）、Hexagonal Architecture（六边形架构）和 Domain-Driven Design（领域驱动设计）等软件设计思想，也被广泛应用于复杂 Java 系统。

这些架构思想强调业务规则、外部基础设施与模块依赖之间的合理关系。

## 二十一、Spring Security 与企业应用安全

安全是企业级后端系统的重要组成部分。

Spring Security 提供身份认证、授权、安全过滤及多种认证协议集成能力。

其中需要区分：

- Authentication：确认请求者的身份。
- Authorization：确定该身份具有哪些操作权限。

典型处理过程如下：

```text
HTTP Request
      ↓
Security Filter Chain
      ↓
身份凭证校验
      ↓
建立 Security Context
      ↓
访问权限检查
      ↓
Controller
```

Spring Security 可以集成 Session、Cookie、Bearer Token、JWT、OAuth 2.0 和 OpenID Connect 等机制。

其中，OAuth 2.0 主要是一套授权框架，OpenID Connect 在其基础上提供标准化身份认证能力。

JWT 则是一种用于表达和传输声明信息的令牌格式。

一个可靠的后端系统还需要关注密码存储、输入校验、资源所有权、CSRF、跨域策略、密钥管理和安全审计等问题。

框架能够提供安全开发的基础机制，但具体业务权限和安全边界仍然需要开发者正确设计。

## 二十二、从单体应用到分布式系统

Java 常被用于大型企业应用，因此其生态与分布式系统技术具有密切关系。

### 1. 单体应用

单体应用（Monolithic Application）通常将多个业务模块构建在同一个主要应用部署单元中。

```text
Spring Boot Application
├── 用户模块
├── 社区模块
├── 订单模块
├── 支付模块
└── 通知模块
          ↓
       数据库
```

单体架构具有部署简单、调用链较短、事务管理相对直接等优势。

只要内部模块边界清晰，单体应用同样可以支持相当复杂的业务系统。

### 2. 微服务架构

微服务架构将系统划分为多个具有明确业务边界、能够相对独立部署的服务。

```text
客户端
   ↓
API Gateway
   ├── 用户服务
   ├── 订单服务
   ├── 支付服务
   └── 通知服务
```

不同服务可以通过 HTTP、RPC 或消息系统进行通信。

微服务能够支持独立部署、团队分工和局部扩缩容，但也会引入网络延迟、服务发现、故障传播、跨服务一致性和运维复杂度等问题。

### 3. Spring Cloud

Spring Cloud 提供构建分布式应用时常见的技术集成和开发抽象。

其涉及能力包括网关、配置管理、服务发现、负载均衡及故障保护等。

Java 分布式生态中还存在 Apache Dubbo、gRPC 等 RPC 技术，以及 Nacos 等服务发现与配置管理方案。

分布式系统的实现并不必须依赖 Spring Cloud。具体基础设施可以由其他框架、服务平台或 Kubernetes 生态提供。

## 二十三、Redis、消息队列与其他中间件

完整的企业应用经常需要数据库之外的基础设施。

| 技术 | 主要职责 |
|---|---|
| Redis | 缓存、临时数据与部分协调机制 |
| Kafka | 分布式事件流与消息处理 |
| RabbitMQ | 消息队列及异步任务通信 |
| Elasticsearch / OpenSearch | 搜索与日志分析 |
| Nacos | 服务发现和配置管理 |
| Nginx / Caddy | Web 服务与反向代理 |
| HikariCP | JDBC 数据库连接池 |

这些组件能够改善特定系统能力，但也会增加运行资源、故障模式和维护成本。

例如，Redis 缓存可以减少部分数据库查询压力，同时需要处理缓存失效与数据一致性问题。

消息队列可以支持异步处理和业务解耦，同时需要考虑消息重复、消费失败、顺序和幂等性。

技术组件的引入应当建立在明确业务需求和实际系统瓶颈之上。

其中 Redis、Kafka、RabbitMQ 等并非 Java 专有技术。Python、Go、JavaScript、Rust 等生态同样可以使用这些基础设施。

## 二十四、Java 应用的测试、监控与部署

软件开发的完整生命周期不仅包括功能实现，还包括测试、交付、运行和维护。

### 1. 测试体系

Java 生态具有成熟的测试工具。

| 工具 | 主要作用 |
|---|---|
| JUnit | 单元及自动化测试 |
| Mockito | 模拟依赖对象 |
| Spring Test | Spring 应用测试支持 |
| MockMvc | Spring MVC 接口测试 |
| Testcontainers | 利用容器运行真实测试依赖 |
| JaCoCo | 代码覆盖率分析 |

测试可以按照范围划分为单元测试、集成测试、API 测试和端到端测试等。

其中，数据库事务、并发访问和安全权限等行为通常需要适当的集成测试验证。

### 2. 日志与可观测性

生产系统需要持续观察运行状态。

现代可观测性（Observability）通常涉及三类主要信号：

| 信号 | 作用 |
|---|---|
| Logs | 记录程序事件和错误信息 |
| Metrics | 统计请求量、延迟和资源使用情况 |
| Traces | 追踪请求在多个组件或服务中的调用过程 |

Java 生态中的 SLF4J、Logback、Micrometer、Spring Boot Actuator 和 OpenTelemetry 等技术，能够提供不同层次的相关支持。

结合 Prometheus、Grafana 等工具，可以建立应用运行指标的采集与监控体系。

### 3. 应用部署

Java 后端可以直接部署在 Linux 服务器上。

典型架构如下：

```text
互联网用户
      ↓ HTTPS
Nginx / Caddy
      ↓
Spring Boot
      ↓
数据库与其他服务
```

应用可以通过操作系统的进程管理机制，例如 systemd，完成持续运行及故障重启。

也可以使用 Docker 将应用及运行依赖组织为容器镜像。

当系统需要管理大量容器实例时，还可以采用 Kubernetes 等容器编排平台。

Kubernetes 提供应用部署、服务发现、资源调度和扩缩容等基础能力，但同时具有一定运维成本。

小型和中型 Java 系统并不必然需要微服务或 Kubernetes。

## 二十五、Java 生态的历史演进

Java 技术体系之所以显得庞大，一个重要原因是不同历史阶段形成的技术长期并存。

| 发展阶段 | 代表技术与设计方向 |
|---|---|
| Java 基础平台形成 | JDK、JVM、Java 标准库 |
| 早期企业级开发 | J2EE、Servlet、JSP、EJB |
| 企业应用框架发展 | Spring、Struts、Hibernate |
| 分层 Web 应用普及 | Spring MVC、MyBatis、SSM |
| 自动化应用配置 | Spring Boot、嵌入式服务器 |
| 分布式与云原生 | Spring Cloud、Docker、Kubernetes |
| 现代运行机制 | 虚拟线程、AOT、GraalVM |
| AI 应用集成 | Spring AI、LangChain4j |

在国内 Java Web 教学与工程资料中，还经常看到不同历史阶段形成的技术组合。

**SSH：** Struts + Spring + Hibernate。

**SSM：** Spring + Spring MVC + MyBatis。

**Spring Boot + MyBatis：** 以 Spring Boot 简化应用配置和启动，使用 Spring MVC 处理请求，并采用 MyBatis 完成数据库访问。

这些组合具有共同的底层基础，只是在 Web 框架、配置方式、数据访问技术和工程组织方式上存在差异。

理解历史演进有助于阅读旧项目，并判断哪些知识仍然具有长期价值，哪些技术主要适用于特定历史环境。

## 二十六、Java Web 与其他后端生态的关系

Java Web 并不构成一套与其他编程语言完全不同的软件运行原理。

将 Spring Boot 与 Hono、Express、FastAPI 等框架进行对照，可以发现大量共同概念。

| 技术职责 | Java Web | JavaScript / TypeScript | Python |
|---|---|---|---|
| 语言 | Java | JavaScript / TypeScript | Python |
| 运行环境 | JVM | Node.js | CPython 等 |
| HTTP 基础设施 | Tomcat、Netty | Node HTTP Server、运行时适配器 | Uvicorn、其他 WSGI/ASGI Server |
| Web 框架 | Spring MVC | Hono、Express | FastAPI、Flask |
| 工程化框架 | Spring Boot | NestJS | Django 等 |
| 路由 | @GetMapping | app.get() | @app.get() |
| 公共请求处理 | Filter、Interceptor | Middleware | Middleware |
| 依赖管理 | Maven、Gradle | npm、pnpm | pip、uv |
| 数据访问 | JDBC、MyBatis、JPA | 数据库驱动、Drizzle、Prisma | 数据库驱动、SQLAlchemy |
| 部署 | JAR、JVM、容器 | Node.js 应用、容器 | Python 应用、容器 |

这些对应关系用于比较技术职责，并不表示具体实现机制完全相同。

例如，Spring Boot 强调应用组件管理与自动配置；NestJS 强调模块化和依赖注入；Hono 侧重轻量 HTTP 请求处理；FastAPI 则强调 API 定义、类型校验和 Python 开发生态。

它们共同建立在编程语言、操作系统、网络协议、数据库与软件工程等基础知识之上。

## 二十七、一次完整的 Java Web 请求生命周期

将前面介绍的技术连接起来，可以得到一次典型 Java Web 请求的完整处理链路。

假设客户端需要查询编号为 123 的用户：

```text
GET /api/users/123
```

在一个典型 Spring Boot Servlet 应用中，请求可能经历以下过程：

```text
客户端
   ↓
DNS、TCP/TLS、HTTP
   ↓
Nginx / Caddy（可选）
   ↓
Tomcat
   ↓
Servlet Filter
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
数据库连接池
   ↓
JDBC Driver
   ↓
MySQL / PostgreSQL
```

数据库返回查询结果后，程序沿相应调用链返回，并由 Web 框架将业务对象转换为 HTTP 响应。

例如：

```json
{
    "id": 123,
    "name": "Alice"
}
```

在这个过程中：

- 操作系统提供网络、线程和内存管理基础。
- JVM 执行 Java 程序并管理运行资源。
- Tomcat 提供 HTTP 与 Servlet 运行环境。
- Spring MVC 负责请求匹配和分发。
- Spring 容器管理 Controller、Service 和 Repository。
- Spring Security 处理相应的安全规则。
- JDBC 及相关框架完成数据库访问。
- Spring Boot 负责协调应用配置及启动。

这是一种典型架构，并非所有 Java Web 应用都需要经过其中的全部组件。

## 二十八、如何系统学习 Java 生态？

Java 生态包含大量技术，但初学者可以围绕一条具有逻辑连续性的主线进行学习。

| 学习阶段 | 核心知识 | 实践目标 |
|---|---|---|
| 第一阶段 | Java 语法、面向对象、集合、异常、泛型 | 编写独立 Java 程序 |
| 第二阶段 | JDK、JVM、字节码、内存与线程 | 理解程序运行过程 |
| 第三阶段 | Socket、HTTP、Servlet、Tomcat | 理解 Web 服务底层机制 |
| 第四阶段 | Maven、Spring IoC、DI、AOP | 理解应用组件管理 |
| 第五阶段 | Spring Boot、Spring MVC | 开发完整 HTTP API |
| 第六阶段 | SQL、JDBC、MyBatis 或 JPA | 实现数据持久化 |
| 第七阶段 | 事务、安全、异常、测试 | 构建可靠的业务系统 |
| 第八阶段 | Linux、Docker、日志与监控 | 完成应用部署 |
| 第九阶段 | Redis、消息队列、分布式系统 | 扩展系统架构能力 |

在学习过程中，可以选择一个简单的用户管理系统、社区应用或任务管理程序作为持续演进的实践项目。

最初使用 Java 标准库完成基本功能，随后引入 HTTP 服务，再使用 Spring Boot 组织应用，进一步接入数据库、身份认证、测试和部署。

这种逐步增加软件抽象与基础设施的方式，有助于理解每项技术产生的实际原因。

## 结语

Java 生态是一套经过长期发展形成的完整软件技术体系。

Java 语言提供表达程序逻辑的基础；JDK 提供开发工具；JVM 负责程序执行与运行时管理；Java SE 提供标准平台能力；Jakarta EE 定义企业级开发规范；Servlet 与 Tomcat 建立传统 Java Web 的运行基础；Spring Framework 组织应用组件；Spring MVC 处理 Web 请求；Spring Boot 简化应用创建与交付；JDBC、MyBatis 和 Hibernate 等技术连接业务程序与数据库；Maven、Gradle 负责工程构建与依赖管理。

在这些核心技术之外，Spring Security、Redis、消息队列、Docker、Kubernetes 等工具进一步扩展了 Java 应用的安全、性能和系统部署能力。

理解 Java 生态的关键，是明确技术之间的抽象层次、职责边界、依赖关系和历史背景。

从更广泛的计算机科学视角来看，Java Web 只是现代软件系统的一种实现体系。其底层仍然建立在计算机体系结构、操作系统、编译原理、计算机网络、数据库和软件工程之上。

掌握这些基础原理，能够帮助开发者理解 Java 生态为何形成当前的结构，也能够将相关知识迁移到 JavaScript、Python、Go、Rust 等其他软件开发体系中。

## 参考资料与延伸阅读

- [Java 官方学习平台](https://dev.java/learn/)
- [OpenJDK](https://openjdk.org/)
- [Java 语言与虚拟机规范](https://docs.oracle.com/javase/specs/)
- [Jakarta EE 官方规范](https://jakarta.ee/specifications/)
- [Apache Tomcat](https://tomcat.apache.org/)
- [Spring Framework 官方文档](https://docs.spring.io/spring-framework/reference/)
- [Spring Boot 官方文档](https://docs.spring.io/spring-boot/)
- [Spring Initializr](https://start.spring.io/)
- [Spring Security](https://spring.io/projects/spring-security)
- [MyBatis 中文文档](https://mybatis.org/mybatis-3/zh_CN/)
- [Hibernate ORM](https://hibernate.org/orm/)
- [Apache Maven](https://maven.apache.org/guides/)
- [Gradle](https://docs.gradle.org/)
- [GraalVM](https://www.graalvm.org/)


