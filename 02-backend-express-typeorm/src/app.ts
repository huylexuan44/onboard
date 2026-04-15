import cors from "cors";
import express from "express";
import { errorMiddleware } from "./middlewares/error.middleware";
import { createTodoRouter } from "./routes/todo.routes";


export function createApp() {
  const app = express();


  app.use(express.json());

  app.use("/api/todos", createTodoRouter());

  app.use(errorMiddleware);

  return app;
}
