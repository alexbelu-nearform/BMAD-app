import type { Todo } from "./types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const headers = {
    ...(options?.headers as Record<string, string> | undefined)
  };
  if (options?.body && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    let message = "The request failed. Please try again.";
    try {
      const body = await response.json();
      message = body.error?.message ?? message;
    } catch {
      // Keep the friendly fallback when the server cannot return JSON.
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const todoApi = {
  list: () => request<Todo[]>("/api/todos"),
  create: (title: string) =>
    request<Todo>("/api/todos", {
      method: "POST",
      body: JSON.stringify({ title })
    }),
  update: (id: string, input: Partial<Pick<Todo, "title" | "completed">>) =>
    request<Todo>(`/api/todos/${id}`, {
      method: "PATCH",
      body: JSON.stringify(input)
    }),
  delete: (id: string) =>
    request<void>(`/api/todos/${id}`, {
      method: "DELETE"
    })
};
