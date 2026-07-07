'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from './Canvas';
import { CreationToolbar } from './CreationToolbar';
import { CanvasControls } from './CanvasControls';
import { useBoardStore } from '@/store/boardStore';

interface BoardLayoutProps {
  isDarkMode?: boolean;
}

export function BoardLayout({ isDarkMode = false }: BoardLayoutProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const { panX, panY, setPan, undo, redo } = useBoardStore();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Undo: Ctrl+Z / Cmd+Z
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      }
      // Redo: Ctrl+Shift+Z / Cmd+Shift+Z
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && e.shiftKey) {
        e.preventDefault();
        redo();
      }
      // Redo: Ctrl+Y / Cmd+Y
      if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
        e.preventDefault();
        redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  // Mouse wheel zoom
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Only zoom if Ctrl/Cmd is held
      if (!e.ctrlKey && !e.metaKey) return;

      e.preventDefault();
      const { zoomLevel, setZoomLevel } = useBoardStore.getState();
      const delta = e.deltaY > 0 ? -10 : 10;
      setZoomLevel(zoomLevel + delta);
    };

    const canvas = canvasRef.current;
    if (canvas) {
      canvas.addEventListener('wheel', handleWheel, { passive: false });
      return () => canvas.removeEventListener('wheel', handleWheel);
    }
  }, []);

  // Canvas panning
  const handleMouseDown = (e: React.MouseEvent) => {
    // Only pan with middle mouse button
    if (e.button === 1) {
      setIsPanning(true);
      setPanStart({ x: e.clientX - panX, y: e.clientY - panY });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPanning) return;
    setPan(e.clientX - panStart.x, e.clientY - panStart.y);
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  return (
    <motion.div
      ref={canvasRef}
      className="w-full h-screen bg-white overflow-hidden"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Canvas isDarkMode={isDarkMode} />
      <CreationToolbar isDarkMode={isDarkMode} />
      <CanvasControls isDarkMode={isDarkMode} />

      {/* Keyboard shortcuts help tooltip */}
      <motion.div
        className="fixed top-4 left-4 text-xs rounded-lg p-3 shadow-lg z-30"
        style={{
          backgroundColor: isDarkMode ? 'rgba(26, 26, 26, 0.9)' : 'rgba(255, 255, 255, 0.9)',
          color: isDarkMode ? '#fff' : '#000',
          backdropFilter: 'blur(8px)',
          border: isDarkMode ? '1px solid #333' : '1px solid #e0e0e0',
        }}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="font-semibold mb-2">Keyboard Shortcuts</div>
        <div className="space-y-1 text-xs opacity-75">
          <div>⌘/Ctrl + Z: Undo</div>
          <div>⌘/Ctrl + Shift + Z: Redo</div>
          <div>⌘/Ctrl + Scroll: Zoom</div>
          <div>Middle Mouse / Space: Pan</div>
        </div>
      </motion.div>
    </motion.div>
  );
}
