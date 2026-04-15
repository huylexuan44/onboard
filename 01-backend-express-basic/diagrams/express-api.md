# Sơ đồ — Express API (in-memory)

**Không** cần PostgreSQL. Tắt server → mất dữ liệu.

---

## 1. Request → response

```mermaid
flowchart LR
  C[Client :4200 / :5500 / Postman]
  E[Express :3000]
  M[Memory array]
  C -->|HTTP JSON| E
  E <--> M
```

---

## 2. REST `/api/todos`

```mermaid
flowchart TB
  GET["GET /api/todos → list"]
  POST["POST /api/todos body title"]
  PATCH["PATCH /api/todos/:id"]
  DEL["DELETE /api/todos/:id"]
  GET --> MEM[(RAM)]
  POST --> MEM
  PATCH --> MEM
  DEL --> MEM
```

---

## 3. Cấu trúc code

```mermaid
flowchart TB
  IDX[src/index.ts]
  IDX --> R[Routes + handler]
  R --> MEM[Biến mảng trong process]
```

Một file tập trung — phù hợp học và prototype.

---

## 4. Kết hợp frontend

```mermaid
flowchart LR
  F1[frontend Angular]
  F2[03-frontend-vanilla-js]
  B[backend :3000]
  F1 --> B
  F2 --> B
```
