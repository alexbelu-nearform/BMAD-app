# Accessibility Report

## Target

Zero critical WCAG violations.

## Implemented Controls

- Semantic form label for todo input.
- Button accessible names for add, complete, uncomplete, and delete actions.
- `role="alert"` for errors.
- Keyboard-visible focus styles.
- Responsive layout that avoids content overlap on narrow viewports.

## Verification

- Playwright uses role-based locators for user journeys, verifying accessible names for core controls.
- `tests/e2e/accessibility.spec.ts` runs axe through `@axe-core/playwright`.
- Latest local result: zero critical accessibility violations.
