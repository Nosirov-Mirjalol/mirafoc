'use client';

import { motion } from 'framer-motion';

interface ActivityIndicatorProps {
  userId: string;
  userName: string;
  color: string;
  elementId: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export function ActivityIndicator({
  userId,
  userName,
  color,
  elementId,
  x,
  y,
  width,
  height,
}: ActivityIndicatorProps) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: 0,
        top: 0,
        // Same translate3d approach as Element.tsx, driven by the same
        // element.x / element.y values — this is what keeps the badge and
        // the card perfectly locked together during a drag. Using left/top
        // here (a different transform system than the card) was the root
        // cause of the two moving at visibly different speeds.
        transform: `translate3d(${x}px, ${y}px, 0)`,
        width,
        height,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      // No spring/duration here for position — position comes purely from
      // the transform above and updates in perfect lockstep with the
      // element's own x/y on every render, every frame.
      transition={{ duration: 0.15 }}
    >
      {/* Border highlight */}
      <div
        className="absolute inset-0 rounded-lg pointer-events-none"
        style={{
          border: `3px solid ${color}`,
          boxShadow: `0 0 12px ${color}40`,
        }}
      />

      {/* User badge */}
      <motion.div
        className="absolute -top-8 left-0 px-3 py-1.5 rounded-full text-white text-sm font-medium whitespace-nowrap"
        style={{
          backgroundColor: color,
          boxShadow: `0 2px 8px ${color}60`,
        }}
        animate={{
          y: [0, -4, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block w-2 h-2 rounded-full bg-white animate-pulse" />
          {userName} is editing...
        </span>
      </motion.div>
    </motion.div>
  );
}