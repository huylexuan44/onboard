# Todo App — monorepo

Nhiều backend và frontend dùng chung contract REST **`/api/todos`**. Chi tiết từng phần nằm trong **README của từng thư mục** bên dưới.

**Quy ước tên thư mục:** tiền tố **`NN-`** (hai chữ số, ví dụ `01-`, `02-`) là **thứ tự gợi ý** khi đi từng bước; phần sau dấu gạch mô tả **stack / vai trò** (giống cách `00-training-web-basics` dùng `01-html-semantic` bên trong).

**Các app ở root (00 → 05):** `00-training-web-basics` → `01-backend-express-basic` (Express in-memory) → `02-backend-express-typeorm` → `03-frontend-vanilla-js` → `04-frontend-angular` → `05-backend-spring`. Thư mục `onboarding/` không đánh số — vào team trước.

**Thành viên mới (ưu tiên Windows):** bắt đầu từ **[onboarding/README.md](onboarding/README.md)** — checklist, cài đặt máy, Git, chạy project, xử lý lỗi thường gặp.

**VS Code / Cursor + Java / Spring:** nên mở **[todoapp.code-workspace](todoapp.code-workspace)** (một folder `todoapp` + cấu hình JVM cho Language Server) hoặc mở folder repo; **`launch.json`** dùng `classPaths: ["$Auto"]`, `modulePaths: []`, và **preLaunchTask** `mvnw compile` trong `05-backend-spring`. Tránh thêm **hai** workspace folder trỏ cùng một `pom.xml` — dễ khiến JDT import trùng và mất classpath.

**Sơ đồ theo từng project (Mermaid trong Markdown):** [diagrams/README.md](diagrams/README.md).

## Sơ đồ monorepo (Mermaid)

### 1. Project nào phụ thuộc PostgreSQL?

```mermaid
flowchart TB
  PG[(PostgreSQL :5432<br/>cài trên Windows)]

  subgraph codb [Cần DB khi chạy API]
    V2[02-backend-express-typeorm<br/>Express + TypeORM]
    SP[05-backend-spring<br/>Spring + JPA]
  end

  subgraph nodb [Không cần DB repo này]
    B1[01-backend-express-basic<br/>Express in-memory]
    TR[00-training-web-basics<br/>chỉ file tĩnh + JS]
    FA[04-frontend-angular]
    FV[03-frontend-vanilla-js]
  end

  V2 --> PG
  SP --> PG
```

**Ghi chú:** `04-frontend-angular` / `03-frontend-vanilla-js` / `00-training-web-basics` không kết nối Postgres trực tiếp — chúng gọi **API** (API mới là client của DB).

### 2. Luồng dev típ: SPA → REST (một backend trên port 3000)

```mermaid
flowchart LR
  subgraph browser [Trình duyệt]
    ANG[04-frontend-angular<br/>:4200]
    VAN[03-frontend-vanilla-js<br/>:5500]
  end

  API{{HTTP JSON<br/>/api/todos :3000}}

  subgraph backends [Chọn một lúc chạy]
    E1[01-backend-express-basic]
    E2[02-backend-express-typeorm]
    SJ[05-backend-spring REST]
  end

  ANG --> API
  VAN --> API

  API -.-> E1
  API -.-> E2
  API -.-> SJ
```

Công cụ như **Postman** cũng trỏ tới cùng URL **`/api/todos`**.

### 3. `05-backend-spring`: REST + Thymeleaf + Postgres trong một process

```mermaid
flowchart TB
  SP[05-backend-spring :3000]

  REST[REST /api/todos<br/>JSON cho Angular / vanilla-js / Postman]
  MVC[MVC /mvc/todos<br/>HTML form server-render]
  PG[(PostgreSQL)]

  SP --> REST
  SP --> MVC
  SP --> PG

  ANG[Angular] -->|fetch| REST
  VAN[03-frontend-vanilla-js] -->|fetch| REST
  BR[Browser mở /mvc/todos] -->|GET/POST form| MVC
```

### 4. Luồng request/response REST (khái niệm)

```mermaid
sequenceDiagram
  participant C as Client Angular hoặc vanilla-js
  participant A as API :3000 /api/todos
  participant D as DB tùy backend

  C->>+A: GET danh sách
  A->>+D: truy vấn tùy stack
  D-->>-A: rows
  A-->>-C: JSON Todo array

  C->>+A: POST tạo todo
  A->>+D: insert tùy stack
  D-->>-A: ok
  A-->>-C: JSON Todo mới
```

**Lưu ý:** `01-backend-express-basic` **không** gọi DB; `02-backend-express-typeorm` / `05-backend-spring` mới tương tác Postgres.

## Mục lục

| Thư mục | Mô tả | Tài liệu |
|---------|--------|----------|
| `onboarding/` | **Vào team:** Windows, Git, chạy app, troubleshooting | [onboarding/README.md](onboarding/README.md) |
| `00-training-web-basics/` | **Training** HTML / CSS / JS cho người mới | [00-training-web-basics/README.md](00-training-web-basics/README.md) |
| `01-backend-express-basic/` | Express + TypeScript, dữ liệu **in-memory** | [01-backend-express-basic/README.md](01-backend-express-basic/README.md) |
| `02-backend-express-typeorm/` | Express + TypeORM + **PostgreSQL** | [02-backend-express-typeorm/README.md](02-backend-express-typeorm/README.md) |
| `03-frontend-vanilla-js/` | HTML / CSS / JavaScript (không build tool) | [03-frontend-vanilla-js/README.md](03-frontend-vanilla-js/README.md) |
| `04-frontend-angular/` | Angular 19 | [04-frontend-angular/README.md](04-frontend-angular/README.md) |
| `05-backend-spring/` | Spring Boot + JPA + Thymeleaf MVC | [05-backend-spring/README.md](05-backend-spring/README.md) |

## PostgreSQL (cài trên Windows — team không dùng Docker)

1. Tải và cài **PostgreSQL for Windows**: [https://www.postgresql.org/download/windows/](https://www.postgresql.org/download/windows/).
2. Ghi nhớ **mật khẩu** user `postgres` (hoặc user team quy định).
3. Mở **pgAdmin** hoặc `psql`, tạo database tên **`todoapp`** (nếu chưa có).
4. Đảm bảo dịch vụ **postgresql** đang chạy (Services.msc → PostgreSQL).

Kết nối mặc định trong code: host **`localhost`**, port **`5432`**, database **`todoapp`**, user/password khớp file `.env` (`02-backend-express-typeorm`) hoặc `application.yml` (`05-backend-spring`). Chi tiết: [onboarding/02-windows-moi-truong.md](onboarding/02-windows-moi-truong.md) mục PostgreSQL.

`01-backend-express-basic/` **không** cần Postgres. `02-backend-express-typeorm/` và `05-backend-spring/` **cần** Postgres khi chạy.

*(Trong repo có file `docker-compose.yml` — chỉ dùng nếu môi trường khác chọn Docker; **team hiện tại bỏ qua**.)*

## Gợi ý nhanh

1. Bật **PostgreSQL** trên máy (nếu dùng backend có DB)
2. Chọn **một** API trên port **3000** — xem README từng backend
3. Chạy `04-frontend-angular/` hoặc `03-frontend-vanilla-js/` — xem README từng frontend

## Postman

Import collection: [05-backend-spring/postman/todoapp-api.postman_collection.json](05-backend-spring/postman/todoapp-api.postman_collection.json) (đổi `baseUrl` nếu API không dùng port 3000).
