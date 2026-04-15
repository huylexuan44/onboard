# 04-frontend-angular

Ứng dụng Todo — **Angular 19** (standalone components, `HttpClient`).

Sơ đồ: [diagrams/README.md](diagrams/README.md)

## Yêu cầu

- **Node.js** (LTS khuyến nghị)
- Một backend Todo chạy tại **http://localhost:3000** (xem [../01-backend-express-basic/README.md](../01-backend-express-basic/README.md), [../02-backend-express-typeorm/README.md](../02-backend-express-typeorm/README.md) hoặc [../05-backend-spring/README.md](../05-backend-spring/README.md))

## Chạy

```bash
npm install
npm start
```

Trình duyệt: **http://localhost:4200** (mặc định `ng serve`).

## API

`src/app/todo.service.ts` gọi **`http://localhost:3000/api/todos`**.  
Đổi URL trong file đó nếu backend dùng host/port khác.

## CORS

Backend monorepo đã bật CORS cho `localhost` / `127.0.0.1` nhiều cổng — Angular **4200** tương thích.

## Cấu trúc (rút gọn)

```
src/app/
  app.component.*    # UI todo
  app.config.ts      # provideHttpClient
  todo.service.ts    # gọi REST
```
