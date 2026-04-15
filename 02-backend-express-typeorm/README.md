# 02-backend-express-typeorm

API Todo — **Express + TypeScript**, **TypeORM**, **PostgreSQL**, kiến trúc controller → service → repository.

Monorepo: [../README.md](../README.md) · Sơ đồ: [diagrams/README.md](diagrams/README.md)

## Yêu cầu

- **PostgreSQL** cài **trên Windows** (team không dùng Docker): tạo database **`todoapp`**, bật dịch vụ — xem [../onboarding/02-windows-moi-truong.md](../onboarding/02-windows-moi-truong.md) mục 4 và [../README.md](../README.md).

## Chạy

```bash
npm install
npm run dev
```

Mặc định: **http://localhost:3000**

## Cấu hình

Tạo / chỉnh `.env` (mẫu: `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, `PGPASSWORD`, `TYPEORM_SYNC`, `PORT`).

## API (`/api/todos`)

| Method | Path | Body |
|--------|------|------|
| `GET` | `/api/todos` | — |
| `POST` | `/api/todos` | `{ "title": string, "completed"?: boolean }` |
| `PATCH` | `/api/todos/:id` | `{ "title"?: string, "completed"?: boolean }` |
| `DELETE` | `/api/todos/:id` | — |

Lỗi: `{ "error": "..." }`.  
CORS: `http://localhost:*`, `http://127.0.0.1:*`.

**Postman:** [../05-backend-spring/postman/todoapp-api.postman_collection.json](../05-backend-spring/postman/todoapp-api.postman_collection.json)

## Cấu trúc (rút gọn)

```
src/
  config/          # env, DataSource
  entities/
  repositories/
  services/
  controllers/
  routes/
  middlewares/
  app.ts
  index.ts
```

## Frontend

Sau khi API chạy: [../04-frontend-angular/README.md](../04-frontend-angular/README.md) hoặc [../03-frontend-vanilla-js/README.md](../03-frontend-vanilla-js/README.md).
