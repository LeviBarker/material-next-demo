import Link from 'next/link';
import {
  IconArrowRight,
  IconArticle,
  IconBolt,
  IconCheckSquare,
  IconQuote,
  IconServer,
  IconUsers,
} from '@/components/Icons';

const SSR_ROUTES = [
  {
    href: '/ssr/users',
    title: 'Users Directory',
    endpoint: 'jsonplaceholder.typicode.com/users',
    description:
      'Rendered on the server on every request. HTML arrives pre-populated with user profiles, company info, and links to dynamic detail pages.',
    icon: IconUsers,
  },
  {
    href: '/ssr/posts',
    title: 'Recent Posts',
    endpoint: 'jsonplaceholder.typicode.com/posts?_limit=12',
    description:
      'Fetches the latest 12 posts server-side with cache disabled, reporting the exact server timestamp and API latency.',
    icon: IconArticle,
  },
];

const CLIENT_ROUTES = [
  {
    href: '/client/quotes',
    title: 'Random Quotes',
    endpoint: 'dummyjson.com/quotes/random',
    description:
      'Loads immediately with no API call. Click the button to fetch fresh quotes directly from the browser and build a session history.',
    icon: IconQuote,
  },
  {
    href: '/client/todos',
    title: 'Task Checklist',
    endpoint: 'jsonplaceholder.typicode.com/todos?_limit=15',
    description:
      'Starts empty until you trigger the fetch button. Includes filter chips and interactive completion toggles once loaded.',
    icon: IconCheckSquare,
  },
];

export default function HomePage() {
  return (
    <div>
      <section className="hero-surface">
        <span className="badge badge-neutral">Next.js App Router · Material Design 3</span>
        <h1 className="hero-title">Two rendering patterns, one clean interface.</h1>
        <p className="hero-description">
          Explore server-side rendered routes that fetch public API data on every
          request alongside client-rendered pages that load data on demand when
          you click a button.
        </p>
        <div className="hero-actions">
          <Link href="/ssr/users" className="btn btn-filled" id="hero-ssr-btn">
            <IconServer size={16} />
            <span>Explore SSR Routes</span>
          </Link>
          <Link
            href="/client/quotes"
            className="btn btn-tonal"
            id="hero-client-btn"
          >
            <IconBolt size={16} />
            <span>Try Client Fetch</span>
          </Link>
        </div>
      </section>

      <h2 className="section-heading">
        <IconServer size={18} />
        <span>Server-Side Rendered (SSR)</span>
      </h2>
      <div className="card-grid-2">
        {SSR_ROUTES.map((route) => {
          const Icon = route.icon;
          return (
            <Link
              key={route.href}
              href={route.href}
              className="md-card md-card-interactive"
            >
              <div className="row-flex" style={{ justifyContent: 'space-between' }}>
                <span className="badge badge-ssr">SSR · force-dynamic</span>
                <Icon size={18} />
              </div>
              <h3 className="md-card-title">{route.title}</h3>
              <p className="md-card-body">{route.description}</p>
              <div className="md-card-footer">
                <span className="mono">{route.endpoint}</span>
                <IconArrowRight size={16} />
              </div>
            </Link>
          );
        })}
      </div>

      <h2 className="section-heading">
        <IconBolt size={18} />
        <span>Client-Side Fetch (On Button Click)</span>
      </h2>
      <div className="card-grid-2">
        {CLIENT_ROUTES.map((route) => {
          const Icon = route.icon;
          return (
            <Link
              key={route.href}
              href={route.href}
              className="md-card md-card-interactive"
            >
              <div className="row-flex" style={{ justifyContent: 'space-between' }}>
                <span className="badge badge-client">Client · On Demand</span>
                <Icon size={18} />
              </div>
              <h3 className="md-card-title">{route.title}</h3>
              <p className="md-card-body">{route.description}</p>
              <div className="md-card-footer">
                <span className="mono">{route.endpoint}</span>
                <IconArrowRight size={16} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
