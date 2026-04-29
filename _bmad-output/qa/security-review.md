# Security Review

## Findings

- XSS risk is low because React escapes todo titles by default.
- API validates title length and rejects blank titles.
- API validates UUID path parameters.
- SQL statements use parameter binding.
- Docker runtime containers use non-root users.
- `npm audit --audit-level=moderate` reported 0 vulnerabilities.
- No authentication is implemented by design; the app is single-user local scope.

## Residual Risks

- No rate limiting is implemented because this is an MVP/local assignment scope.
- Dependency scanning should be performed in CI for production use.
