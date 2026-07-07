'use client';

import { motion } from 'framer-motion';
import { Plus, Minus, RotateCcw, RotateCw, Focus, X } from 'lucide-react';
import { useBoardStore } from '@/store/boardStore';

interface CanvasControlsProps {
  isDarkMode?: boolean;
}

export function CanvasControls({ isDarkMode = false }: CanvasControlsProps) {
  const { zoomLevel, zoomIn, zoomOut, undo, redo, isDeepFocus, toggleDeepFocus, history, historyIndex } =
    useBoardStore();

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  const controlButtonClass = (disabled?: boolean) => `
    w-12 h-12 rounded-full flex items-center justify-center transition-all
    ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:scale-110 active:scale-95'}
  `;

  return (
    <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-4">
      {/* Zoom Controls */}
      <motion.div
        className="rounded-2xl shadow-lg p-3 flex flex-col gap-2"
        style={{
          backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
          border: isDarkMode ? '1px solid #333' : '1px solid #e0e0e0',
        }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
      >
        <motion.button
          onClick={zoomIn}
          className={controlButtonClass()}
          style={{
            backgroundColor: isDarkMode ? '#2a2a2a' : '#f5f5f5',
            color: isDarkMode ? '#fff' : '#000',
          }}
          whileHover={{ backgroundColor: isDarkMode ? '#333' : '#ebebeb' }}
          whileTap={{ scale: 0.9 }}
        >
          <Plus size={20} />
        </motion.button>

        <div
          className="text-center text-sm font-semibold min-w-max px-2 py-1 rounded"
          style={{
            backgroundColor: isDarkMode ? '#2a2a2a' : '#f5f5f5',
            color: isDarkMode ? '#fff' : '#000',
          }}
        >
          {zoomLevel}%
        </div>

        <motion.button
          onClick={zoomOut}
          className={controlButtonClass()}
          style={{
            backgroundColor: isDarkMode ? '#2a2a2a' : '#f5f5f5',
            color: isDarkMode ? '#fff' : '#000',
          }}
          whileHover={{ backgroundColor: isDarkMode ? '#333' : '#ebebeb' }}
          whileTap={{ scale: 0.9 }}
        >
          <Minus size={20} />
        </motion.button>
      </motion.div>

      {/* History Controls */}
      <motion.div
        className="rounded-2xl shadow-lg p-3 flex flex-col gap-2"
        style={{
          backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
          border: isDarkMode ? '1px solid #333' : '1px solid #e0e0e0',
        }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <motion.button
          onClick={undo}
          disabled={!canUndo}
          className={controlButtonClass(!canUndo)}
          style={{
            backgroundColor: isDarkMode ? '#2a2a2a' : '#f5f5f5',
            color: isDarkMode ? '#fff' : '#000',
          }}
          whileHover={!canUndo ? {} : { backgroundColor: isDarkMode ? '#333' : '#ebebeb' }}
          whileTap={!canUndo ? {} : { scale: 0.9 }}
        >
          <RotateCcw size={20} />
        </motion.button>

        <motion.button
          onClick={redo}
          disabled={!canRedo}
          className={controlButtonClass(!canRedo)}
          style={{
            backgroundColor: isDarkMode ? '#2a2a2a' : '#f5f5f5',
            color: isDarkMode ? '#fff' : '#000',
          }}
          whileHover={!canRedo ? {} : { backgroundColor: isDarkMode ? '#333' : '#ebebeb' }}
          whileTap={!canRedo ? {} : { scale: 0.9 }}
        >
          <RotateCw size={20} />
        </motion.button>
      </motion.div>

      {/* Deep Focus Toggle */}
      <motion.button
        onClick={toggleDeepFocus}
        className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all ${controlButtonClass()}`}
        style={{
          backgroundColor: isDeepFocus ? '#FF6B6B' : isDarkMode ? '#2a2a2a' : '#f5f5f5',
          color: isDeepFocus ? '#ffffff' : isDarkMode ? '#fff' : '#000',
          border: isDeepFocus ? `2px solid #FF6B6B` : 'none',
        }}
        whileHover={{
          scale: 1.1,
          boxShadow: isDeepFocus ? '0 8px 24px rgba(255, 107, 107, 0.4)' : '0 2px 8px rgba(0, 0, 0, 0.1)',
        }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
      >
        {isDeepFocus ? <X size={20} /> : <Focus size={20} />}
      </motion.button>
    </div>
  );
}
