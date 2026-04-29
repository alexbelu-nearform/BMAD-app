# Product Requirements Document: BMAD Todo App

## Product Brief

The BMAD Todo App is a focused personal task-management application for individual users. It helps a user create, view, complete, uncomplete, and delete simple todos without onboarding, authentication, or advanced planning features.

## Goals

- Provide a clear and reliable core todo workflow.
- Persist todos across browser refreshes and backend restarts.
- Keep the user interface responsive on desktop and mobile.
- Demonstrate BMAD-driven planning, implementation, QA, and deployment.

## Functional Requirements

- Users can view todos immediately after opening the app.
- Users can create todos with a short text title.
- Users can mark todos complete and restore them to active.
- Users can delete todos.
- Completed todos are visually distinct from active todos.
- The app provides empty, loading, and error states.
- The backend exposes CRUD endpoints and a health endpoint.
- Todos include `id`, `title`, `completed`, `createdAt`, and `updatedAt`.

## Non-Functional Requirements

- The application must be simple to understand, test, deploy, and extend.
- Normal interactions should feel immediate.
- Data must persist across sessions.
- Validation must prevent empty todo titles.
- API errors must use a consistent JSON shape.
- The UI should have zero critical WCAG violations.
- Meaningful automated test coverage should be at least 70%.
- Docker Compose must run the application stack.

## Out Of Scope

- Authentication and authorization.
- Multi-user ownership.
- Collaboration.
- Priorities, due dates, notifications, and recurring tasks.
- Offline-first synchronization.

## Success Criteria

- A user can complete all CRUD actions without guidance.
- Refreshing the browser does not lose persisted todos.
- At least 5 Playwright E2E tests pass.
- Unit, integration, and component tests cover core behavior.
- Docker Compose can build and run the application.
