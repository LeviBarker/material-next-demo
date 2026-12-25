import type { Metadata } from 'next';
import Link from 'next/link';
import { IconArrowRight, IconClock, IconServer } from '@/components/Icons';
import type { User } from '@/lib/types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'SSR Users Directory',
  description: 'Server-side rendered list of users fetched from JSONPlaceholder on every request.',
};

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

async function getUsers() {
  const startedAt = Date.now();
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch users (HTTP ${res.status})`);
  }
  const users: User[] = await res.json();
  const latencyMs = Date.now() - startedAt;
  return {
    users,
    latencyMs,
    renderedAt: new Date().toISOString(),
  };
}

export default async function SsrUsersPage() {
  const { users, latencyMs, renderedAt } = await getUsers();

  return (
    <div>
      <header className="page-header">
        <span className="badge badge-ssr">
          <IconServer size={14} />
          SSR · Rendered on every request
        </span>
        <h1 className="page-title" style={{ marginTop: 12 }}>
          Users Directory
        </h1>
        <p className="page-subtitle">
          This page fetches user profiles on the server before sending HTML to
          your browser. Select any card to view a dynamic SSR detail route with
          their posts.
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
          <span>Records:</span>
          <strong>{users.length} users</strong>
        </span>
      </div>

      <section className="card-grid" aria-label="Users list">
        {users.map((user) => (
          <Link
            key={user.id}
            href={`/ssr/users/${user.id}`}
            className="md-card md-card-interactive"
          >
            <div className="row-flex">
              <div className="avatar" aria-hidden="true">
                {getInitials(user.name)}
              </div>
              <div style={{ minWidth: 0 }}>
                <h2 className="md-card-title">{user.name}</h2>
                <p className="md-card-body" style={{ fontSize: '0.85rem' }}>
                  @{user.username} · {user.address.city}
                </p>
              </div>
            </div>

            <p className="md-card-body">
              {user.company.name} — {user.company.catchPhrase}
            </p>

            <div className="md-card-footer">
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user.email.toLowerCase()}
              </span>
              <IconArrowRight size={16} />
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
