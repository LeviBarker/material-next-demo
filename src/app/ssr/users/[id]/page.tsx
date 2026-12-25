import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { IconArrowLeft, IconClock, IconServer } from '@/components/Icons';
import type { Post, User } from '@/lib/types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'SSR User Profile',
  description: 'Dynamic server-side rendered user profile and posts fetched in parallel.',
};

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

async function getUserWithPosts(id: string) {
  const startedAt = Date.now();
  const [userRes, postsRes] = await Promise.all([
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      cache: 'no-store',
    }),
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`, {
      cache: 'no-store',
    }),
  ]);

  if (userRes.status === 404) {
    return null;
  }
  if (!userRes.ok || !postsRes.ok) {
    throw new Error('Failed to load user profile data.');
  }

  const [user, posts]: [User, Post[]] = await Promise.all([
    userRes.json(),
    postsRes.json(),
  ]);

  return {
    user,
    posts,
    latencyMs: Date.now() - startedAt,
    renderedAt: new Date().toISOString(),
  };
}

export default async function SsrUserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await getUserWithPosts(id);

  if (!data || !data.user?.id) {
    notFound();
  }

  const { user, posts, latencyMs, renderedAt } = data;

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Link href="/ssr/users" className="btn btn-text" style={{ paddingLeft: 8 }}>
          <IconArrowLeft size={16} />
          <span>Back to Users</span>
        </Link>
      </div>

      <section className="md-card" style={{ padding: 28, marginBottom: 24 }}>
        <div className="row-flex" style={{ flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <div className="row-flex">
            <div className="avatar avatar-lg" aria-hidden="true">
              {getInitials(user.name)}
            </div>
            <div>
              <h1 className="page-title" style={{ fontSize: '1.75rem', marginBottom: 2 }}>
                {user.name}
              </h1>
              <p className="page-subtitle">
                @{user.username} · {user.company.name}
              </p>
            </div>
          </div>
          <span className="badge badge-ssr">
            <IconServer size={14} />
            Dynamic SSR Route
          </span>
        </div>

        <div className="info-list">
          <div className="info-item">
            <div className="info-label">Email</div>
            <div className="info-value">{user.email.toLowerCase()}</div>
          </div>
          <div className="info-item">
            <div className="info-label">Phone</div>
            <div className="info-value">{user.phone}</div>
          </div>
          <div className="info-item">
            <div className="info-label">Website</div>
            <div className="info-value">{user.website}</div>
          </div>
          <div className="info-item">
            <div className="info-label">Location</div>
            <div className="info-value">
              {user.address.street}, {user.address.city}
            </div>
          </div>
        </div>
      </section>

      <div className="meta-bar">
        <span className="meta-item">
          <IconClock size={15} />
          <span>Rendered (UTC):</span>
          <strong className="mono">{renderedAt}</strong>
        </span>
        <span className="meta-item">
          <span>Parallel fetch latency:</span>
          <strong className="mono">{latencyMs} ms</strong>
        </span>
        <span className="meta-item">
          <span>Posts loaded:</span>
          <strong>{posts.length}</strong>
        </span>
      </div>

      <h2 className="section-heading" style={{ marginTop: 12 }}>
        Posts by {user.name.split(' ')[0]}
      </h2>
      <div className="card-grid">
        {posts.map((post) => (
          <article key={post.id} className="md-card md-card-tonal">
            <span className="badge badge-neutral mono" style={{ width: 'fit-content' }}>
              Post #{post.id}
            </span>
            <h3 className="md-card-title" style={{ textTransform: 'capitalize' }}>
              {post.title}
            </h3>
            <p className="md-card-body">{post.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
