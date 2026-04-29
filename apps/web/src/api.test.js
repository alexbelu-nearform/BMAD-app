import { beforeEach, describe, expect, it, vi } from "vitest";
import { todoApi } from "./api";
const fetchMock = vi.fn();
beforeEach(() => {
    fetchMock.mockReset();
    globalThis.fetch = fetchMock;
});
describe("todoApi", () => {
    it("lists todos", async () => {
        fetchMock.mockResolvedValueOnce({ ok: true, json: async () => [] });
        await expect(todoApi.list()).resolves.toEqual([]);
        expect(fetchMock).toHaveBeenCalledWith("/api/todos", expect.objectContaining({ headers: expect.any(Object) }));
    });
    it("creates todos", async () => {
        fetchMock.mockResolvedValueOnce({
            ok: true,
            status: 201,
            json: async () => ({ id: "1", title: "Task", completed: false })
        });
        await todoApi.create("Task");
        expect(fetchMock).toHaveBeenCalledWith("/api/todos", expect.objectContaining({
            method: "POST",
            headers: expect.objectContaining({ "Content-Type": "application/json" }),
            body: JSON.stringify({ title: "Task" })
        }));
    });
    it("returns undefined for deletes", async () => {
        fetchMock.mockResolvedValueOnce({ ok: true, status: 204 });
        await expect(todoApi.delete("1")).resolves.toBeUndefined();
        const [, options] = fetchMock.mock.calls[0];
        expect(options.headers).not.toHaveProperty("Content-Type");
    });
    it("uses API error messages", async () => {
        fetchMock.mockResolvedValueOnce({
            ok: false,
            json: async () => ({ error: { message: "Nope" } })
        });
        await expect(todoApi.list()).rejects.toThrow("Nope");
    });
});
