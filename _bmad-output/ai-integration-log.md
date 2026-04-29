# AI Integration Log

## BMAD Setup

- Command run: `npx bmad-method install --directory . --modules bmm,bmb,tea --tools codex --action update --user-name Alexandrubelu --communication-language English --document-output-language English --output-folder _bmad-output -y --all-stable`.
- Installation path: project root.
- Tool integration: Codex.
- Output folder: `_bmad-output`.
- Language: English.
- BMAD modules configured: BMad Core, BMad Method, BMad Builder, and TEA.
- Module command used: `npx bmad-method install --directory . --modules bmm,bmb,tea --tools codex --action update --user-name Alexandrubelu --communication-language English --document-output-language English --output-folder _bmad-output -y --all-stable`.
- BMAD status reports official external modules `bmb v1.7.0` and `tea v1.15.1`.

## Agent/Persona Usage

- Analyst / Mary: project context identified as greenfield after repo inspection.
- PM / John: PRD refined from the supplied Todo PRD.
- Architect / Winston: architecture document created for React, Fastify, SQLite, tests, and Docker.
- Scrum Master / Bob: epics, stories, and sprint status prepared.
- Dev / Amelia: implementation followed story tasks.
- TEA / Murat: quality evidence was organized into a TEA quality gate covering traceability, coverage, accessibility, security, performance, and Docker deployment.

## Prompting That Worked

- Providing the PRD and an explicit deliverables checklist made the implementation scope clear.
- Asking for a BMAD-driven plan first helped lock the stack and storage decisions before coding.

## MCP Usage

- No browser, Postman, Playwright, Chrome DevTools, or GitHub MCP servers were available through the local tool list.
- Local shell and file inspection were used instead.

## Test Generation

- AI generated API integration tests, React component tests, and Playwright E2E tests from the story acceptance criteria.
- The generated tests focus on user-visible behavior and API contracts.

## Debugging With AI

- Fixed API tsconfig after tests were outside the original `rootDir`.
- Added explicit React Testing Library cleanup after duplicate rendered controls appeared in component tests.
- Added `@types/sql.js` to satisfy TypeScript.
- Added Vite client types for `import.meta.env`.
- Installed Playwright Chromium for local E2E execution.
- Added axe-based accessibility coverage for automated WCAG checks.
- Used Docker Compose to verify the containerized frontend and backend.
- Debugged Docker-only API issues: fixed a duplicated `/api/api/todos` frontend path and hardened DELETE handling for empty JSON requests.

## Tooling Notes

- Chrome DevTools MCP and Postman MCP were not available in the local tool list; browser/API verification used Playwright, curl, Docker Compose logs, and local shell commands.
