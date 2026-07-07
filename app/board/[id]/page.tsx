'use client';

import { useEffect } from 'react';
import { BoardLayout } from '@/app/components/board/BoardLayout';
import { useBoardStore } from '@/store/boardStore';
import { MOCK_ELEMENTS } from '@/lib/mock-data/elements';

interface BoardPageProps {
  params: {
    id: string;
  };
}

export default function BoardPage({ params }: BoardPageProps) {
  const { setElements } = useBoardStore();

  // Initialize with mock data on mount
  useEffect(() => {
    setElements(MOCK_ELEMENTS);
  }, [setElements]);

  return <BoardLayout isDarkMode={false} />;
}
