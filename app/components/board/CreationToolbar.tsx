'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useBoardElementActions, useBoardElements } from '@/store/boardStore';
import { BoardElement } from '@/lib/mock-data/elements';
import { USER_COLORS } from '@/lib/mock-data/users';

const ELEMENT_TEMPLATES = [
  {
    type: 'text',
    label: 'Text Note',
    icon: '📝',
    template: {
      width: 300,
      height: 100,
      content: 'Click to edit text',
    },
  },
  {
    type: 'code',
    label: 'Code Block',
    icon: '💻',
    template: {
      width: 500,
      height: 250,
      content: '// Write your code here\nconst example = () => {};',
    },
  },
  {
    type: 'rectangle',
    label: 'Rectangle',
    icon: '📦',
    template: {
      width: 200,
      height: 150,
      content: 'Rectangle',
    },
  },
  {
    type: 'circle',
    label: 'Circle',
    icon: '⭕',
    template: {
      width: 120,
      height: 120,
      content: 'Circle',
    },
  },
];

interface CreationToolbarProps {
  isDarkMode?: boolean;
}

export function CreationToolbar({ isDarkMode = false }: CreationToolbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { addElement } = useBoardElementActions();
  const elements = useBoardElements();

  const handleAddElement = (type: string) => {
    const template = ELEMENT_TEMPLATES.find((t) => t.type === type);
    if (!template) return;

    const randomX = Math.random() * 800 + 200;
    const randomY = Math.random() * 400 + 150;
    const randomColor = USER_COLORS[Math.floor(Math.random() * USER_COLORS.length)];

    const newElement: BoardElement = {
      id: `elem-${Date.now()}`,
      type: type as any,
      x: randomX,
      y: randomY,
      ...template.template,
      createdBy: '1', // Current user
      color: randomColor,
      zIndex: elements.length + 1,
    };

    addElement(newElement);
    setIsOpen(false);
  };

  return (
    <motion.div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute bottom-20 left-1/2 transform -translate-x-1/2 rounded-2xl shadow-2xl p-4 flex gap-3"
            style={{
              backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
              border: isDarkMode ? '1px solid #333' : '1px solid #e0e0e0',
            }}
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {ELEMENT_TEMPLATES.map((template) => (
              <motion.button
                key={template.type}
                onClick={() => handleAddElement(template.type)}
                className="flex flex-col items-center gap-2 px-4 py-3 rounded-lg transition-colors"
                style={{
                  backgroundColor: isDarkMode ? '#2a2a2a' : '#f5f5f5',
                  color: isDarkMode ? '#fff' : '#000',
                }}
                whileHover={{
                  backgroundColor: isDarkMode ? '#333' : '#ebebeb',
                  scale: 1.05,
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl">{template.icon}</span>
                <span className="text-xs font-medium">{template.label}</span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all"
        style={{
          backgroundColor: '#4ECDC4',
          color: '#ffffff',
        }}
        whileHover={{
          scale: 1.1,
          boxShadow: '0 8px 24px rgba(78, 205, 196, 0.4)',
        }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div animate={{ rotate: isOpen ? 45 : 0 }}>
          <Plus size={28} />
        </motion.div>
      </motion.button>
    </motion.div>
  );
}
