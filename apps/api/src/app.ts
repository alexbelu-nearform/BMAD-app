import cors from "@fastify/cors";
import Fastify from "fastify";
import { z } from "zod";
import type { TodoRepository } from "./todoRepository.js";

const createTodoSchema = z.object({
  title: z.string().trim().min(1, "Todo title is required").max(160, "Todo title is too long")
});

const updateTodoSchema = z
  .object({
    title: z.string().trim().min(1, "Todo title is required").max(160, "Todo title is too long").optional(),
    completed: z.boolean().optional()
  })
  .refine((value) => value.title !== undefined || value.completed !== undefined, {
    message: "At least one field must be provided"
  });

export async function buildApp(repository: TodoRepository, corsOrigin: string | string[] = true as never) {
  const app = Fastify({ logger: false });

  app.removeContentTypeParser("application/json");
  app.addContentTypeParser("application/json", { parseAs: "string" }, (_request, body, done) => {
    if (body === "") {
      done(null, undefined);
      return;
    }

    try {
      done(null, JSON.parse(body as string));
    } catch (error) {
      done(error as Error, undefined);
    }
  });

  await app.register(cors, {
    origin: corsOrigin
  });

  app.setErrorHandler((error, _request, reply) => {
    app.log.error(error);
    return reply.status(500).send({
      error: {
        code: "INTERNAL_ERROR",
        message: "Something went wrong. Please try again."
      }
    });
  });

  app.get("/health", async () => ({
    status: "ok",
    ...repository.health()
  }));

  app.get("/api/todos", async () => repository.list());

  app.post("/api/todos", async (request, reply) => {
    const parsed = createTodoSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({
        error: {
          code: "VALIDATION_ERROR",
          message: parsed.error.issues[0]?.message ?? "Invalid todo"
        }
      });
    }

    return reply.status(201).send(repository.create(parsed.data.title));
  });

  app.patch("/api/todos/:id", async (request, reply) => {
    const params = z.object({ id: z.string().uuid() }).safeParse(request.params);
    if (!params.success) {
      return reply.status(400).send({
        error: {
          code: "VALIDATION_ERROR",
          message: "Invalid todo id"
        }
      });
    }

    const parsed = updateTodoSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({
        error: {
          code: "VALIDATION_ERROR",
          message: parsed.error.issues[0]?.message ?? "Invalid todo update"
        }
      });
    }

    const todo = repository.update(params.data.id, parsed.data);
    if (!todo) {
      return reply.status(404).send({
        error: {
          code: "TODO_NOT_FOUND",
          message: "Todo was not found"
        }
      });
    }

    return todo;
  });

  app.delete("/api/todos/:id", async (request, reply) => {
    const params = z.object({ id: z.string().uuid() }).safeParse(request.params);
    if (!params.success) {
      return reply.status(400).send({
        error: {
          code: "VALIDATION_ERROR",
          message: "Invalid todo id"
        }
      });
    }

    const deleted = repository.delete(params.data.id);
    if (!deleted) {
      return reply.status(404).send({
        error: {
          code: "TODO_NOT_FOUND",
          message: "Todo was not found"
        }
      });
    }

    return reply.status(204).send();
  });

  return app;
}
