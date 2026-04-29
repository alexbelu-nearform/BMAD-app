import { expect, test } from "@playwright/test";

async function addTodo(page: import("@playwright/test").Page, title: string) {
  await page.getByLabel("New todo").fill(title);
  await page.getByRole("button", { name: "Add todo" }).click();
  await expect(page.getByText(title)).toBeVisible();
}

test.beforeEach(async ({ page }) => {
  const response = await page.request.get("/api/todos");
  if (response.ok()) {
    const todos = (await response.json()) as Array<{ id: string }>;
    await Promise.all(todos.map((todo) => page.request.delete(`/api/todos/${todo.id}`)));
  }
  await page.goto("/");
});

test("shows the empty state", async ({ page }) => {
  await expect(page.getByText(/No todos yet/i)).toBeVisible();
});

test("creates a todo", async ({ page }) => {
  await addTodo(page, "Create an E2E todo");
});

test("completes a todo", async ({ page }) => {
  await addTodo(page, "Complete an E2E todo");
  await page.getByRole("button", { name: /Mark Complete an E2E todo complete/i }).click();
  await expect(page.getByRole("button", { name: /Mark Complete an E2E todo active/i })).toBeVisible();
});

test("uncompletes a todo", async ({ page }) => {
  await addTodo(page, "Restore an E2E todo");
  await page.getByRole("button", { name: /Mark Restore an E2E todo complete/i }).click();
  await page.getByRole("button", { name: /Mark Restore an E2E todo active/i }).click();
  await expect(page.getByRole("button", { name: /Mark Restore an E2E todo complete/i })).toBeVisible();
});

test("deletes a todo", async ({ page }) => {
  await addTodo(page, "Delete an E2E todo");
  await page.getByRole("button", { name: /Delete Delete an E2E todo/i }).click();
  await expect(page.getByText("Delete an E2E todo")).not.toBeVisible();
});

test("surfaces API errors", async ({ page }) => {
  await page.route("**/api/todos", async (route) => {
    if (route.request().method() === "POST") {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ error: { code: "INTERNAL_ERROR", message: "Injected failure" } })
      });
      return;
    }
    await route.continue();
  });

  await page.getByLabel("New todo").fill("Fail this todo");
  await page.getByRole("button", { name: "Add todo" }).click();
  await expect(page.getByRole("alert")).toContainText("Injected failure");
});
