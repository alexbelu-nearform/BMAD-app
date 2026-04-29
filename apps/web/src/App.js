import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Check, Loader2, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { todoApi } from "./api";
export function App() {
    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const activeCount = useMemo(() => todos.filter((todo) => !todo.completed).length, [todos]);
    const completedCount = useMemo(() => todos.filter((todo) => todo.completed).length, [todos]);
    useEffect(() => {
        let mounted = true;
        todoApi
            .list()
            .then((items) => {
            if (mounted) {
                setTodos(items);
                setError("");
            }
        })
            .catch(() => {
            if (mounted) {
                setError("Todos could not be loaded. Check that the API is running.");
            }
        })
            .finally(() => {
            if (mounted) {
                setLoading(false);
            }
        });
        return () => {
            mounted = false;
        };
    }, []);
    async function addTodo(event) {
        event.preventDefault();
        const trimmed = title.trim();
        if (!trimmed) {
            setError("Enter a todo before adding it.");
            return;
        }
        setSaving(true);
        try {
            const created = await todoApi.create(trimmed);
            setTodos((current) => [...current, created]);
            setTitle("");
            setError("");
        }
        catch (caught) {
            setError(caught instanceof Error ? caught.message : "Todo could not be created.");
        }
        finally {
            setSaving(false);
        }
    }
    async function toggleTodo(todo) {
        const nextCompleted = !todo.completed;
        setTodos((current) => current.map((item) => (item.id === todo.id ? { ...item, completed: nextCompleted } : item)));
        try {
            const updated = await todoApi.update(todo.id, { completed: nextCompleted });
            setTodos((current) => current.map((item) => (item.id === updated.id ? updated : item)));
            setError("");
        }
        catch {
            setTodos((current) => current.map((item) => (item.id === todo.id ? todo : item)));
            setError("Todo status could not be updated.");
        }
    }
    async function deleteTodo(todo) {
        const previous = todos;
        setTodos((current) => current.filter((item) => item.id !== todo.id));
        try {
            await todoApi.delete(todo.id);
            setError("");
        }
        catch {
            setTodos(previous);
            setError("Todo could not be deleted.");
        }
    }
    return (_jsx("main", { className: "app-shell", children: _jsxs("section", { className: "todo-panel", "aria-labelledby": "app-title", children: [_jsxs("div", { className: "panel-header", children: [_jsxs("div", { children: [_jsx("p", { className: "eyebrow", children: "BMAD Todo" }), _jsx("h1", { id: "app-title", children: "Today's tasks" })] }), _jsxs("div", { className: "summaries", children: [_jsxs("div", { className: "summary", "aria-label": `${activeCount} active tasks`, children: [_jsx("strong", { children: activeCount }), _jsx("span", { children: "active" })] }), _jsxs("div", { className: "summary completed-summary", "aria-label": `${completedCount} completed tasks`, children: [_jsx("strong", { children: completedCount }), _jsx("span", { children: "completed" })] })] })] }), _jsxs("form", { className: "todo-form", onSubmit: addTodo, children: [_jsx("label", { htmlFor: "todo-title", children: "New todo" }), _jsxs("div", { className: "input-row", children: [_jsx("input", { id: "todo-title", value: title, onChange: (event) => setTitle(event.target.value), placeholder: "Add a clear, short task", maxLength: 160 }), _jsx("button", { type: "submit", disabled: saving, "aria-label": "Add todo", children: saving ? _jsx(Loader2, { className: "spin", size: 20 }) : _jsx(Plus, { size: 20 }) })] })] }), error ? (_jsx("div", { role: "alert", className: "error-banner", children: error })) : null, loading ? (_jsxs("div", { className: "state", "aria-live": "polite", children: [_jsx(Loader2, { className: "spin", size: 24 }), _jsx("span", { children: "Loading todos" })] })) : todos.length === 0 ? (_jsxs("div", { className: "state empty", children: [_jsx(Check, { size: 28 }), _jsx("span", { children: "No todos yet. Add the first one when you're ready." })] })) : (_jsx("ul", { className: "todo-list", "aria-label": "Todo list", children: todos.map((todo) => (_jsxs("li", { className: todo.completed ? "todo completed" : "todo", children: [_jsx("button", { className: "toggle", type: "button", onClick: () => toggleTodo(todo), "aria-label": todo.completed ? `Mark ${todo.title} active` : `Mark ${todo.title} complete`, children: todo.completed ? _jsx(RotateCcw, { size: 18 }) : _jsx(Check, { size: 18 }) }), _jsx("span", { children: todo.title }), _jsx("button", { className: "delete", type: "button", onClick: () => deleteTodo(todo), "aria-label": `Delete ${todo.title}`, children: _jsx(Trash2, { size: 18 }) })] }, todo.id))) }))] }) }));
}
