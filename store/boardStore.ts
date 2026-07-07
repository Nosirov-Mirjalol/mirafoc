'use client';

import { create } from 'zustand';
import { BoardElement } from '@/lib/mock-data/elements';

export interface BoardState {
  // Zoom state
  zoomLevel: number;
  setZoomLevel: (level: number) => void;
  zoomIn: () => void;
  zoomOut: () => void;

  // Selection state
  selectedElementId: string | null;
  setSelectedElement: (id: string | null) => void;

  // Elements state
  elements: BoardElement[];
  setElements: (elements: BoardElement[]) => void;
  addElement: (element: BoardElement) => void;
  updateElement: (id: string, updates: Partial<BoardElement>) => void;
  deleteElement: (id: string) => void;

  // History (Undo/Redo)
  history: BoardElement[][];
  historyIndex: number;
  undo: () => void;
  redo: () => void;
  addToHistory: () => void;

  // Deep Focus mode
  isDeepFocus: boolean;
  toggleDeepFocus: () => void;

  // Canvas panning
  panX: number;
  panY: number;
  setPan: (x: number, y: number) => void;
}

export const useBoardStore = create<BoardState>((set, get) => ({
  // Zoom
  zoomLevel: 100,
  setZoomLevel: (level) => set({ zoomLevel: Math.max(25, Math.min(400, level)) }),
  zoomIn: () => {
    const current = get().zoomLevel;
    set({ zoomLevel: Math.min(400, current + 10) });
  },
  zoomOut: () => {
    const current = get().zoomLevel;
    set({ zoomLevel: Math.max(25, current - 10) });
  },

  // Selection
  selectedElementId: null,
  setSelectedElement: (id) => set({ selectedElementId: id }),

  // Elements
  elements: [],
  setElements: (elements) => {
    set({ elements });
    get().addToHistory();
  },
  addElement: (element) => {
    const current = get().elements;
    set({ elements: [...current, element] });
    get().addToHistory();
  },
  updateElement: (id, updates) => {
    const current = get().elements;
    set({
      elements: current.map((el) => (el.id === id ? { ...el, ...updates } : el)),
    });
  },
  deleteElement: (id) => {
    const current = get().elements;
    set({ elements: current.filter((el) => el.id !== id) });
    get().addToHistory();
  },

  // History
  history: [],
  historyIndex: -1,
  addToHistory: () => {
    const state = get();
    const newHistory = state.history.slice(0, state.historyIndex + 1);
    newHistory.push([...state.elements]);
    set({
      history: newHistory,
      historyIndex: newHistory.length - 1,
    });
  },
  undo: () => {
    const state = get();
    if (state.historyIndex > 0) {
      const newIndex = state.historyIndex - 1;
      set({
        historyIndex: newIndex,
        elements: [...state.history[newIndex]],
      });
    }
  },
  redo: () => {
    const state = get();
    if (state.historyIndex < state.history.length - 1) {
      const newIndex = state.historyIndex + 1;
      set({
        historyIndex: newIndex,
        elements: [...state.history[newIndex]],
      });
    }
  },

  // Deep Focus
  isDeepFocus: false,
  toggleDeepFocus: () => set((state) => ({ isDeepFocus: !state.isDeepFocus })),

  // Pan
  panX: 0,
  panY: 0,
  setPan: (x, y) => set({ panX: x, panY: y }),
}));
