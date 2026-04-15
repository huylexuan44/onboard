import type { Request, Response } from "express";
import { TodoService } from "../services/todo.service";

export class TodoController {
  constructor(private readonly service = new TodoService()) {}

  list = async (_req: Request, res: Response): Promise<void> => {
    const items = await this.service.list();
    res.json(items);
  };

  create = async (req: Request, res: Response): Promise<void> => {
    const todo = await this.service.create(req.body);
    res.status(201).json(todo);
  };

  update = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const todo = await this.service.update(id, req.body);
    res.json(todo);
  };

  remove = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    await this.service.remove(id);
    res.status(204).send();
  };
}
