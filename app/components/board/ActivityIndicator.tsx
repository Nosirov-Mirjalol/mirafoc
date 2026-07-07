'use client';

import { AnimatePresence, motion } from 'framer-motion';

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
        left: x,
        top: y,
        width,
        height,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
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
