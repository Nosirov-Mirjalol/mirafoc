'use client';

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { BoardElement } from '@/lib/mock-data/elements';
import { useBoardStore } from '@/store/boardStore';
import { MOCK_USERS } from '@/lib/mock-data/users';

interface ElementProps {
  element: BoardElement;
  isSelected: boolean;
  onClick: () => void;
  isDarkMode?: boolean;
}

export function Element({ element, isSelected, onClick, isDarkMode = false }: ElementProps) {
  const user = MOCK_USERS.find((u) => u.id === element.createdBy);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const dragRef = useRef<HTMLDivElement>(null);
  const { updateElement, addToHistory } = useBoardStore();

  // Handle element dragging via the drag handle
  const handleDragStart = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDragging(true);
    setDragStart({
      x: e.clientX - element.x,
      y: e.clientY - element.y,
    });
  };

  const handleDragMove = (e: MouseEvent) => {
    if (!isDragging) return;
    updateElement(element.id, {
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    addToHistory();
  };

  // Use effect to handle mouse events
  React.useEffect(() => {
    if (!isDragging) return;

    window.addEventListener('mousemove', handleDragMove);
    window.addEventListener('mouseup', handleDragEnd);

    return () => {
      window.removeEventListener('mousemove', handleDragMove);
      window.removeEventListener('mouseup', handleDragEnd);
    };
  }, [isDragging, dragStart, element.id]);

  const renderContent = () => {
    switch (element.type) {
      case 'text':
        return (
          <div className="w-full h-full flex items-center justify-center p-4 text-center">
            <p
              className="text-xl font-semibold break-words"
              style={{
                color: isDarkMode ? '#f5f5f5' : '#1a1a1a',
              }}
            >
              {element.content}
            </p>
          </div>
        );

      case 'code':
        return (
          <div
            className="w-full h-full p-4 overflow-auto rounded-lg font-mono text-sm"
            style={{
              backgroundColor: isDarkMode ? '#0a0a0a' : '#1e1e1e',
              color: '#d4d4d4',
              lineHeight: '1.6',
            }}
          >
            <pre className="whitespace-pre-wrap break-words">{element.content}</pre>
          </div>
        );

      case 'rectangle':
        return (
          <div className="w-full h-full flex items-center justify-center p-4 text-center">
            <p
              className="text-lg font-semibold"
              style={{
                color: isDarkMode ? '#f5f5f5' : '#1a1a1a',
              }}
            >
              {element.content}
            </p>
          </div>
        );

      case 'circle':
        return (
          <div className="w-full h-full flex items-center justify-center p-4 text-center rounded-full">
            <p
              className="text-base font-semibold"
              style={{
                color: isDarkMode ? '#f5f5f5' : '#1a1a1a',
              }}
            >
              {element.content}
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  const getContainerClasses = () => {
    switch (element.type) {
      case 'rectangle':
        return 'rounded-lg';
      case 'circle':
        return 'rounded-full';
      default:
        return 'rounded-md';
    }
  };

  return (
    <motion.div
      className={`absolute cursor-move transition-all ${getContainerClasses()}`}
      style={{
        left: element.x,
        top: element.y,
        width: element.width,
        height: element.height,
        backgroundColor: isDarkMode ? '#2a2a2a' : '#ffffff',
        border: isSelected
          ? `3px solid ${element.color}`
          : `2px solid ${element.color}40`,
        boxShadow: isSelected
          ? `0 8px 24px ${element.color}40, inset 0 0 0 3px ${element.color}20`
          : `0 2px 8px rgba(0, 0, 0, 0.1)`,
        zIndex: isSelected ? 50 : element.zIndex || 1,
      }}
      onClick={onClick}
      whileHover={{
        boxShadow: `0 12px 32px ${element.color}50`,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {renderContent()}

      {/* Drag Handle - Larger circle for easy dragging */}
      {isSelected && (
        <motion.div
          ref={dragRef}
          className="absolute rounded-full cursor-grab active:cursor-grabbing transition-transform"
          style={{
            bottom: -16,
            right: -16,
            width: 32,
            height: 32,
            backgroundColor: element.color,
            boxShadow: `0 4px 12px ${element.color}60, inset 0 0 0 2px #ffffff`,
            border: '2px solid rgba(255, 255, 255, 0.8)',
          }}
          onMouseDown={handleDragStart}
          whileHover={{
            scale: 1.15,
            boxShadow: `0 8px 20px ${element.color}80, inset 0 0 0 2px #ffffff`,
          }}
          whileTap={{ scale: 0.95 }}
        />
      )}
    </motion.div>
  );
}
