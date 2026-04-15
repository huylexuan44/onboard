# 01-backend-express-basic

API Todo — **Express + TypeScript**, dữ liệu **lưu trong RAM** (tắt server là mất hết). **Không** cần PostgreSQL.

Monorepo: [../README.md](../README.md) · Sơ đồ: [diagrams/README.md](diagrams/README.md)

## Chạy

```bash
npm install
npm run dev
```

Mặc định: **http://localhost:3000**

## API (`/api/todos`)

| Method | Path | Body |
|--------|------|------|
| `GET` | `/api/todos` | — |
| `POST` | `/api/todos` | `{ "title": string, "completed"?: boolean }` |
| `PATCH` | `/api/todos/:id` | `{ "title"?: string, "completed"?: boolean }` |
| `DELETE` | `/api/todos/:id` | — |

Lỗi: `{ "error": "..." }`.  
CORS: `http://localhost:*`, `http://127.0.0.1:*` (mọi cổng).

## Cấu trúc

- `src/index.ts` — toàn bộ route và logic (một file).

## Kết hợp frontend

Bật backend này trước, sau đó chạy [../04-frontend-angular/README.md](../04-frontend-angular/README.md) hoặc [../03-frontend-vanilla-js/README.md](../03-frontend-vanilla-js/README.md) (API cùng port **3000**).
