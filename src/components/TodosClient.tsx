'use client';

import { useMemo, useState } from 'react';
import {
  IconAlert,
  IconBolt,
  IconCheckSquare,
  IconClock,
  IconRefresh,
} from './Icons';
import type { Todo } from '@/lib/types';

type FilterMode = 'all' | 'pending' | 'completed';

export function TodosClient() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterMode>('all');
  const [meta, setMeta] = useState({ latencyMs: 0, fetchedAt: '' });

  async function loadTodos() {
    setLoading(true);
    setError(null);
    const startedAt = performance.now();
    try {
      const res = await fetch(
        'https://jsonplaceholder.typicode.com/todos?_limit=15',
        { cache: 'no-store' }
      );
      if (!res.ok) {
        throw new Error(`API returned HTTP ${res.status}`);
      }
      const data: Todo[] = await res.json();
      setTodos(data);
      setLoaded(true);
      setMeta({
        latencyMs: Math.round(performance.now() - startedAt),
        fetchedAt: new Date().toLocaleTimeString(),
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load tasks right now.'
      );
    } finally {
      setLoading(false);
    }
  }

  function toggleTodo(id: number) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  const completedCount = useMemo(
    () => todos.filter((t) => t.completed).length,
    [todos]
  );

  const visibleTodos = useMemo(() => {
    if (filter === 'completed') return todos.filter((t) => t.completed);
    if (filter === 'pending') return todos.filter((t) => !t.completed);
    return todos;
  }, [todos, filter]);

  return (
    <div>
      <header className="page-header">
        <span className="badge badge-client">
          <IconBolt size={14} />
          Client Fetch · Triggered by button
        </span>
        <h1 className="page-title" style={{ marginTop: 12 }}>
          Task Checklist
        </h1>
        <p className="page-subtitle">
          This route ships an empty interactive shell. Click the load button to
          fetch 15 tasks from JSONPlaceholder, then filter or toggle items locally.
        </p>
      </header>

      <div className="toolbar">
        <button
          type="button"
          className="btn btn-filled-secondary"
          onClick={loadTodos}
          disabled={loading}
          id="btn-load-todos"
        >
          {loading ? (
            <>
              <span className="spinner" aria-hidden="true" />
              <span>Loading tasks...</span>
            </>
          ) : (
            <>
              <IconRefresh size={16} />
              <span>{loaded ? 'Reload Tasks' : 'Load Tasks from API'}</span>
            </>
          )}
        </button>

        {loaded && (
          <>
            <button
              type="button"
              className={`filter-chip${filter === 'all' ? ' selected' : ''}`}
              onClick={() => setFilter('all')}
              id="filter-all"
            >
              All ({todos.length})
            </button>
            <button
              type="button"
              className={`filter-chip${filter === 'pending' ? ' selected' : ''}`}
              onClick={() => setFilter('pending')}
              id="filter-pending"
            >
              Pending ({todos.length - completedCount})
            </button>
            <button
              type="button"
              className={`filter-chip${filter === 'completed' ? ' selected' : ''}`}
              onClick={() => setFilter('completed')}
              id="filter-completed"
            >
              Completed ({completedCount})
            </button>
          </>
        )}
      </div>

      {loaded && (
        <div className="meta-bar">
          <span className="meta-item">
            <IconClock size={15} />
            <span>Loaded at:</span>
            <strong className="mono">{meta.fetchedAt}</strong>
          </span>
          <span className="meta-item">
            <span>Browser latency:</span>
            <strong className="mono">{meta.latencyMs} ms</strong>
          </span>
          <span className="meta-item">
            <span>Progress:</span>
            <strong>
              {completedCount} / {todos.length} completed
            </strong>
          </span>
        </div>
      )}

      {error && (
        <div className="error-banner" role="alert">
          <IconAlert size={18} />
          <span>{error}</span>
        </div>
      )}

      {!loaded && !loading && (
        <div className="empty-state">
          <div className="empty-state-icon">
            <IconCheckSquare size={24} />
          </div>
          <h2>No tasks loaded yet</h2>
          <p>
            Click &ldquo;Load Tasks from API&rdquo; to fetch data from{' '}
            <span className="mono">jsonplaceholder.typicode.com/todos</span>.
          </p>
        </div>
      )}

      {loaded && visibleTodos.length > 0 && (
        <div className="todo-list" role="list">
          {visibleTodos.map((todo) => (
            <label key={todo.id} className="todo-item" role="listitem">
              <input
                type="checkbox"
                className="todo-checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />
              <span
                className={`todo-title${todo.completed ? ' completed' : ''}`}
                style={{ textTransform: 'capitalize' }}
              >
                {todo.title}
              </span>
              <span
                className={`badge ${
                  todo.completed ? 'badge-client' : 'badge-neutral'
                }`}
              >
                {todo.completed ? 'Done' : 'Pending'}
              </span>
            </label>
          ))}
        </div>
      )}

      {loaded && visibleTodos.length === 0 && (
        <div className="empty-state">
          <h2>No matching tasks</h2>
          <p>Switch filter chips above to view other tasks.</p>
        </div>
      )}
    </div>
  );
}
