# Sơ đồ kiến thức — CSS

Tham chiếu bài [02-css-layout](../02-css-layout/), [04-javascript-notes](../04-javascript-notes/) và [05-css-youtube](../05-css-youtube/).

---

## 1. HTML + CSS → giao diện

```mermaid
flowchart TB
  HTML[Cây HTML / DOM]
  CSS[Rules CSS selectors]
  HTML --> T["Cây render"]
  CSS --> T
  T --> M[Hình ảnh trên màn hình]
```

---

## 2. Box model (mỗi phần tử là một hộp)

```mermaid
flowchart TB
  subgraph box["Từ ngoài vào trong"]
    M[margin — ngoài cùng]
    B[border]
    P[padding]
    C[content width / height]
  end
  M --> B --> P --> C
```

Gợi ý: `box-sizing: border-box` để `width` gồm cả padding + border (dễ layout hơn).

---

## 3. Biến CSS — một chỗ đổi, cả trang theo

```mermaid
flowchart LR
  ROOT[":root --mau --khoang-cach"]
  ROOT --> R1["rule dùng var(--mau)"]
  ROOT --> R2["rule dùng var(--khoang-cach)"]
```

---

## 4. Flexbox — một hàng hoặc một cột

```mermaid
flowchart TB
  CONT[container display flex]
  CONT --> DIR{flex-direction}
  DIR -->|row| H[các item theo hàng]
  DIR -->|column| V[các item theo cột]
  CONT --> WRAP[flex-wrap wrap → xuống dòng]
  CONT --> ALIGN[align-items justify-content gap]
```

---

## 5. CSS Grid — lưới hai chiều (ví dụ video + cột phải)

```mermaid
flowchart LR
  G[display grid]
  G --> COL["grid-template-columns<br/>vd: 1fr 402px"]
  G --> GAP[gap]
  COL --> A[Cột chính]
  COL --> B[Cột phụ]
```

---

## 6. Responsive — `@media`

```mermaid
flowchart TB
  M1[Màn rộng: nhiều cột sidebar mở]
  M2[Màn hẹp: một cột sidebar ẩn / drawer]
  Q[Truy vấn max-width min-width]
  Q --> M1
  Q --> M2
```

---

## 7. Tổ chức nhiều file CSS (bài 05)

```mermaid
flowchart LR
  V[variables.css]
  B[base.css]
  L[layout.css]
  T[topbar.css]
  W[watch.css]
  R[related.css]
  RESP[responsive.css]
  V --> B --> L --> T --> W --> R --> RESP
  RESP --- IDX[index.html link theo thứ tự]
```

Thứ tự link quyết định **độ ưu tiên** khi độ đặc hiệu bằng nhau — file sau có thể ghi đè file trước.

---

## 8. Một số khái niệm khác trong lộ trình

```mermaid
mindmap
  root((CSS training))
    aspect-ratio video 16x9
    position sticky topbar
    position fixed sidebar mobile
    pseudo-elements optional
    focus-visible a11y
```
