import { Check, Loader2, Plus, RotateCcw, Trash2 } from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { todoApi } from "./api";
import type { Todo } from "./types";

export function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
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

  async function addTodo(event: FormEvent<HTMLFormElement>) {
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
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Todo could not be created.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleTodo(todo: Todo) {
    const nextCompleted = !todo.completed;
    setTodos((current) =>
      current.map((item) => (item.id === todo.id ? { ...item, completed: nextCompleted } : item))
    );

    try {
      const updated = await todoApi.update(todo.id, { completed: nextCompleted });
      setTodos((current) => current.map((item) => (item.id === updated.id ? updated : item)));
      setError("");
    } catch {
      setTodos((current) => current.map((item) => (item.id === todo.id ? todo : item)));
      setError("Todo status could not be updated.");
    }
  }

  async function deleteTodo(todo: Todo) {
    const previous = todos;
    setTodos((current) => current.filter((item) => item.id !== todo.id));

    try {
      await todoApi.delete(todo.id);
      setError("");
    } catch {
      setTodos(previous);
      setError("Todo could not be deleted.");
    }
  }

  return (
    <main className="app-shell">
      <section className="todo-panel" aria-labelledby="app-title">
        <div className="panel-header">
          <div>
            <p className="eyebrow">BMAD Todo</p>
            <h1 id="app-title">Today&apos;s tasks</h1>
          </div>
          <div className="summaries">
            <div className="summary" aria-label={`${activeCount} active tasks`}>
              <strong>{activeCount}</strong>
              <span>active</span>
            </div>
            <div className="summary completed-summary" aria-label={`${completedCount} completed tasks`}>
              <strong>{completedCount}</strong>
              <span>completed</span>
            </div>
          </div>
        </div>

        <form className="todo-form" onSubmit={addTodo}>
          <label htmlFor="todo-title">New todo</label>
          <div className="input-row">
            <input
              id="todo-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Add a clear, short task"
              maxLength={160}
            />
            <button type="submit" disabled={saving} aria-label="Add todo">
              {saving ? <Loader2 className="spin" size={20} /> : <Plus size={20} />}
            </button>
          </div>
        </form>

        {error ? (
          <div role="alert" className="error-banner">
            {error}
          </div>
        ) : null}

        {loading ? (
          <div className="state" aria-live="polite">
            <Loader2 className="spin" size={24} />
            <span>Loading todos</span>
          </div>
        ) : todos.length === 0 ? (
          <div className="state empty">
            <Check size={28} />
            <span>No todos yet. Add the first one when you&apos;re ready.</span>
          </div>
        ) : (
          <ul className="todo-list" aria-label="Todo list">
            {todos.map((todo) => (
              <li key={todo.id} className={todo.completed ? "todo completed" : "todo"}>
                <button
                  className="toggle"
                  type="button"
                  onClick={() => toggleTodo(todo)}
                  aria-label={todo.completed ? `Mark ${todo.title} active` : `Mark ${todo.title} complete`}
                >
                  {todo.completed ? <RotateCcw size={18} /> : <Check size={18} />}
                </button>
                <span>{todo.title}</span>
                <button
                  className="delete"
                  type="button"
                  onClick={() => deleteTodo(todo)}
                  aria-label={`Delete ${todo.title}`}
                >
                  <Trash2 size={18} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
