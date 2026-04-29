# BMAD Todo App

A BMAD-driven full-stack Todo application built with React, Fastify, TypeScript, SQLite, Vitest, Playwright, and Docker Compose.

## BMAD Process

This project was started from an empty Git repository. BMAD was installed and configured with Codex integration, BMad Method, BMad Builder, and TEA:

```bash
npx bmad-method install --directory . --modules bmm,bmb,tea --tools codex --action update --user-name Alexandrubelu --communication-language English --document-output-language English --output-folder _bmad-output -y --all-stable
```

The installer configured Codex integration and created `_bmad`, `.agents/skills`, `docs`, and `_bmad-output`. BMAD status reports BMad Core, BMad Method, BMad Builder, and `tea v1.15.1` installed. The TEA quality gate is documented in `_bmad-output/qa/tea-quality-gate.md`.

## Run Locally

```bash
npm install
npm run dev
```

Frontend: http://localhost:5173  
Backend health: http://localhost:3001/health

## Tests

```bash
npm run test
npm run coverage
npm run e2e
```

The target is at least 70% meaningful coverage and at least 5 passing Playwright tests.

## Docker

```bash
docker compose up --build
```

Frontend: http://localhost:8080  
Backend: http://localhost:3001

SQLite data is stored in the `todo-data` Docker volume.

## API

- `GET /health`
- `GET /api/todos`
- `POST /api/todos` with `{ "title": "Task" }`
- `PATCH /api/todos/:id` with `{ "completed": true }` or `{ "title": "Updated" }`
- `DELETE /api/todos/:id`

Errors use:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Todo title is required"
  }
}
```

## Deliverables

- BMAD artifacts: `_bmad-output/planning-artifacts`
- Implementation stories/status: `_bmad-output/implementation-artifacts`
- QA reports: `_bmad-output/qa`
- AI integration log: `_bmad-output/ai-integration-log.md`
- Framework comparison: `_bmad-output/framework-comparison.md`
- Full-stack app: `apps/api`, `apps/web`
- E2E tests: `tests/e2e`
- Docker deployment: `docker-compose.yml`
