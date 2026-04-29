import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import { buildApp } from "../src/app.js";
import { TodoRepository } from "../src/todoRepository.js";

let app: FastifyInstance;

async function makeApp() {
  const repository = new TodoRepository(path.join(os.tmpdir(), `todos-${crypto.randomUUID()}.sqlite`));
  await repository.init();
  return buildApp(repository);
}

beforeEach(async () => {
  app = await makeApp();
});

afterEach(async () => {
  await app.close();
});

describe("todo API", () => {
  it("reports health", async () => {
    const response = await app.inject({ method: "GET", url: "/health" });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({ status: "ok", database: "ready" });
  });

  it("lists an empty todo collection", async () => {
    const response = await app.inject({ method: "GET", url: "/api/todos" });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual([]);
  });

  it("creates and lists a todo", async () => {
    const created = await app.inject({
      method: "POST",
      url: "/api/todos",
      payload: { title: "Write BMAD stories" }
    });

    expect(created.statusCode).toBe(201);
    expect(created.json()).toMatchObject({ title: "Write BMAD stories", completed: false });

    const listed = await app.inject({ method: "GET", url: "/api/todos" });
    expect(listed.json()).toHaveLength(1);
  });

  it("rejects empty todo titles", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/api/todos",
      payload: { title: "   " }
    });

    expect(response.statusCode).toBe(400);
    expect(response.json()).toMatchObject({ error: { code: "VALIDATION_ERROR" } });
  });

  it("updates completion state", async () => {
    const created = await app.inject({
      method: "POST",
      url: "/api/todos",
      payload: { title: "Test completion" }
    });

    const response = await app.inject({
      method: "PATCH",
      url: `/api/todos/${created.json().id}`,
      payload: { completed: true }
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({ completed: true });
  });

  it("deletes a todo", async () => {
    const created = await app.inject({
      method: "POST",
      url: "/api/todos",
      payload: { title: "Delete me" }
    });

    const deleted = await app.inject({ method: "DELETE", url: `/api/todos/${created.json().id}` });
    expect(deleted.statusCode).toBe(204);

    const listed = await app.inject({ method: "GET", url: "/api/todos" });
    expect(listed.json()).toEqual([]);
  });

  it("deletes a todo when clients send an empty JSON content type", async () => {
    const created = await app.inject({
      method: "POST",
      url: "/api/todos",
      payload: { title: "Delete me with header" }
    });

    const deleted = await app.inject({
      method: "DELETE",
      url: `/api/todos/${created.json().id}`,
      headers: { "content-type": "application/json" }
    });

    expect(deleted.statusCode).toBe(204);
  });

  it("returns 404 for missing todo", async () => {
    const response = await app.inject({
      method: "PATCH",
      url: "/api/todos/00000000-0000-4000-8000-000000000000",
      payload: { completed: true }
    });

    expect(response.statusCode).toBe(404);
  });
});
