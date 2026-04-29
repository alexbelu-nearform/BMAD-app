import { jsx as _jsx } from "react/jsx-runtime";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";
const fetchMock = vi.fn();
beforeEach(() => {
    fetchMock.mockReset();
    globalThis.fetch = fetchMock;
});
afterEach(() => {
    cleanup();
});
describe("App", () => {
    it("renders empty state", async () => {
        fetchMock.mockResolvedValueOnce({ ok: true, json: async () => [] });
        render(_jsx(App, {}));
        expect(await screen.findByText(/No todos yet/i)).toBeInTheDocument();
    });
    it("creates a todo", async () => {
        fetchMock
            .mockResolvedValueOnce({ ok: true, json: async () => [] })
            .mockResolvedValueOnce({
            ok: true,
            status: 201,
            json: async () => ({
                id: "1",
                title: "Create tests",
                completed: false,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            })
        });
        render(_jsx(App, {}));
        await screen.findByText(/No todos yet/i);
        await userEvent.type(screen.getByLabelText(/New todo/i), "Create tests");
        await userEvent.click(screen.getByRole("button", { name: /Add todo/i }));
        expect(await screen.findByText("Create tests")).toBeInTheDocument();
    });
    it("shows load errors", async () => {
        fetchMock.mockRejectedValueOnce(new Error("offline"));
        render(_jsx(App, {}));
        expect(await screen.findByRole("alert")).toHaveTextContent(/could not be loaded/i);
    });
    it("toggles a todo complete", async () => {
        fetchMock
            .mockResolvedValueOnce({
            ok: true,
            json: async () => [
                {
                    id: "1",
                    title: "Toggle me",
                    completed: false,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                }
            ]
        })
            .mockResolvedValueOnce({
            ok: true,
            json: async () => ({
                id: "1",
                title: "Toggle me",
                completed: true,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            })
        });
        render(_jsx(App, {}));
        await userEvent.click(await screen.findByRole("button", { name: /Mark Toggle me complete/i }));
        await waitFor(() => {
            expect(screen.getByRole("button", { name: /Mark Toggle me active/i })).toBeInTheDocument();
        });
    });
    it("shows active and completed counts", async () => {
        fetchMock.mockResolvedValueOnce({
            ok: true,
            json: async () => [
                {
                    id: "1",
                    title: "Active task",
                    completed: false,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                },
                {
                    id: "2",
                    title: "Completed task",
                    completed: true,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                }
            ]
        });
        render(_jsx(App, {}));
        expect(await screen.findByLabelText("1 active tasks")).toBeInTheDocument();
        expect(screen.getByLabelText("1 completed tasks")).toBeInTheDocument();
    });
});
