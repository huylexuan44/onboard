# Sơ đồ — Lộ trình onboarding

Ưu tiên **Windows**. Chi tiết từng bước trong các file `00`–`05`.

---

## 1. Thứ tự đọc lần đầu

```mermaid
flowchart LR
  Z["00 Bản đồ tài liệu"]
  A["01 Checklist 3 ngày"]
  B["02 Môi trường Windows"]
  C["03 Git cơ bản"]
  D["04 Chạy dự án"]
  E["05 Lỗi thường gặp"]
  Z --> A --> B --> C --> D --> E
```

---

## 2. Sau onboarding → học web → repo

```mermaid
flowchart TB
  OB[Onboarding xong]
  TR[00-training-web-basics]
  ROOT[README monorepo]
  OB --> TR
  OB --> ROOT
  TR --> FV[03-frontend-vanilla-js / 04-frontend-angular]
```

---

## 3. Chạy full stack (ý tưởng)

```mermaid
flowchart TB
  PG[(PostgreSQL<br/>nếu backend cần DB)]
  API[API :3000]
  FE[Frontend :4200 hoặc :5500]

  PG -.-> API
  FE --> API
```

`01-backend-express-basic` **không** cần bước Postgres — xem [04-chay-du-an.md](../04-chay-du-an.md).

---

## 4. Công cụ theo việc (Windows)

```mermaid
mindmap
  root((Cài gì?))
    Node npm
    Git
    VS Code Cursor
    PostgreSQL khi dùng TypeORM hoặc Spring
    JDK 17 khi dùng Spring
```

Chi tiết: [../02-windows-moi-truong.md](../02-windows-moi-truong.md).
