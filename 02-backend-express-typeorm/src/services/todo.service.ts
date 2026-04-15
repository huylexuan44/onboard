import { HttpError } from "../common/http-error";
import { Todo } from "../entities/todo.entity";
import { TodoRepository } from "../repositories/todo.repository";

export type TodoResponse = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
};

function toResponse(row: Todo): TodoResponse {
  return {
    id: row.id,
    title: row.title,
    completed: row.completed,
    createdAt: row.createdAt.toISOString(),
  };
}

export class TodoService {
  constructor(private readonly todos = new TodoRepository()) {}

  async list(): Promise<TodoResponse[]> {
    const rows = await this.todos.findAllOrderedByNewest();
    return rows.map(toResponse);
  }

  async create(body: unknown): Promise<TodoResponse> {
    const title =
      typeof (body as { title?: unknown })?.title === "string"
        ? (body as { title: string }).title.trim()
        : "";
    if (!title) {
      throw new HttpError(400, "title is required");
    }
    const completed = Boolean((body as { completed?: unknown })?.completed);
    const row = await this.todos.createAndSave({ title, completed });
    return toResponse(row);
  }

  async update(id: string, body: unknown): Promise<TodoResponse> {
    const row = await this.todos.findById(id);
    if (!row) {
      throw new HttpError(404, "not found");
    }
    const { title, completed } = (body ?? {}) as {
      title?: unknown;
      completed?: unknown;
    };
    if (typeof title === "string") {
      const next = title.trim();
      row.title = next.length > 0 ? next : row.title;
    }
    if (typeof completed === "boolean") {
      row.completed = completed;
    }
    const saved = await this.todos.save(row);
    return toResponse(saved);
  }

  async remove(id: string): Promise<void> {
    const ok = await this.todos.deleteById(id);
    if (!ok) {
      throw new HttpError(404, "not found");
    }
  }
}
