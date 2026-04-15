# Sơ đồ kiến thức — JavaScript (trình duyệt)

Tham chiếu [03-javascript-dom](../03-javascript-dom/) và [04-javascript-notes](../04-javascript-notes/). Bước tiếp: [03-frontend-vanilla-js](../../03-frontend-vanilla-js/) với `fetch`.

---

## 1. Ba lớp cùng làm một trang

```mermaid
flowchart TB
  U[Người dùng]
  U --> E[Sự kiện: click submit input...]
  E --> JS[JavaScript]
  JS --> DOM[Đọc / ghi DOM]
  DOM --> H[HTML hiển thị đổi]
  JS --> CSS[classList style...]
  CSS --> V[Giao diện đổi]
```

---

## 2. DOM là gì (hình dung)

```mermaid
flowchart TB
  DOC[document]
  DOC --> HTML[html]
  HTML --> BODY[body]
  BODY --> MAIN[main#id]
  MAIN --> UL[ul]
  UL --> LI1[li]
  UL --> LI2[li]
```

`querySelector` / `querySelectorAll` chọn **nút** trên cây này.

---

## 3. Luồng sự kiện cơ bản

```mermaid
sequenceDiagram
  participant U as User
  participant El as Phần tử DOM
  participant L as Listener JS
  U->>El: click / submit / input
  El->>L: addEventListener gọi hàm
  L->>L: xử lý logic
  L->>El: đổi text class thuộc tính...
```

---

## 4. Form: chặn gửi trang mặc định

```mermaid
flowchart LR
  SUB[submit form]
  SUB --> PD[preventDefault]
  PD --> OK[Xử lý bằng JS<br/>vd: thêm note vào list]
  SUB -.->|không chặn| NAV[Trình duyệt reload / chuyển trang]
```

Bài **04** dùng pattern này để cập nhật UI không reload.

---

## 5. `innerHTML` và dữ liệu người dùng

```mermaid
flowchart TB
  IN[Chuỗi user nhập]
  IN --> Q{Có escape / dùng textContent?}
  Q -->|không| RISK[Rủi ro XSS chèn script]
  Q -->|có| SAFE[Chèn an toàn vào DOM]
```

Trong training: **escape** HTML trước khi gán vào `innerHTML`, hoặc ưu tiên `textContent` khi chỉ cần chữ thuần.

---

## 6. Các API thường gặp trong lộ trình

```mermaid
mindmap
  root((JS browser training))
    document.querySelector
    document.querySelectorAll
    addEventListener
    preventDefault
    classList add remove toggle
    innerHTML cẩn thận
    escape chuỗi
    Tiếp theo fetch JSON API
```

---

## 7. Từ bài 04 → 03-frontend-vanilla-js

```mermaid
flowchart LR
  A[04-javascript-notes<br/>DOM cục bộ]
  B[03-frontend-vanilla-js<br/>fetch REST]
  C[Backend /api/todos]
  A --> B
  B -->|HTTP JSON| C
```

`fetch` không nằm trong `00-training-web-basics` nhưng là bước tự nhiên sau khi nắm DOM + sự kiện. Repo: [03-frontend-vanilla-js](../../03-frontend-vanilla-js/README.md).
