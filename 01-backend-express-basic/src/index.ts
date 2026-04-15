import cors from "cors";
import express from "express";

export type Todo = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
};

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// crud 

// create read  update delete 

app.use(express.json());

let todos: Todo[] = [];
let nextId = 1;

app.get("/api/todos", (_req, res) => {
  res.json(todos);
});

app.post("/api/todos", (req, res) => {
  const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";

  console.log(req.body, 'request body');
  
  if (!title) {
    res.status(400).json({ error: "title is required 11" });
    return;
  }
  const todo: Todo = {
    id: String(nextId++),
    title,
    completed: Boolean(req.body?.completed),
    createdAt: new Date().toISOString(),
  };
  todos = [todo, ...todos]; //
  res.status(201).json(todo);
});

app.patch("/api/todos/:id", (req, res) => {
  const { id } = req.params;
  const idx = todos.findIndex((t) => t.id === id);
  if (idx === -1) {
    res.status(404).json({ error: "not found" });
    return;
  }
  const { title, completed } = req.body ?? {};
  const current = todos[idx];
  const updated: Todo = {
    ...current,
    ...(typeof title === "string" ? { title: title.trim() || current.title } : {}),
    ...(typeof completed === "boolean" ? { completed } : {}),
  };
  todos = [...todos.slice(0, idx), updated, ...todos.slice(idx + 1)];
  res.json(updated);
});

app.delete("/api/todos/:id", (req, res) => {
  const { id } = req.params;
  const before = todos.length;
  todos = todos.filter((t) => t.id !== id);
  if (todos.length === before) {
    res.status(404).json({ error: "not found" });
    return;
  }
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`API http://localhost:${PORT}`);
});
