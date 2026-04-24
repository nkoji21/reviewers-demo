import { db } from "./db.js";
import type { Context, Next } from "hono";

interface User {
  id: number;
  name: string;
  api_key: string;
}

export async function authMiddleware(c: Context, next: Next) {
  const apiKey = c.req.header("X-API-Key");
  if (!apiKey) {
    return c.json({ error: "API key required" }, 401);
  }

  const user = db
    .prepare("SELECT * FROM users WHERE api_key = ?")
    .get(apiKey) as User | undefined;

  if (!user) {
    return c.json({ error: "Invalid API key" }, 401);
  }

  c.set("user", user);
  await next();
}
