# Sơ đồ kiến thức — HTML

Tài liệu tham chiếu cho bài [01-html-semantic](../01-html-semantic/) và mọi trang có markup.

---

## 1. Vai trò HTML trong trang web

```mermaid
flowchart LR
  subgraph t["Tầng hiển thị"]
    HTML["HTML<br/>cấu trúc + ý nghĩa"]
    CSS["CSS<br/>giao diện"]
    JS["JavaScript<br/>hành vi"]
  end
  HTML --> CSS
  HTML --> JS
```

HTML mô tả **có những khối gì**; CSS và JS bám vào cấu trúc đó.

---

## 2. Tài liệu HTML5 — khối semantic thường gặp

```mermaid
flowchart TB
  ROOT[html lang]
  ROOT --> HEAD[head: meta charset viewport title link...]
  ROOT --> BODY[body]

  BODY --> HDR[header]
  BODY --> NAV[nav]
  BODY --> MAIN[main — một trang một main]
  BODY --> FTR[footer]

  MAIN --> SEC1[section]
  MAIN --> ART[article]
  SEC1 --> H[heading h1–h6]
  SEC1 --> P[đoạn p list...]

  HDR --- NOTE["Tiêu đề logo điều hướng phụ"]
  NAV --- NOTE2["Khối link điều hướng chính"]
  MAIN --- NOTE3["Nội dung chính — ưu tiên cho SEO / a11y"]
```

---

## 3. Form: `label` gắn với `input`

```mermaid
flowchart LR
  subgraph cách1["Cách 1: for + id"]
    L1[label for=id-input]
    I1[input id=id-input]
    L1 -.->|liên kết| I1
  end

  subgraph cách2["Cách 2: bọc trực tiếp"]
    L2[label]
    L2 --> I2[input bên trong]
  end
```

**Vì sao quan trọng:** click vào nhãn vẫn focus ô nhập; trình đọc màn hình đọc đúng nhãn.

---

## 4. Luồng tải trang (đơn giản hóa)

```mermaid
sequenceDiagram
  participant B as Trình duyệt
  participant S as Server / file
  B->>S: GET index.html
  S-->>B: HTML
  B->>B: Parse → cây DOM
  B->>S: GET CSS / JS nếu có link
  S-->>B: stylesheet script
  B->>B: Áp CSS, chạy JS
```

---

## 5. Checklist nhanh (bài 01)

```mermaid
mindmap
  root((HTML cơ bản))
    DOCTYPE HTML5
    meta charset UTF-8
    meta viewport
    Một h1 chính
    Semantic thay div thừa
    form + label + input
    nav aria-label khi cần
```
