# 00 — Bản đồ tài liệu & file code

## Tài liệu trong repo (đi đâu khi cần gì)

| Nhu cầu | Xem file |
|---------|----------|
| Bắt đầu máy mới, Windows | [02-windows-moi-truong.md](02-windows-moi-truong.md) |
| Làm việc nhóm với Git | [03-git-co-ban.md](03-git-co-ban.md) |
| Chạy được app end-to-end | [04-chay-du-an.md](04-chay-du-an.md) |
| Báo lỗi / không chạy được | [05-loi-thuong-gap.md](05-loi-thuong-gap.md) |
| Học HTML/CSS/JS từ đầu | [../00-training-web-basics/README.md](../00-training-web-basics/README.md) |
| Chi tiết từng project | [../README.md](../README.md) (mục lục) + README trong từng thư mục |
| Gọi API bằng Postman | [../05-backend-spring/postman/todoapp-api.postman_collection.json](../05-backend-spring/postman/todoapp-api.postman_collection.json) |


### Frontend Angular (`04-frontend-angular/`)

| Việc | File / thư mục |
|------|----------------|
| UI danh sách todo, form | `src/app/app.component.html`, `app.component.ts`, `app.component.css` |
| Gọi API | `src/app/todo.service.ts` |
| Cấu hình HTTP | `src/app/app.config.ts` |

### Frontend JS thuần (`03-frontend-vanilla-js/`)

| Việc | File |
|------|------|
| Toàn bộ logic + gọi API | `app.js` |
| Khung trang | `index.html`, `styles.css` |

### Backend Express + TypeORM (`02-backend-express-typeorm/`)

| Việc | File / thư mục |
|------|----------------|
| Route HTTP | `src/routes/todo.routes.ts` |
| Xử lý request | `src/controllers/todo.controller.ts` |
| Nghiệp vụ | `src/services/todo.service.ts` |
| Database | `src/repositories/todo.repository.ts`, `src/entities/todo.entity.ts` |
| Khởi động server | `src/index.ts`, `src/app.ts` |

### Backend Spring (`05-backend-spring/`)

| Việc | File / thư mục |
|------|----------------|
| REST API | `.../controller/TodoController.java` |
| MVC trang web | `.../controller/TodoMvcController.java`, `resources/templates/mvc/todos.html` |
| Nghiệp vụ | `.../service/TodoService.java` |
| JPA entity | `.../entity/Todo.java` |
| Cấu hình DB, port | `src/main/resources/application.yml` |

### Backend Express in-memory (`01-backend-express-basic/`)

| Việc | File |
|------|------|
| Toàn bộ API (một file) | `src/index.ts` |
