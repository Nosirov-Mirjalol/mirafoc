"use client";

import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Canvas } from "./board/Canvas";
import { useBoardStore } from "@/store/boardStore";
import { MOCK_ELEMENTS } from "@/lib/mock-data/elements";

// MOCK_ELEMENTS are positioned/sized for a full board (can span 1000px+).
// The hero preview card is much smaller, so the whole Canvas is rendered at
// full size on an oversized inner surface and then scaled down with CSS
// transform to fit inside the visible window. This is independent of
// boardStore's zoomLevel/pan, so it can't be broken by other pages changing
// those values.
const PREVIEW_SCALE = 0.42;
// Inner surface size before scaling down (should comfortably contain the
// bounding box of MOCK_ELEMENTS).
const SURFACE_WIDTH = 1400;
const SURFACE_HEIGHT = 1100;

export default function HeroBoardPreview() {
  const setElements = useBoardStore((state) => state.setElements);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setElements(MOCK_ELEMENTS);
  }, [setElements]);

  return (
    <motion.div
      className="relative overflow-hidden py-10 rounded-[2rem] border border-surface-container-lowest bg-white/95 shadow-soft-lg ring-1 ring-surface-container"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {/* Browser Header */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-3 border-b border-surface-container-lowest bg-white/90 px-5 py-4 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
          <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
          <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        </div>

        <div className="whitespace-nowrap rounded-full border border-surface-container-lowest bg-surface-container px-3 py-1 text-[11px] font-semibold tracking-wide text-on-surface-variant sm:text-xs">
          app.mirafoc.com/board/focus
        </div>

        <div className="hidden items-center gap-2 rounded-full bg-surface-container px-3 py-1 text-xs font-semibold text-on-surface-variant sm:flex">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          Live updates
        </div>
      </div>

      {/* Canvas Container - fixed viewport window, overflow hidden so the
          oversized scaled surface never leaks outside the card */}
      <div className="relative h-[460px] overflow-hidden pt-16 sm:h-[540px]">
        <div
          className="absolute left-1/2 top-1/2"
          style={{
            width: SURFACE_WIDTH,
            height: SURFACE_HEIGHT,
            transform: `translate(-50%, -50%) scale(${PREVIEW_SCALE})`,
            transformOrigin: "center center",
          }}
        >
          <Canvas className="h-full w-full rounded-[1.75rem] bg-surface" />
        </div>
      </div>

      {/* Floating Status Bar - ikki qatorli grid:
          1-qator: Focus session (to'liq kenglikda)
          2-qator: Participants / Board status / Sync (3 ustunli, doim shu tartibda) */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-col gap-2 sm:gap-3">
        {/* Main Session Card - birinchi qator, to'liq kenglik */}
        <div className="min-w-0 rounded-2xl border border-surface-container-lowest bg-white/90 p-4 shadow-sm backdrop-blur-md dark:bg-surface/90 sm:p-5">
          <p className="truncate text-[10px] uppercase tracking-[0.2em] text-on-surface-variant sm:text-[11px]">
            Focus session
          </p>
          <p className="mt-1 truncate text-xs font-semibold text-on-background sm:mt-2 sm:text-sm">
            5 minutes remaining
          </p>
        </div>

        {/* Grid Stats - ikkinchi qator, har doim 3 ustun, matnlar kartaga sig'adigan qilib o'lchamlar moslashtirildi */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <div className="min-w-0 rounded-2xl border border-surface-container-lowest bg-white/90 p-3  text-center shadow-sm backdrop-blur-md dark:bg-surface/90 sm:p-5">
            <p className="truncate text-[9px] uppercase tracking-[0.15em] text-on-surface-variant sm:text-[11px] sm:tracking-[0.2em]">
              Participants
            </p>
            <p className="mt-1 truncate text-[11px] font-semibold text-on-background sm:mt-2 sm:text-sm">
              4 active
            </p>
          </div>

          <div className="min-w-0 rounded-2xl border border-surface-container-lowest bg-white/90 p-3  text-center shadow-sm backdrop-blur-md dark:bg-surface/90 sm:p-5">
            <p className="truncate text-[9px] uppercase tracking-[0.15em] text-on-surface-variant sm:text-[11px] sm:tracking-[0.2em]">
              Board status
            </p>
            <p className="mt-1 truncate text-[11px] font-semibold text-on-background sm:mt-2 sm:text-sm">
              No interruptions
            </p>
          </div>

          <div className="min-w-0 rounded-2xl border border-surface-container-lowest bg-white/90 p-3  text-center shadow-sm backdrop-blur-md dark:bg-surface/90 sm:p-5">
            <p className="truncate text-[9px] uppercase tracking-[0.15em] text-on-surface-variant sm:text-[11px] sm:tracking-[0.2em]">
              Sync
            </p>
            <p className="mt-1 truncate text-[11px] font-semibold text-on-background sm:mt-2 sm:text-sm">
              Live in 0.4s
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}