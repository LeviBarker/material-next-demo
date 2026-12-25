import type { Metadata } from 'next';
import { Roboto, Roboto_Mono } from 'next/font/google';
import { AppShell } from '@/components/AppShell';
import './globals.css';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto',
});

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-roboto-mono',
});

export const metadata: Metadata = {
  title: {
    default: 'Material Pulse — Next.js SSR & Client Fetch Demo',
    template: '%s | Material Pulse',
  },
  description:
    'A clean Material Design 3 Next.js App Router demo contrasting server-side rendered routes with button-triggered client-side fetches.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} ${robotoMono.variable}`}>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
