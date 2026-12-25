import type { Metadata } from 'next';
import { TodosClient } from '@/components/TodosClient';

export const metadata: Metadata = {
  title: 'Client Fetch — Task Checklist',
  description: 'Load and filter a task checklist from JSONPlaceholder on button click.',
};

export default function ClientTodosPage() {
  return <TodosClient />;
}
