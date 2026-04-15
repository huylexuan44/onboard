# 02 — Môi trường Windows

Hướng dẫn cài đặt tối thiểu để làm việc với monorepo **todoapp**. Ưu tiên bản **64-bit**, Windows 10/11.

---

## 1. Git

1. Tải: [https://git-scm.com/download/win](https://git-scm.com/download/win)
2. Cài với tùy chọn mặc định (Git Bash tùy chọn, có thể bật).
3. Mở **PowerShell** mới:
   ```powershell
   git --version
   ```

**Cấu hình tên / email (một lần):**

```powershell
git config --global user.name "Ten Ban"
git config --global user.email "email@congty.com"
```

---

## 2. Node.js (LTS)

1. Tải **LTS**: [https://nodejs.org/](https://nodejs.org/)
2. Cài xong, mở **PowerShell** mới:
   ```powershell
   node -v
   npm -v
   ```
3. Dùng cho: `04-frontend-angular/`, `01-backend-express-basic/`, `02-backend-express-typeorm/`, `03-frontend-vanilla-js/`, `00-training-web-basics/`.

---

## 3. Visual Studio Code hoặc Cursor

1. Cài [VS Code](https://code.visualstudio.com/) hoặc Cursor (theo chính sách công ty).
2. Extension gợi ý:
   - **Extension Pack for Java** (nếu sửa `05-backend-spring`)
   - **Live Server** hoặc dùng `npm start` trong từng project để mở HTML

---

## 4. PostgreSQL (Windows — `02-backend-express-typeorm`, `05-backend-spring`)

Team **không dùng Docker**; cài Postgres trực tiếp trên máy.

1. Tải installer: [PostgreSQL for Windows](https://www.postgresql.org/download/windows/) (EDB installer hoặc bản community).
2. Cài đặt, ghi nhớ:
   - **Port** mặc định **5432**
   - **Mật khẩu** superuser (thường user `postgres`)
3. Sau khi cài, mở **SQL Shell (psql)** hoặc **pgAdmin**:
   - Tạo database: `CREATE DATABASE todoapp;` (nếu chưa có).
4. Kiểm tra dịch vụ: **Win + R** → `services.msc` → tìm **postgresql** → trạng thái **Đang chạy**.

Cấu hình app phải khớp: xem `.env` trong `02-backend-express-typeorm` và `application.yml` trong `05-backend-spring` (`PGUSER`, `PGPASSWORD`, `PGDATABASE` hoặc chỉnh trực tiếp file).

**Chỉ chạy `01-backend-express-basic` hoặc `00-training-web-basics`:** không cần cài PostgreSQL.

---

## 5. JDK 17 (khi làm `05-backend-spring`)

1. Tải **Eclipse Temurin 17** (MSI): [https://adoptium.net/](https://adoptium.net/) → Windows x64.
2. Trong installer: bật **Set JAVA_HOME** / thêm PATH nếu có.
3. Mở **PowerShell** mới:
   ```powershell
   java -version
   ```
   Cần thấy **17.x**.

**Nếu `java` không chạy:**  
**Cài đặt Windows** → **Hệ thống** → **Giới thiệu** → **Cài đặt hệ thống nâng cao** → **Biến môi trường** → thêm biến hệ thống `JAVA_HOME` = thư mục JDK (ví dụ `C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot\`), rồi trong `Path` thêm `%JAVA_HOME%\bin`.

Chi tiết chạy Maven/Spring: [../05-backend-spring/README.md](../05-backend-spring/README.md).

---

## 6. Đường dẫn & terminal

- Tránh đặt project trong thư mục có dấu / khoảng lạ nếu tool báo lỗi; `C:\dev\todoapp` là ổn.
- Luôn `cd` đúng thư mục trước khi `npm install` / `npm run dev` (xem [04-chay-du-an.md](04-chay-du-an.md)).

---

## Tóm tắt: lệnh kiểm tra nhanh

```powershell
git --version
node -v
npm -v
java -version
```

Chỉ cần những công cụ **liên quan việc bạn làm** (ví dụ không cài PostgreSQL nếu chỉ chạy `01-backend-express-basic` và `00-training-web-basics`).
