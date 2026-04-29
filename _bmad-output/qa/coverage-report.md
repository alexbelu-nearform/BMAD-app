# Coverage Report

## Target

Minimum 70% meaningful coverage across backend API/repository behavior and frontend user-facing states.

## Evidence

- `npm run coverage -w @bmad-todo/api`
- `npm run coverage -w @bmad-todo/web`

Latest local result:

- API: 78.84% statements, 78.21% lines, 90.47% functions.
- Web: 79.76% statements, 82.08% lines, 80.64% functions.
- Test files: 4 web test files and 2 API test files passed during coverage runs.

## Notes

Coverage commands generate V8 coverage reports. The current test plan intentionally focuses on observable behavior rather than implementation details.
