# 03-frontend-vanilla-js

Giao diện Todo — **HTML + CSS + JavaScript** (module), không framework, gọi API bằng `fetch`.

Monorepo: [../README.md](../README.md) · Sơ đồ: [diagrams/README.md](diagrams/README.md)

## Yêu cầu

- **Node.js** (chỉ để chạy static server qua `npx serve`)
- Backend Todo tại **port 3000** (hoặc chỉnh query `api` bên dưới)

## Chạy

```bash
npm run dev
```

Mở **http://localhost:5500**.

**Không** mở `index.html` trực tiếp bằng `file://` — trình duyệt sẽ chặn CORS.

## URL API mặc định

Script dùng `http://<hostname>:3000/api/todos` (cùng hostname với trang, port **3000**).

Đổi base URL:

```
http://localhost:5500/?api=http://127.0.0.1:3000/api/todos
```

## Tệp

| File | Vai trò |
|------|---------|
| `index.html` | Khung trang |
| `styles.css` | Giao diện |
| `app.js` | Gọi API, render danh sách |
| `package.json` | `npm run dev` → `serve` cổng 5500 |
