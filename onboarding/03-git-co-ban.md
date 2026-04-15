# 03 — Git cơ bản (làm việc nhóm)

Giả định repo đã có trên server (GitHub/GitLab/…). Thay `URL_REPO` bằng URL team cung cấp.

---

## Clone (lần đầu)

```powershell
cd C:\dev
git clone URL_REPO todoapp
cd todoapp
```

---

## Xem trạng thái

```powershell
git status
git branch
```

---

## Tạo nhánh làm việc (khuyến nghị)

Không sửa trực tiếp trên `main` / `master` nếu team có quy ước.

```powershell
git checkout main
git pull
git checkout -b ten-ban/feature-mo-ta-ngan
```

---

## Lưu thay đổi

```powershell
git status
git add .
git commit -m "Mo ta ngan: vi du sua loi hien thi todo"
```

**Commit message:** tiếng Việt hoặc tiếng Anh ngắn gọn, mô tả *điều đã làm*.

---

## Đẩy lên server

Lần đầu với nhánh mới:

```powershell
git push -u origin ten-ban/feature-mo-ta-ngan
```

Lần sau trên cùng nhánh:

```powershell
git push
```

---

## Pull Request (PR / Merge Request)

1. Mở trang repo trên web (GitHub/GitLab).
2. Tạo **Pull Request** từ nhánh của bạn → nhánh chính (`main` / `develop` theo quy ước team).
3. Gán reviewer, mô tả thay đổi.
4. Sau khi được duyệt, người merge sẽ gộp code — bạn cập nhật local:

```powershell
git checkout main
git pull
```

---

## Xung đột (conflict) — ý tưởng

Khi `git pull` báo conflict: mở file có đánh dấu `<<<<<<<`, sửa tay, rồi `git add` + `git commit`. Nếu chưa quen, **nhờ mentor** lần đầu.

---

## Không commit những gì?

- Thư mục `node_modules/` (thường đã có trong `.gitignore`).
- File chứa mật khẩu cá nhân, `.env` chứa secret (theo quy ước repo).

Hỏi team nếu không chắc file nào được đưa vào Git.
