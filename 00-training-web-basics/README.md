# Training — HTML, CSS, JavaScript (cơ bản thực tế)

Dành cho người **mới**: lộ trình **ngắn**, mỗi bước một thư mục, code có **chú thích tiếng Việt** trong file.

**Quy ước tên thư mục:** `NN-công-nghệ-chủ-đề` — số **01→05** là thứ tự học; phần sau cho biết **HTML / CSS / JavaScript** và chủ đề (dễ sort và điều hướng).

Chưa cài máy / Git / chạy repo: làm trước [../onboarding/README.md](../onboarding/README.md).

**Sơ đồ kiến thức (Mermaid):** [diagrams/README.md](diagrams/README.md) — HTML, CSS, JavaScript tách file để ôn hoặc trình chiếu.

## Nhiệm vụ từng ngôn ngữ — What / Why / How

Ba lớp thường làm việc cùng nhau trên web: **HTML** (khung + ý nghĩa), **CSS** (giao diện), **JavaScript** (hành vi + dữ liệu trên trình duyệt). Dưới đây là vai trò thực tế, không chỉ định nghĩa sách giáo khoa.

### HTML

| | Nội dung |
|---|----------|
| **What** | Ngôn ngữ **đánh dấu**: mô tả *có những khối gì* trên trang (tiêu đề, đoạn văn, danh sách, form, ô nhập, nút…) và *khối nào quan trọng thế nào* (semantic: `header`, `main`, `nav`…). |
| **Why** | Trình duyệt và công cụ **hiểu cấu trúc** để hiển thị đúng; **SEO** và **accessibility** (đọc màn hình) dựa vào thẻ có nghĩa; **form** là cách chuẩn để người dùng nhập và gửi dữ liệu. |
| **How** | Học viết thẻ đúng chuẩn HTML5, luôn **gắn `label` với `input`**, có **`meta viewport`**, ưu tiên thẻ semantic thay vì `div` vô tội vạ. Thực hành: thư mục **[01-html-semantic](01-html-semantic/)**; sau đó mọi bài **02–04** đều dựa trên nền HTML bạn viết. |

### CSS

| | Nội dung |
|---|----------|
| **What** | Ngôn ngữ **trình bày**: quyết định *trông như thế nào* — màu, cỡ chữ, khoảng cách, viền, **bố cục** (xếp hàng/cột, căn lề), và **thay đổi theo kích thước màn hình** (responsive). |
| **Why** | Tách **hình thức** khỏi **cấu trúc** HTML → sửa giao diện không phá nội dung; dùng chung stylesheet cho nhiều trang; UX nhất quán; dùng được trên **điện thoại** nhờ media query. |
| **How** | Viết rule trong file `.css`, gắn bằng `<link>` hoặc selector; dùng **biến** (`--ten`) cho màu/spacing; **Flexbox** cho layout hàng/ngày; **CSS Grid** cho lưới 2 cột; **`@media`** cho màn nhỏ; có thể **tách nhiều file CSS** theo chức năng (xem **[05-css-youtube](05-css-youtube/)**). Thực hành: **[02-css-layout](02-css-layout/)** → **[05-css-youtube](05-css-youtube/)** (tùy chọn sau 04); stylesheet riêng ở **[04-javascript-notes](04-javascript-notes/)**. |

### JavaScript (trên trình duyệt)

| | Nội dung |
|---|----------|
| **What** | Ngôn ngữ **lập trình** chạy trong trình duyệt: đọc/ghi **DOM** (cây HTML), bắt **sự kiện** (click, submit, input), tính toán, và **gọi mạng** (`fetch`) tới server. |
| **Why** | HTML/CSS tĩnh chưa đủ: cần **phản hồi tức thì** (đếm, bật/tắt class, danh sách đổi không reload trang); **validate** trước khi gửi; **đồng bộ dữ liệu** với API (Todo thật). |
| **How** | Chọn phần tử (`querySelector`), đăng ký listener (`addEventListener`), chặn hành vi mặc định form (`preventDefault`), đổi nội dung/class; khi dùng `innerHTML` với dữ liệu người dùng thì **escape** chuỗi. Thực hành: **[03-javascript-dom](03-javascript-dom/)** → **[04-javascript-notes](04-javascript-notes/)** (tổng hợp); tiếp theo **[03-frontend-vanilla-js](../03-frontend-vanilla-js/)** (`fetch` + JSON). |

**Ghi nhớ nhanh:** HTML = *cái gì*, CSS = *trông ra sao*, JS = *làm gì khi user/server tương tác*.

## Cách học

1. Mở thư mục theo thứ tự **01 → 04**; bài **05-css-youtube** là tổng hợp layout + tách CSS, nên làm **sau 04** (hoặc sau **02** nếu đã rành JS).
2. Đọc file `.html` / `.css` / `.js` trong VS Code / Cursor (xem cả phần comment).
3. Mở file trong trình duyệt:
   - **Live Server**: chuột phải `index.html` → *Open with Live Server*.
   - Hoặc trong `00-training-web-basics` chạy `npm start` (static server cổng **8080**), rồi mở:
     - [http://localhost:8080/01-html-semantic/](http://localhost:8080/01-html-semantic/)
     - [http://localhost:8080/02-css-layout/](http://localhost:8080/02-css-layout/)
     - [http://localhost:8080/03-javascript-dom/](http://localhost:8080/03-javascript-dom/)
     - [http://localhost:8080/04-javascript-notes/](http://localhost:8080/04-javascript-notes/)
     - [http://localhost:8080/05-css-youtube/](http://localhost:8080/05-css-youtube/)

## Lộ trình

| Bước | Thư mục | Nội dung |
|------|---------|----------|
| 01 | [01-html-semantic/](01-html-semantic/) | Cấu trúc HTML có ngữ nghĩa, form, label, meta viewport |
| 02 | [02-css-layout/](02-css-layout/) | CSS: biến, reset nhẹ, Flexbox, responsive cơ bản |
| 03 | [03-javascript-dom/](03-javascript-dom/) | JS: chọn phần tử, sự kiện, thay đổi nội dung / class |
| 04 | [04-javascript-notes/](04-javascript-notes/) | Bài tổng hợp: form + danh sách (innerHTML + escape), giống ý tưởng Todo nhưng **chưa** gọi API |
| 05 | [05-css-youtube/](05-css-youtube/) | Trang xem video kiểu YouTube: logo **Học** + **YouTube**, masthead, sidebar, `Grid`, CSS tách `css/*.css` |

Sau khi làm quen **04** (và tùy chọn **05**), chuyển sang project thật: [../03-frontend-vanilla-js/README.md](../03-frontend-vanilla-js/README.md) (có `fetch` + backend).

## Kiến thức “thực tế” được chạm tới

- HTML5 semantic (`header`, `main`, `section`, `form`, `label` + `for`).
- CSS hiện đại: `box-sizing`, biến `--`, Flexbox, CSS Grid, `aspect-ratio`, `@media`, `position: sticky`; tổ chức **nhiều file stylesheet** (`05-css-youtube`).
- JS trình duyệt: `querySelector`, `addEventListener`, `preventDefault`, `classList`, `innerHTML` **an toàn** (escape chuỗi người dùng).
- Không dùng framework — đúng nền trước khi học Angular / React.

## Gợi ý cho mentor

Cho member **tự sửa nhỏ** sau mỗi bài (đổi màu, thêm 1 field, thêm nút) để củng cố.
