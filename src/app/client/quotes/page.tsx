import type { Metadata } from 'next';
import { QuotesClient } from '@/components/QuotesClient';

export const metadata: Metadata = {
  title: 'Client Fetch — Random Quotes',
  description: 'Fetch random quotes on demand from the browser using a Material Design button.',
};

export default function ClientQuotesPage() {
  return <QuotesClient />;
}
