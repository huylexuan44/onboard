# Sơ đồ — Angular Todo (frontend)

Port mặc định **4200**. API: [../../01-backend-express-basic/README.md](../../01-backend-express-basic/README.md) (hoặc `02-backend-express-typeorm` / `05-backend-spring`) tại **:3000**.

---

## 1. Vị trí trong monorepo

```mermaid
flowchart LR
  subgraph browser [Trình duyệt :4200]
    ANG[Angular app]
  end
  API["/api/todos :3000"]
  ANG -->|HttpClient JSON| API
```

---

## 2. Cấu trúc rút gọn (file chính)

```mermaid
flowchart TB
  CFG[app.config.ts<br/>provideHttpClient]
  COMP[app.component<br/>standalone UI]
  SVC[todo.service.ts<br/>GET POST PATCH DELETE]
  CFG --> COMP
  COMP --> SVC
  SVC --> HTTP[HttpClient]
```

---

## 3. Luồng đọc danh sách todo

```mermaid
sequenceDiagram
  participant U as User
  participant C as AppComponent
  participant S as TodoService
  participant H as HttpClient
  participant API as Backend :3000
  U->>C: Mở trang / tải lại
  C->>S: getTodos()
  S->>H: GET /api/todos
  H->>API: HTTP
  API-->>H: JSON array
  H-->>S: Observable
  S-->>C: dữ liệu
  C-->>U: Hiển thị list
```

---

## 4. CORS

```mermaid
flowchart LR
  O["Origin :4200"]
  B["Backend CORS<br/>localhost / 127.0.0.1 *"]
  O -->|preflight + request| B
```

Backend monorepo đã mở CORS cho nhiều cổng dev — Angular **4200** tương thích.
