# Traceability Matrix

| Requirement | Evidence |
| --- | --- |
| View todos | API list test, frontend empty-state test, Playwright empty-state test |
| Create todo | API create test, frontend create test, Playwright create test |
| Complete todo | API update test, frontend toggle test, Playwright complete test |
| Uncomplete todo | Playwright uncomplete test |
| Delete todo | API delete test, Playwright delete test |
| Validation | API empty-title test |
| Error handling | frontend load-error test, Playwright injected API error test |
| Accessibility | Playwright axe test with zero critical violations |
| Docker deployment | Dockerfiles and `docker-compose.yml` |
