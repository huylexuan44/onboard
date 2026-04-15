import { Router } from "express";
import { TodoController } from "../controllers/todo.controller";
import { asyncHandler } from "../middlewares/async-handler";

export function createTodoRouter(): Router {
  const router = Router();
  const controller = new TodoController();

  router.get("/", asyncHandler(controller.list));
  router.post("/", asyncHandler(controller.create));
  router.patch("/:id", asyncHandler(controller.update));
  router.delete("/:id", asyncHandler(controller.remove));

  return router;
}
