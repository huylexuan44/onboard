# 05 — Lỗi thường gặp (Windows)

Tra cứu nhanh khi **không chạy được** hoặc trang trắng / lỗi mạng.

---

## 1. `port 3000 already in use` / EADDRINUSE

**Nguyên nhân:** Đã có một backend (hoặc app khác) dùng port 3000.

**Cách xử lý:**

- Dừng terminal đang chạy backend cũ (**Ctrl+C**).
- Hoặc đổi port backend (biến môi trường `PORT` với Express; `server.port` trong Spring `application.yml`) — **nhớ đổi URL** trong `04-frontend-angular` / `03-frontend-vanilla-js` cho khớp.

---

## 2. Trình duyệt: `Failed to fetch` / todo không tải được

**Nguyên nhân thường gặp:**

- Backend **chưa chạy** hoặc chạy **sai port**.
- **Postgres** chưa lên (với `02-backend-express-typeorm` / `05-backend-spring`): API không start hoặc báo lỗi kết nối DB.

**Cách xử lý:**

1. Mở **http://localhost:3000/api/todos** — nếu không mở được thì sửa backend trước.
2. Xem log trong terminal chạy API (dòng `ERROR`, `Connection refused`).
3. Với vanilla: thử query `?api=http://127.0.0.1:3000/api/todos` nếu nghi ngờ hostname.

---

## 3. PostgreSQL: `Connection refused` / không kết nối DB

**Nguyên nhân:** Dịch vụ PostgreSQL trên Windows **chưa chạy**, chưa tạo database **`todoapp`**, sai **mật khẩu** / port trong `.env` hoặc `application.yml`.

**Cách xử lý:**

1. **Win + R** → `services.msc` → tìm **postgresql** → **Khởi động** (Start) nếu đang dừng.
2. Mở **pgAdmin** hoặc `psql`, kiểm tra database `todoapp` tồn tại.
3. So khớp `PGUSER`, `PGPASSWORD`, `PGHOST`, `PGPORT`, `PGDATABASE` trong `02-backend-express-typeorm/.env` (hoặc biến môi trường) với tài khoản thật trên máy.
4. Kiểm tra không có app khác chiếm port **5432** (hiếm).

---

## 4. Java / Spring: `JAVA_HOME` / không nhận JDK 17

**Nguyên nhân:** Chưa cài JDK 17 hoặc PATH chưa có `java`.

**Cách xử lý:** Làm lại [02-windows-moi-truong.md](02-windows-moi-truong.md) mục JDK 17. Trong VS Code: cài **Extension Pack for Java**, Settings **`java.jdt.ls.java.home`** trỏ thư mục JDK.

---

## 5. CORS (lỗi trong **Console** trình duyệt, có chữ CORS)

**Nguyên nhân:** Mở trang từ origin không được phép (ví dụ file `file://`).

**Cách xử lý:**

- Luôn mở `03-frontend-vanilla-js` qua **`npm run dev`** (http://localhost:5500), không kéo file HTML trực tiếp vào Chrome.
- Angular: dùng `npm start` (http://localhost:4200).

Repo đã cấu hình CORS cho `localhost` / `127.0.0.1` nhiều cổng; nếu vẫn lỗi, gửi mentor **screenshot Console** đầy đủ.

---

## 6. `npm` / `node` không nhận lệnh

**Nguyên nhân:** Node chưa cài hoặc chưa mở **terminal mới** sau khi cài.

**Cách xử lý:** Cài lại Node LTS, đóng hết PowerShell/cmd, mở cửa sổ mới, chạy `node -v`.

---

## 7. PostgreSQL: quên mật khẩu / không đăng nhập được

**Cách xử lý:** Xem tài liệu EDB hoặc nhờ IT/mentor reset; cập nhật lại `.env` / `application.yml` cho khớp. Team không dùng Docker — không cần Docker Desktop để chạy DB.

---

## Khi vẫn kẹt

Gửi mentor **3 thứ:** (1) lệnh bạn đã chạy, (2) **toàn bộ** log terminal có chữ ERROR, (3) ảnh màn hình Network/Console trình duyệt nếu là lỗi frontend.
