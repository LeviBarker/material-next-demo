import type { Metadata } from 'next';
import Link from 'next/link';
import { IconArrowRight, IconClock, IconServer } from '@/components/Icons';
import type { Post } from '@/lib/types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'SSR Posts Feed',
  description: 'Server-side rendered feed of posts fetched fresh on every request.',
};

async function getPosts() {
  const startedAt = Date.now();
  const res = await fetch(
    'https://jsonplaceholder.typicode.com/posts?_limit=12',
    { cache: 'no-store' }
  );
  if (!res.ok) {
    throw new Error(`Failed to fetch posts (HTTP ${res.status})`);
  }
  const posts: Post[] = await res.json();
  return {
    posts,
    latencyMs: Date.now() - startedAt,
    renderedAt: new Date().toISOString(),
  };
}

export default async function SsrPostsPage() {
  const { posts, latencyMs, renderedAt } = await getPosts();

  return (
    <div>
      <header className="page-header">
        <span className="badge badge-ssr">
          <IconServer size={14} />
          SSR · Rendered on every request
        </span>
        <h1 className="page-title" style={{ marginTop: 12 }}>
          Recent Posts
        </h1>
        <p className="page-subtitle">
          Reload the page to see a new UTC server render timestamp and fresh API
          fetch timing. No client-side loading spinner is required.
        </p>
      </header>

      <div className="meta-bar">
        <span className="meta-item">
          <IconClock size={15} />
          <span>Rendered (UTC):</span>
          <strong className="mono">{renderedAt}</strong>
        </span>
        <span className="meta-item">
          <span>API latency:</span>
          <strong className="mono">{latencyMs} ms</strong>
        </span>
        <span className="meta-item">
          <span>Showing:</span>
          <strong>{posts.length} posts</strong>
        </span>
      </div>

      <section className="card-grid" aria-label="Posts feed">
        {posts.map((post) => (
          <article key={post.id} className="md-card">
            <div className="row-flex" style={{ justifyContent: 'space-between' }}>
              <span className="badge badge-neutral mono">Post #{post.id}</span>
              <span style={{ fontSize: '0.78rem', color: 'var(--md-sys-color-on-surface-variant)' }}>
                Author #{post.userId}
              </span>
            </div>
            <h2 className="md-card-title" style={{ textTransform: 'capitalize' }}>
              {post.title}
            </h2>
            <p className="md-card-body">{post.body}</p>
            <div className="md-card-footer">
              <Link
                href={`/ssr/users/${post.userId}`}
                className="btn btn-text"
                style={{ height: 32, padding: '0 8px' }}
              >
                <span>View Author</span>
                <IconArrowRight size={14} />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
