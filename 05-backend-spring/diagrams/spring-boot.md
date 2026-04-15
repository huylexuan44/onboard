# Sơ đồ — Spring Boot Todo

Một process **:3000**: REST JSON, MVC Thymeleaf, JPA → PostgreSQL.

---

## 1. Hai cổng vào UI

```mermaid
flowchart TB
  APP[Spring Boot TodoApplication]

  REST[REST /api/todos JSON]
  MVC[MVC /mvc/todos HTML form]

  PG[(PostgreSQL)]

  APP --> REST
  APP --> MVC
  APP --> PG

  ANG[Angular] --> REST
  VAN[vanilla] --> REST
  BR[Browser form] --> MVC
```

---

## 2. Lớp xử lý (khái niệm)

```mermaid
flowchart TB
  TC[TodoController REST]
  TM[TodoMvcController]
  SVC[Service nghiệp vụ]
  REP[Spring Data JPA Repository]
  ENT[Entity JPA]
  PG[(PostgreSQL)]

  TC --> SVC
  TM --> SVC
  SVC --> REP --> ENT --> PG
```

---

## 3. REST vs MVC

```mermaid
flowchart LR
  subgraph api [API máy đọc]
    REST["/api/todos<br/>JSON"]
  end
  subgraph human [Người + trình duyệt]
    MVC["/mvc/todos<br/>Thymeleaf"]
  end
  BOTH[Cùng service / DB]
  REST --> BOTH
  MVC --> BOTH
```

---

## 4. Postman / contract

```mermaid
flowchart LR
  PM[Postman collection]
  REST[/api/todos]
  PM --> REST
```

File: `postman/todoapp-api.postman_collection.json`.
