# Architecture: BMAD Todo App

## Overview

The application is a small TypeScript monorepo with separate frontend and backend workspaces.

- Frontend: React + Vite.
- Backend: Fastify.
- Persistence: SQLite file via `sql.js`, stored locally in `data/` or a Docker volume.
- Tests: Vitest and Playwright.
- Deployment: Docker Compose with separate API and web containers.

## API Contract

Todos have:

```ts
interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}
```

Endpoints:

- `GET /health`: returns `{ "status": "ok", "database": "ready" }`.
- `GET /api/todos`: returns `Todo[]`.
- `POST /api/todos`: creates a todo from `{ "title": string }`.
- `PATCH /api/todos/:id`: updates `{ "title"?: string, "completed"?: boolean }`.
- `DELETE /api/todos/:id`: deletes a todo and returns `204`.

Error shape:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Todo title is required"
  }
}
```

## Data Flow

React calls the API through `fetch`. In local development, Vite proxies `/api` and `/health` to Fastify. In Docker, Nginx serves the frontend and proxies API calls to the `api` service.

Fastify validates input with Zod, delegates persistence to `TodoRepository`, writes SQLite bytes to disk after mutations, and returns normalized DTOs.

## Key Decisions

- Use a separated frontend/backend architecture to satisfy the full-stack assignment and keep deployment concerns explicit.
- Use SQLite for durable persistence without a separate database service.
- Use `sql.js` to avoid native SQLite build friction while still persisting a real SQLite database file.
- Use optimistic UI updates for completion and deletion, with rollback on failure.
- Keep authentication out of the architecture but avoid decisions that would prevent adding users later.

## Quality Strategy

- API integration tests run against Fastify injection and a temporary SQLite file.
- Component tests mock `fetch` and assert user-visible states.
- Playwright covers primary journeys against the running stack.
- QA reports document coverage, accessibility, security, and performance.
