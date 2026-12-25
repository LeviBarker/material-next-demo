'use client';

import { useState } from 'react';
import {
  IconAlert,
  IconBolt,
  IconClock,
  IconQuote,
  IconRefresh,
} from './Icons';
import type { Quote } from '@/lib/types';

interface FetchMeta {
  latencyMs: number;
  fetchedAt: string;
  count: number;
}

export function QuotesClient() {
  const [currentQuote, setCurrentQuote] = useState<Quote | null>(null);
  const [history, setHistory] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [meta, setMeta] = useState<FetchMeta>({
    latencyMs: 0,
    fetchedAt: '',
    count: 0,
  });

  async function fetchRandomQuote() {
    setLoading(true);
    setError(null);
    const startedAt = performance.now();
    try {
      const res = await fetch('https://dummyjson.com/quotes/random', {
        cache: 'no-store',
      });
      if (!res.ok) {
        throw new Error(`API returned HTTP ${res.status}`);
      }
      const data: Quote = await res.json();
      const latencyMs = Math.round(performance.now() - startedAt);

      setCurrentQuote(data);
      setHistory((prev) => [
        data,
        ...prev.filter((item) => item.id !== data.id).slice(0, 5),
      ]);
      setMeta((prev) => ({
        latencyMs,
        fetchedAt: new Date().toLocaleTimeString(),
        count: prev.count + 1,
      }));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to fetch quote right now.'
      );
    } finally {
      setLoading(false);
    }
  }

  function clearHistory() {
    setCurrentQuote(null);
    setHistory([]);
    setError(null);
    setMeta({ latencyMs: 0, fetchedAt: '', count: 0 });
  }

  return (
    <div>
      <header className="page-header">
        <span className="badge badge-client">
          <IconBolt size={14} />
          Client Fetch · Triggered by button
        </span>
        <h1 className="page-title" style={{ marginTop: 12 }}>
          Random Quotes
        </h1>
        <p className="page-subtitle">
          No API request runs when this page initially loads. Click the button
          below to fetch a random quote directly from your browser via DummyJSON.
        </p>
      </header>

      <div className="toolbar">
        <button
          type="button"
          className="btn btn-filled-secondary"
          onClick={fetchRandomQuote}
          disabled={loading}
          id="btn-fetch-quote"
        >
          {loading ? (
            <>
              <span className="spinner" aria-hidden="true" />
              <span>Fetching...</span>
            </>
          ) : (
            <>
              <IconRefresh size={16} />
              <span>{currentQuote ? 'Fetch Another Quote' : 'Fetch Random Quote'}</span>
            </>
          )}
        </button>

        {history.length > 0 && (
          <button
            type="button"
            className="btn btn-outlined"
            onClick={clearHistory}
            disabled={loading}
            id="btn-clear-quotes"
          >
            Clear Session
          </button>
        )}
      </div>

      {meta.count > 0 && (
        <div className="meta-bar">
          <span className="meta-item">
            <IconClock size={15} />
            <span>Last fetched:</span>
            <strong className="mono">{meta.fetchedAt}</strong>
          </span>
          <span className="meta-item">
            <span>Browser latency:</span>
            <strong className="mono">{meta.latencyMs} ms</strong>
          </span>
          <span className="meta-item">
            <span>Requests made:</span>
            <strong>{meta.count}</strong>
          </span>
        </div>
      )}

      {error && (
        <div className="error-banner" role="alert">
          <IconAlert size={18} />
          <span>{error}</span>
        </div>
      )}

      {!currentQuote && !loading && (
        <div className="empty-state">
          <div className="empty-state-icon">
            <IconQuote size={24} />
          </div>
          <h2>Ready when you are</h2>
          <p>
            Click &ldquo;Fetch Random Quote&rdquo; above to send a client-side
            HTTP request to <span className="mono">dummyjson.com/quotes/random</span>.
          </p>
        </div>
      )}

      {currentQuote && (
        <article className="quote-featured" aria-live="polite">
          <span className="badge badge-neutral mono" style={{ marginBottom: 14 }}>
            Quote #{currentQuote.id}
          </span>
          <blockquote className="quote-text">
            &ldquo;{currentQuote.quote}&rdquo;
          </blockquote>
          <p className="quote-author">— {currentQuote.author}</p>
        </article>
      )}

      {history.length > 1 && (
        <>
          <h2 className="section-heading">Previously Fetched This Session</h2>
          <div className="card-grid">
            {history.slice(1).map((item) => (
              <article key={item.id} className="md-card md-card-tonal">
                <p className="md-card-body" style={{ color: 'var(--md-sys-color-on-surface)' }}>
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="md-card-footer">
                  <span style={{ fontWeight: 500 }}>— {item.author}</span>
                  <span className="mono">#{item.id}</span>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
