import fs from "node:fs";
import path from "node:path";
import initSqlJs, { type Database, type SqlJsStatic } from "sql.js";
import type { Todo } from "./types.js";

export class TodoRepository {
  private SQL?: SqlJsStatic;
  private db?: Database;

  constructor(private readonly databasePath: string) {}

  async init() {
    this.SQL = await initSqlJs();
    fs.mkdirSync(path.dirname(this.databasePath), { recursive: true });

    if (fs.existsSync(this.databasePath)) {
      const fileBuffer = fs.readFileSync(this.databasePath);
      this.db = new this.SQL.Database(fileBuffer);
    } else {
      this.db = new this.SQL.Database();
    }

    this.database.run(`
      CREATE TABLE IF NOT EXISTS todos (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      )
    `);
    this.persist();
  }

  health() {
    this.database.exec("SELECT 1");
    return { database: "ready" as const };
  }

  list(): Todo[] {
    const result = this.database.exec(
      "SELECT id, title, completed, created_at, updated_at FROM todos ORDER BY created_at ASC"
    );

    if (result.length === 0) {
      return [];
    }

    return result[0].values.map(([id, title, completed, createdAt, updatedAt]) => ({
      id: String(id),
      title: String(title),
      completed: Number(completed) === 1,
      createdAt: String(createdAt),
      updatedAt: String(updatedAt)
    }));
  }

  create(title: string): Todo {
    const now = new Date().toISOString();
    const todo: Todo = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      createdAt: now,
      updatedAt: now
    };

    this.database.run(
      "INSERT INTO todos (id, title, completed, created_at, updated_at) VALUES (?, ?, ?, ?, ?)",
      [todo.id, todo.title, 0, todo.createdAt, todo.updatedAt]
    );
    this.persist();
    return todo;
  }

  update(id: string, input: { title?: string; completed?: boolean }): Todo | undefined {
    const existing = this.get(id);
    if (!existing) {
      return undefined;
    }

    const next: Todo = {
      ...existing,
      title: input.title ?? existing.title,
      completed: input.completed ?? existing.completed,
      updatedAt: new Date().toISOString()
    };

    this.database.run("UPDATE todos SET title = ?, completed = ?, updated_at = ? WHERE id = ?", [
      next.title,
      next.completed ? 1 : 0,
      next.updatedAt,
      id
    ]);
    this.persist();
    return next;
  }

  delete(id: string): boolean {
    const existing = this.get(id);
    if (!existing) {
      return false;
    }

    this.database.run("DELETE FROM todos WHERE id = ?", [id]);
    this.persist();
    return true;
  }

  private get(id: string): Todo | undefined {
    const statement = this.database.prepare(
      "SELECT id, title, completed, created_at, updated_at FROM todos WHERE id = ?"
    );
    statement.bind([id]);
    const hasRow = statement.step();
    if (!hasRow) {
      statement.free();
      return undefined;
    }

    const row = statement.get();
    statement.free();
    return {
      id: String(row[0]),
      title: String(row[1]),
      completed: Number(row[2]) === 1,
      createdAt: String(row[3]),
      updatedAt: String(row[4])
    };
  }

  private persist() {
    const bytes = this.database.export();
    fs.writeFileSync(this.databasePath, Buffer.from(bytes));
  }

  private get database() {
    if (!this.db) {
      throw new Error("Todo repository has not been initialized");
    }

    return this.db;
  }
}
