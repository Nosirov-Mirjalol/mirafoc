'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useBoardStore } from '@/store/boardStore';
import { Element } from './Element';
import { ActivityIndicator } from './ActivityIndicator';
import { MOCK_USERS } from '@/lib/mock-data/users';

interface CanvasProps {
  isDarkMode?: boolean;
  className?: string;
}

export function Canvas({ isDarkMode = false, className }: CanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const {
    elements,
    selectedElementId,
    setSelectedElement,
    zoomLevel,
    panX,
    panY,
    isDeepFocus,
  } = useBoardStore();

  const gridSize = 30;
  const scale = zoomLevel / 100;

  const editingUsers = MOCK_USERS.filter((u) => u.isEditing && u.editingElementId);

  return (
    <motion.div
      ref={canvasRef}
      className={`${className ?? ""} relative overflow-hidden`}
      style={{
        backgroundColor: isDeepFocus
          ? isDarkMode
            ? '#0a0a0a'
            : '#1a1a1a'
          : isDarkMode
          ? '#0f0f0f'
          : '#f8f9fa',
      }}
      animate={{
        backgroundColor: isDeepFocus
          ? isDarkMode
            ? '#0a0a0a'
            : '#1a1a1a'
          : isDarkMode
          ? '#0f0f0f'
          : '#f8f9fa',
      }}
      transition={{ duration: 0.3 }}
    >
      {/* Grid Background */}
      {!isDeepFocus && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(0deg, ${isDarkMode ? '#1a1a1a' : '#e0e0e0'} 1px, transparent 1px),
              linear-gradient(90deg, ${isDarkMode ? '#1a1a1a' : '#e0e0e0'} 1px, transparent 1px)
            `,
            backgroundSize: `${gridSize}px ${gridSize}px`,
            backgroundPosition: `${panX % gridSize}px ${panY % gridSize}px`,
            opacity: 0.5,
          }}
        />
      )}

      {/* Canvas container with zoom and pan */}
      <div
        className="absolute"
        style={{
          transform: `translate(${panX}px, ${panY}px) scale(${scale})`,
          transformOrigin: '0 0',
        }}
      >
        {/* Elements */}
        {elements.map((element) => (
          <motion.div
            key={element.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: isDeepFocus && selectedElementId !== element.id ? 0.2 : 1,
              scale: 1,
            }}
            // This wrapper only ever animates opacity/scale on
            // select/deep-focus changes — never position — so its spring
            // transition can never fight with the card's own drag transform.
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <Element
              element={element}
              isSelected={selectedElementId === element.id}
              onClick={() => setSelectedElement(element.id)}
              isDarkMode={isDarkMode}
            />
          </motion.div>
        ))}

        {/* Activity Indicators */}
        {editingUsers.map((user) => {
          const element = elements.find((el) => el.id === user.editingElementId);
          if (!element) return null;

          return (
            <motion.div
              key={user.id}
              initial={{ opacity: 0 }}
              animate={{
                opacity: isDeepFocus ? 0.2 : 1,
              }}
              transition={{ duration: 0.3 }}
            >
              <ActivityIndicator
                userId={user.id}
                userName={user.name}
                color={user.color}
                elementId={element.id}
                x={element.x}
                y={element.y}
                width={element.width}
                height={element.height}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Deep Focus Overlay */}
      {isDeepFocus && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 0.3 }}
          style={{
            backgroundColor: '#000000',
          }}
        />
      )}
    </motion.div>
  );
}