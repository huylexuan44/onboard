# Sơ đồ — Vanilla JS + REST

Port **5500** (`serve`). **Không** mở `file://` — CORS sẽ chặn.

---

## 1. Luồng trang → API

```mermaid
flowchart LR
  subgraph dev [Dev]
    S["serve :5500"]
    HTML[index.html + app.js]
    S --> HTML
  end
  API["Backend /api/todos :3000"]
  HTML -->|fetch same-host :3000| API
```

---

## 2. Các file và vai trò

```mermaid
flowchart TB
  IDX[index.html khung]
  CSS[styles.css]
  JS[app.js module]
  IDX --> JS
  IDX --> CSS
  JS --> F[fetch JSON]
  F --> DOM[Cập nhật DOM]
```

---

## 3. Đổi base URL API

```mermaid
flowchart LR
  U["http://localhost:5500/?api=http://127.0.0.1:3000/api/todos"]
  U --> JS[app.js đọc query]
  JS --> REQ[Mọi fetch dùng base này]
```

---

## 4. So sánh nhanh với Angular

```mermaid
flowchart TB
  V[03-frontend-vanilla-js<br/>fetch thủ công]
  A[04-frontend-angular<br/>HttpClient + service]
  V --> API[/api/todos]
  A --> API
```
