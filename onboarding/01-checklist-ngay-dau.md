# 01 — Checklist 3 ngày đầu (Windows)

Mục tiêu: **máy cài đủ công cụ**, **clone được repo**, **chạy được một vòng** (DB + API + mở trang todo).

---

## Ngày 1 — Môi trường

- [ ] Đọc [02-windows-moi-truong.md](02-windows-moi-truong.md), cài: **Git**, **Node.js LTS**, **VS Code** (hoặc Cursor).
- [ ] Mở **PowerShell** hoặc **cmd**, chạy:
  ```powershell
  git --version
  node -v
  npm -v
  ```
  Cả ba lệnh đều in ra số phiên bản (không báo “not recognized”).
- [ ] (Nếu team dùng backend có DB hoặc Spring) Cài **PostgreSQL** (Windows) và **JDK 17** theo mục 02.
- [ ] Clone repo về thư mục quen thuộc, ví dụ `C:\dev\todoapp` (đường dẫn do team cung cấp).

---

## Ngày 2 — Git & chạy thử

- [ ] Đọc [03-git-co-ban.md](03-git-co-ban.md): `clone`, tạo branch tên mình, `commit` thử (có thể chỉ sửa README hoặc comment).
- [ ] Đọc [04-chay-du-an.md](04-chay-du-an.md), làm **một** lần đủ bước:
  - [ ] Đảm bảo **PostgreSQL** đã chạy và có database **`todoapp`** (nếu dùng `02-backend-express-typeorm` hoặc `05-backend-spring`)
  - [ ] Chạy một backend port **3000**
  - [ ] Chạy `03-frontend-vanilla-js` hoặc `04-frontend-angular`, mở trình duyệt thấy danh sách todo (hoặc lỗi rõ ràng → sang ngày 3 + file 05)

---

## Ngày 3 — Nền tảng web (nếu còn yếu HTML/CSS/JS)

- [ ] Làm lộ trình [../00-training-web-basics/README.md](../00-training-web-basics/README.md) **01 → 04** (tùy chọn **05-css-youtube** sau 04; khoảng nửa ngày đến một ngày).
- [ ] Mở lại `03-frontend-vanilla-js/app.js`, đối chiếu với bài 04 (form + list + `fetch`).
- [ ] Ghi lại **2 lỗi** từng gặp và cách xử lý (để nhớ) — có thể bổ sung vào [05-loi-thuong-gap.md](05-loi-thuong-gap.md) qua PR.

---

**Xong 3 ngày:** bạn đủ điều kiện nhận task nhỏ (sửa text UI, thêm field, sửa message lỗi) với mentor review.
