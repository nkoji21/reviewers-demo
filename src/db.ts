import Database from "better-sqlite3";

const db = new Database(":memory:");

db.exec(`
  CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    api_key TEXT NOT NULL UNIQUE
  );

  CREATE TABLE todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  INSERT INTO users (name, api_key) VALUES ('Alice', 'key-alice-001');
  INSERT INTO users (name, api_key) VALUES ('Bob', 'key-bob-002');

  INSERT INTO todos (user_id, title, done) VALUES (1, 'Buy milk', 0);
  INSERT INTO todos (user_id, title, done) VALUES (1, 'Write blog post', 1);
  INSERT INTO todos (user_id, title, done) VALUES (2, 'Fix bug #42', 0);
`);

export { db };
