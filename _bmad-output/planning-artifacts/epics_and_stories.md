# Epics And Stories

## Epic 1: BMAD Project Foundation

### Story 1.1: Install BMAD and establish artifacts

As a learner, I want the repo to contain BMAD-generated or BMAD-guided artifacts so that the implementation follows a spec-driven workflow.

Acceptance criteria:

- BMAD is installed and configured in the repo.
- Planning artifacts exist under `_bmad-output/planning-artifacts`.
- Implementation artifacts exist under `_bmad-output/implementation-artifacts`.
- BMAD process notes are documented.

## Epic 2: Backend Todo API

### Story 2.1: Persist and expose todos

As a user, I want todos stored durably so that my list survives refreshes and restarts.

Acceptance criteria:

- API supports list, create, update, and delete.
- Todo titles are validated.
- Missing todos return 404.
- Health endpoint reports database readiness.
- Integration tests cover the endpoint contract.

## Epic 3: Frontend Todo Experience

### Story 3.1: Manage todos from a responsive UI

As a user, I want a clear todo interface so that I can manage tasks without instructions.

Acceptance criteria:

- UI supports create, complete, uncomplete, and delete.
- Empty, loading, and error states are visible.
- Completed todos are visually distinct.
- Layout works on mobile and desktop.
- Component tests cover core states.

## Epic 4: QA, E2E, and Deployment

### Story 4.1: Validate and ship the app

As a learner, I want automated quality checks and Docker deployment so that the app is demonstrably complete.

Acceptance criteria:

- At least 5 Playwright tests pass.
- Coverage target is documented and measured.
- Accessibility, security, and performance reports exist.
- Dockerfiles and Compose file run frontend and backend with health checks.
