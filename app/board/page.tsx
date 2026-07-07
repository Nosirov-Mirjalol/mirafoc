'use client';

import { redirect } from 'next/navigation';

export default function BoardsPage() {
  // Redirect to the first board by default
  redirect('/board/1');
}
