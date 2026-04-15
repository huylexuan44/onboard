import { Repository } from "typeorm";
import { AppDataSource } from "../config/data-source";
import { Todo } from "../entities/todo.entity";

export class TodoRepository {
  private get orm(): Repository<Todo> {
    return AppDataSource.getRepository(Todo);
  }

  findAllOrderedByNewest(): Promise<Todo[]> {
    return this.orm.find({ order: { createdAt: "DESC" } });
  }

  findById(id: string): Promise<Todo | null> {
    return this.orm.findOne({ where: { id } });
  }

  createAndSave(partial: Pick<Todo, "title" | "completed">): Promise<Todo> {
    const row = this.orm.create(partial);
    return this.orm.save(row);
  }

  save(todo: Todo): Promise<Todo> {
    return this.orm.save(todo);
  }

  async deleteById(id: string): Promise<boolean> {
    const result = await this.orm.delete({ id });
    return (result.affected ?? 0) > 0;
  }
}
