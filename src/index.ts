import { Hono } from "hono";
import { db } from "./db.js";
import { authMiddleware } from "./auth.js";

const app = new Hono();

app.use("/todos/*", authMiddleware);

app.get("/todos", (c) => {
  const user = c.get("user");
  const todos = db
    .prepare("SELECT id, title, done FROM todos WHERE user_id = ?")
    .all(user.id);
  return c.json(todos);
});

app.post("/todos", async (c) => {
  const user = c.get("user");
  const { title } = await c.req.json();

  if (!title || typeof title !== "string") {
    return c.json({ error: "title is required" }, 400);
  }

  const result = db
    .prepare("INSERT INTO todos (user_id, title) VALUES (?, ?)")
    .run(user.id, title);

  return c.json({ id: result.lastInsertRowid, title, done: 0 }, 201);
});

app.delete("/todos/:id", (c) => {
  const user = c.get("user");
  const todoId = c.req.param("id");

  const todo = db
    .prepare("SELECT * FROM todos WHERE id = ? AND user_id = ?")
    .get(todoId, user.id);

  if (!todo) {
    return c.json({ error: "Todo not found" }, 404);
  }

  db.prepare("DELETE FROM todos WHERE id = ? AND user_id = ?").run(
    todoId,
    user.id
  );

  return c.json({ deleted: true });
});

export default {
  port: 3000,
  fetch: app.fetch,
};
