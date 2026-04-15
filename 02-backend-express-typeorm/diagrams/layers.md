# Sơ đồ — Kiến trúc 02-backend-express-typeorm

Cần **PostgreSQL** (database `todoapp`). Cấu hình `.env`.

---

## 1. Luồng HTTP xuống database

```mermaid
flowchart TB
  C[HTTP Client]
  R[routes]
  CTRL[controllers]
  SVC[services]
  REPO[repositories]
  ENT[entities TypeORM]
  PG[(PostgreSQL)]
  C --> R --> CTRL --> SVC --> REPO --> ENT --> PG
```

---

## 2. Thư mục `src/` (ý tưởng)

```mermaid
flowchart LR
  APP[app.ts index.ts]
  CFG[config DataSource]
  subgraph layers
    CT[controllers]
    SV[services]
    RP[repositories]
    EN[entities]
  end
  APP --> CT
  CT --> SV
  SV --> RP
  RP --> EN
  CFG --> EN
```

---

## 3. Cùng contract với backend khác

```mermaid
flowchart TB
  subgraph clients [Frontends]
    ANG[Angular]
    VAN[vanilla]
    PM[Postman]
  end
  API["/api/todos JSON"]
  V2[02-backend-express-typeorm]
  clients --> API
  API --> V2
```

REST giống [../../01-backend-express-basic/README.md](../../01-backend-express-basic/README.md) — đổi implementation, giữ path và method.

---

## 4. TypeORM sync (dev)

```mermaid
flowchart LR
  ENV[".env TYPEORM_SYNC"]
  DS[DataSource]
  PG[(Postgres schema)]
  ENV --> DS
  DS -->|sync entity| PG
```

Chỉ bật sync trong môi trường dev có kiểm soát — production thường dùng migration.
