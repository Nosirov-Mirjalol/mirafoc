"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutGrid, Table2, Plus } from "lucide-react";
import BoardCard, { type Board } from "@/app/components/BoardCard";
import EmptyState from "@/app/components/EmptyState";
import Navbar from "@/app/components/Navbar";
import Button from "@/app/components/Button";
import BoardLimitModal from "@/app/components/BoardLimitModal";

const boards: Board[] = [
  {
    id: "board-1",
    title: "Project Alpha",
    updatedAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    colorVariant: "primary",
  },
  {
    id: "board-2",
    title: "Product Roadmap",
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    colorVariant: "secondary",
  },
  {
    id: "board-3",
    title: "Brainstorming Session",
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 27).toISOString(),
    colorVariant: "tertiary",
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const [isLimitOpen, setIsLimitOpen] = useState(false);
  const hasReachedBoardLimit = boards.length >= 2;

  const handleCreateBoard = () => {
    if (hasReachedBoardLimit) {
      setIsLimitOpen(true);
      return;
    }

    router.push("/dashboard/new");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar userName="Aziz" />

      <main className="mx-auto flex max-w-[1200px] flex-col gap-8 px-4 py-8 md:px-8">
        <div className="grid gap-8 xl:grid-cols-[2fr_1fr]">
          <section className="rounded-xl bg-surface-container-lowest p-8 shadow-soft">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h1 className="font-headline-md text-headline-md text-primary">Your Boards</h1>
                <p className="mt-2 max-w-xl font-label-sm text-label-sm text-outline">
                  Keep your focus in one place. Open any board to continue the session.
                </p>
              </div>
              <div className="hidden md:block">
                <Button variant="solid" onClick={handleCreateBoard}>
                  <Plus className="h-4 w-4" />
                  Create New Board
                </Button>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              {boards.length === 0 ? (
                <EmptyState
                  title="Hali board yaratmadingiz"
                  description="Fokusga to'liq kirish uchun birinchi boardni yarating."
                  buttonText="Create your first board"
                  buttonHref="/dashboard/new"
                />
              ) : (
                boards.map((board) => (
                  <BoardCard
                    key={board.id}
                    title={board.title}
                    updatedAt={board.updatedAt}
                    href={`/dashboard/boards/${board.id}`}
                    icon={board.colorVariant === "secondary" ? Table2 : LayoutGrid}
                    colorVariant={board.colorVariant}
                  />
                ))
              )}
            </div>

            <div className="mt-8 block md:hidden">
              <Button
                variant="solid"
                className="w-full justify-center"
                onClick={handleCreateBoard}
              >
                <Plus className="h-4 w-4" />
                Create New Board
              </Button>
            </div>
          </section>

          <aside className="rounded-xl bg-surface-container-lowest p-8 shadow-soft">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-label-md text-label-md text-on-surface">Today’s Focus</p>
                <h2 className="mt-3 font-headline-md text-headline-md text-primary">
                  2h 15m focused
                </h2>
              </div>
            </div>

            <div className="mt-8 space-y-5">
              <div className="rounded-3xl bg-surface p-4">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <p className="font-label-sm text-label-sm text-outline">Focus session progress</p>
                  <span className="font-label-sm text-label-sm text-on-surface">65%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-surface-container-low">
                  <div className="h-full w-[65%] rounded-full bg-primary" />
                </div>
              </div>

              <div className="rounded-3xl border border-surface-container-high bg-surface p-5">
                <p className="font-label-sm text-label-sm text-outline">Next goal</p>
                <p className="mt-2 font-label-md text-label-md text-on-surface">
                  Finish the weekly planning board and start the design sprint.
                </p>
              </div>

              <Button variant="ghost" className="w-full justify-center">
                Start a Focus Session
              </Button>
            </div>
          </aside>
        </div>
      </main>
      <BoardLimitModal open={isLimitOpen} onClose={() => setIsLimitOpen(false)} />
    </div>
  );
}
