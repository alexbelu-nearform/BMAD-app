# Performance Report

## Expected Behavior

- Initial UI load is lightweight because the frontend is a small Vite bundle.
- Todo interactions update immediately, with rollback on API failure for toggles/deletes.
- SQLite persistence writes after mutations; this is acceptable for a small personal todo list.

## Local Evidence

- `npm run build` completed successfully.
- Vite production output: JS bundle 198.43 kB, gzip 62.84 kB; CSS 2.95 kB, gzip 1.27 kB.
- Playwright E2E suite completed 7 tests in about 4.5 seconds locally.

## Tooling Note

Chrome DevTools MCP is not available in this environment. Performance review is based on architecture and local build/test behavior.
