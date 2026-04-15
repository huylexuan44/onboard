# 05-backend-spring

API Todo (REST + JSON), giao diện server-side (MVC + Thymeleaf), PostgreSQL, Spring Boot 3.4 / Java 17.

Tổng quan monorepo: [../README.md](../README.md). Sơ đồ: [diagrams/README.md](diagrams/README.md).

## API REST (`/api/todos`)

| Method | Path | Body |
|--------|------|------|
| `GET` | `/api/todos` | — |
| `POST` | `/api/todos` | `{ "title": string, "completed"?: boolean }` |
| `PATCH` | `/api/todos/{id}` | `{ "title"?: string, "completed"?: boolean }` |
| `DELETE` | `/api/todos/{id}` | — |

Base: **http://localhost:3000**. Lỗi JSON: `{ "error": "..." }`.  
Giao diện server-side (không phải JSON): **http://localhost:3000/mvc/todos**

## Môi trường — Windows

### JDK 17

1. Tải **JDK 17** (khuyên dùng **Eclipse Temurin**): [https://adoptium.net/](https://adoptium.net/) → Windows x64 → cài **.msi**.
2. Trong installer, bật tùy chọn **Set JAVA_HOME** / **Add to PATH** (nếu có).
3. Kiểm tra **PowerShell** hoặc **cmd**:
   ```bat
   java -version
   ```
   Cần thấy phiên bản **17.x**.

**Đặt `JAVA_HOME` thủ công** (khi `java` chưa chạy được):

1. Tìm thư mục JDK, ví dụ: `C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot\`.
2. **Cài đặt Windows** → **Hệ thống** → **Giới thiệu** → **Cài đặt hệ thống nâng cao** → **Biến môi trường**.
3. **Biến hệ thống** → **Mới** → tên `JAVA_HOME`, giá trị là đường dẫn JDK ở trên.
4. Sửa biến **`Path`** → **Mới** → `%JAVA_HOME%\bin`.
5. Mở lại terminal và chạy lại `java -version`.

### Maven (wrapper, không cần cài Maven riêng)

Trong thư mục **`05-backend-spring`** đã có **`mvnw.cmd`**. Dùng lệnh này trên Windows:

```bat
cd path\to\todoapp\05-backend-spring
mvnw.cmd spring-boot:run
```
<!-- 
cd /Users/ngoc/dev/todoapp/05-backend-spring && ./mvnw -q spring-boot:run -->

(Lần đầu có thể tải Maven qua wrapper — cần mạng.)

**macOS / Linux:** dùng `./mvnw spring-boot:run`.

### PostgreSQL (Windows — team cài trực tiếp, không dùng Docker)

1. Cài [PostgreSQL for Windows](https://www.postgresql.org/download/windows/).
2. Bật dịch vụ PostgreSQL (**services.msc**), port mặc định **5432**.
3. Tạo database **`todoapp`** (pgAdmin / `psql`).
4. Đặt mật khẩu user (ví dụ `postgres`) và **khớp** với `application.yml` hoặc biến môi trường `PGUSER` / `PGPASSWORD`.

*(File `docker-compose.yml` ở repo chỉ dùng khi môi trường khác chọn Docker; có thể bỏ qua.)*

Sau khi Postgres đã chạy, dùng lệnh **`mvnw.cmd spring-boot:run`** như trên.

- REST: `http://localhost:3000/api/todos`
- MVC: `http://localhost:3000/mvc/todos`

Biến môi trường (tùy chọn): `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, `PGPASSWORD`. Trên Windows có thể đặt trong **Biến môi trường** (GUI) hoặc PowerShell: `[System.Environment]::SetEnvironmentVariable('PGPASSWORD','...','User')` rồi mở lại terminal/IDE.

CORS cho REST: mọi cổng trên `http://localhost:*` và `http://127.0.0.1:*` (Angular, static server, …).

## Postman

Import file **`postman/todoapp-api.postman_collection.json`** (Postman / Insomnia / Hoppscotch hỗ trợ collection tương tự).

- Biến collection **`baseUrl`**: mặc định `http://localhost:3000`.
- **`todoId`**: điền UUID sau khi **Create todo** để gọi PATCH/DELETE.

## VS Code / Cursor — extension gợi ý

- **Extension Pack for Java** (`vscjava.vscode-java-pack`) — language support, debug, Maven, test.
- **Spring Boot Extension Pack** (VMware) — Spring Boot / dashboard (tùy chọn nhưng nên có).

Sau khi cài, mở folder chứa `pom.xml`, đợi Java language server import Maven.

### Debug (VS Code / Cursor)

- Mở **[../todoapp.code-workspace](../todoapp.code-workspace)** hoặc folder **`todoapp`**, đợi Maven import xong → **`Debug: backend-spring (TodoApplication)`** → F5. Trước khi debug, **preLaunchTask** chạy `mvnw compile` trong `05-backend-spring/`. HTTP app **port 3000**.
- `../.vscode/launch.json`: `classPaths` = **`["$Auto"]`**, `modulePaths` = **`[]`** (Spring Boot không dùng JPMS), `projectName` = **`backend-spring`**, `cwd` = **`${workspaceFolder}/05-backend-spring`**.

**Lỗi** *Cannot resolve the modulepaths/classpaths*: **Java: Clean Java Language Server Workspace** → reload; đảm bảo không mở workspace **hai lần** cùng project Maven (ví dụ vừa `todoapp` vừa thêm folder `05-backend-spring` trùng `pom.xml`).

**Chỉ mở folder `05-backend-spring`:** trong `launch.json` đổi `cwd` thành `${workspaceFolder}` (và bỏ `preLaunchTask` nếu không đặt `tasks.json` tương đối đúng).

**Windows:** nếu Java extension không nhận JDK, trong **Settings** đặt **`java.jdt.ls.java.home`** (hoặc **Java: Configure Java Runtime**) trỏ tới thư mục JDK 17 (ví dụ `C:\Program Files\Eclipse Adoptium\jdk-17...`).

## Cấu trúc (rút gọn)

```
05-backend-spring/
├── pom.xml
├── mvnw
├── postman/
│   └── todoapp-api.postman_collection.json
└── src/main/
    ├── java/com/todoapp/
    │   ├── TodoApplication.java      # entry
    │   ├── config/                   # CORS, …
    │   ├── controller/
    │   │   ├── TodoController.java   # REST /api/todos
    │   │   └── TodoMvcController.java # MVC /mvc/todos
    │   ├── dto/                      # request/response DTO
    │   ├── entity/                   # JPA entity
    │   ├── exception/                # @RestControllerAdvice
    │   ├── repository/               # Spring Data JPA
    │   ├── service/                  # nghiệp vụ
    │   └── util/                     # JsonLog, …
    └── resources/
        ├── application.yml
        └── templates/mvc/            # Thymeleaf (todos.html)
```
