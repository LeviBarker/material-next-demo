'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  IconArticle,
  IconCheckSquare,
  IconLayers,
  IconQuote,
  IconUsers,
} from './Icons';

const NAV_ITEMS = [
  { href: '/', label: 'Overview', matchExact: true },
  { href: '/ssr/users', label: 'SSR Users', icon: IconUsers },
  { href: '/ssr/posts', label: 'SSR Posts', icon: IconArticle },
  { href: '/client/quotes', label: 'Fetch Quotes', icon: IconQuote },
  { href: '/client/todos', label: 'Fetch Tasks', icon: IconCheckSquare },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="app-shell">
      <header className="top-app-bar">
        <div className="top-app-bar-inner">
          <Link href="/" className="brand-link" id="nav-brand">
            <span className="brand-mark">
              <IconLayers size={20} />
            </span>
            <span>Material Pulse</span>
          </Link>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = item.matchExact
                ? pathname === item.href
                : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-pill${isActive ? ' active' : ''}`}
                >
                  {Icon && <Icon size={16} />}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="main-content">{children}</main>

      <footer className="app-footer">
        Material Pulse · Next.js App Router &amp; Material Design 3 · Powered by
        JSONPlaceholder &amp; DummyJSON
      </footer>
    </div>
  );
}
