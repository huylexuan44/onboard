# 04 — Chạy dự án Todo App (Windows)

**Quan trọng:** Cùng lúc chỉ **một** backend được chiếm port **3000**. Đóng terminal / dừng process cũ trước khi chạy backend khác.

Giả định repo nằm tại `C:\dev\todoapp` — thay bằng đường dẫn thật của bạn.

---

## Bước A — PostgreSQL (nếu dùng `02-backend-express-typeorm` hoặc `05-backend-spring`)

Team dùng **PostgreSQL cài trên Windows** (không dùng Docker). Xem [02-windows-moi-truong.md](02-windows-moi-truong.md) mục 4.

Trước khi chạy API:

1. Mở **Services** (`services.msc`), đảm bảo dịch vụ PostgreSQL **Đang chạy**.
2. Đã tạo database **`todoapp`**, user/password khớp `.env` (`02-backend-express-typeorm`) hoặc `application.yml` / biến môi trường (`05-backend-spring`).

**Không cần bước này** nếu chỉ chạy `01-backend-express-basic` (in-memory) hoặc chỉ học `00-training-web-basics`.

---

## Bước B — Chọn một backend (port 3000)

### Cách 1: `02-backend-express-typeorm` (Express + Postgres)

```powershell
cd C:\dev\todoapp\02-backend-express-typeorm
npm install
npm run dev
```

Để terminal **mở**, để server chạy.

### Cách 2: `05-backend-spring`

```powershell
cd C:\dev\todoapp\05-backend-spring
.\mvnw.cmd spring-boot:run
```

(Lần đầu có thể tải Maven — cần mạng.)

### Cách 3: `01-backend-express-basic` (in-memory, không Postgres)

```powershell
cd C:\dev\todoapp\01-backend-express-basic
npm install
npm run dev
```

---

## Bước C — Frontend (terminal mới)

Mở **cửa sổ PowerShell thứ hai**:

### Angular

```powershell
cd C:\dev\todoapp\04-frontend-angular
npm install
npm start
```

Trình duyệt: **http://localhost:4200**

### JS thuần

```powershell
cd C:\dev\todoapp\03-frontend-vanilla-js
npm run dev
```

Trình duyệt: **http://localhost:5500**

---

## Kiểm tra nhanh API (không cần frontend)

Trình duyệt mở: **http://localhost:3000/api/todos** — kỳ vọng JSON (mảng `[]` hoặc danh sách todo).

Với Spring, có thể mở giao diện server: **http://localhost:3000/mvc/todos**

---

## Dừng dịch vụ

- Terminal đang chạy `npm run dev` / `mvnw`: **Ctrl+C**
- PostgreSQL: để chạy nền (không tắt) để lần sau mở API không phải bật lại; nếu cần tắt: **Services** → dừng dịch vụ PostgreSQL.

Chi tiết từng thư mục: [../README.md](../README.md).
