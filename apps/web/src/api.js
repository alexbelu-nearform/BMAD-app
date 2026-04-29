const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";
async function request(path, options) {
    const headers = {
        ...options?.headers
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
        }
        catch {
            // Keep the friendly fallback when the server cannot return JSON.
        }
        throw new Error(message);
    }
    if (response.status === 204) {
        return undefined;
    }
    return response.json();
}
export const todoApi = {
    list: () => request("/api/todos"),
    create: (title) => request("/api/todos", {
        method: "POST",
        body: JSON.stringify({ title })
    }),
    update: (id, input) => request(`/api/todos/${id}`, {
        method: "PATCH",
        body: JSON.stringify(input)
    }),
    delete: (id) => request(`/api/todos/${id}`, {
        method: "DELETE"
    })
};
