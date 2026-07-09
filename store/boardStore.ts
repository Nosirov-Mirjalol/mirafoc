'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { BoardElement } from '@/lib/mock-data/elements';

/**
 * Global board state interface with all actions and state fields
 * Persisted to localStorage for durability across page refreshes
 */
export interface BoardState {
  // --- Zoom state ---
  /** Current zoom level (25-400%) */
  zoomLevel: number;
  /** Set zoom to exact level, clamped to 25-400 */
  setZoomLevel: (level: number) => void;
  /** Increment zoom by 10 */
  zoomIn: () => void;
  /** Decrement zoom by 10 */
  zoomOut: () => void;

  // --- Selection state ---
  /** Currently selected element ID, null if none */
  selectedElementId: string | null;
  /** Set the selected element (triggers deep focus highlight) */
  setSelectedElement: (id: string | null) => void;

  // --- Elements data ---
  /** All board elements */
  elements: BoardElement[];
  /** Replace entire elements array */
  setElements: (elements: BoardElement[]) => void;
  /** Add new element to board */
  addElement: (element: BoardElement) => void;
  /** Update element properties (with bailout optimization) */
  updateElement: (id: string, updates: Partial<BoardElement>) => void;
  /** Remove element from board */
  deleteElement: (id: string) => void;

  // --- Undo/Redo history ---
  /** Stack of element snapshots for undo/redo */
  history: BoardElement[][];
  /** Current position in history */
  historyIndex: number;
  /** Revert to previous history state */
  undo: () => void;
  /** Move forward in history */
  redo: () => void;
  /** Snapshot current elements state to history */
  addToHistory: () => void;

  // --- UI state ---
  /** Deep focus mode: dims non-selected elements */
  isDeepFocus: boolean;
  /** Toggle deep focus mode */
  toggleDeepFocus: () => void;

  // --- Canvas transform ---
  /** Pan X offset */
  panX: number;
  /** Pan Y offset */
  panY: number;
  /** Set pan position */
  setPan: (x: number, y: number) => void;
}

export const useBoardStore = create<BoardState>()(
  persist(
    (set, get) => ({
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
        // Bail out early if nothing actually changed (e.g. duplicate mousemove
        // events firing with identical coordinates) to avoid redundant renders
        // during a fast drag.
        const target = current.find((el) => el.id === id);
        if (!target) return;
        const changed = (Object.keys(updates) as (keyof BoardElement)[]).some(
          (key) => target[key] !== updates[key]
        );
        if (!changed) return;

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
    }),
    {
      name: 'board-store',
      version: 1,
      partialize: (state) => ({
        elements: state.elements,
        history: state.history,
        historyIndex: state.historyIndex,
        zoomLevel: state.zoomLevel,
        panX: state.panX,
        panY: state.panY,
      }),
    }
  )
);

// --- Selector helpers for optimized re-renders ---

/** Get only elements (prevents full store re-render) */
export const useBoardElements = () => useBoardStore((state) => state.elements);

/** Get only zoom level */
export const useBoardZoom = () => useBoardStore((state) => state.zoomLevel);

/** Get zoom controls (returns functions and zoom level) */
export const useBoardZoomControls = () => {
  const zoomLevel = useBoardStore((state) => state.zoomLevel);
  const zoomIn = useBoardStore((state) => state.zoomIn);
  const zoomOut = useBoardStore((state) => state.zoomOut);
  return { zoomLevel, zoomIn, zoomOut };
};

/** Get pan state */
export const useBoardPan = () => {
  const panX = useBoardStore((state) => state.panX);
  const panY = useBoardStore((state) => state.panY);
  const setPan = useBoardStore((state) => state.setPan);
  return { panX, panY, setPan };
};

/** Get selection state */
export const useBoardSelection = () => {
  const selectedElementId = useBoardStore((state) => state.selectedElementId);
  const setSelectedElement = useBoardStore((state) => state.setSelectedElement);
  return { selectedElementId, setSelectedElement };
};

/** Get element update actions */
export const useBoardElementActions = () => {
  const addElement = useBoardStore((state) => state.addElement);
  const updateElement = useBoardStore((state) => state.updateElement);
  const deleteElement = useBoardStore((state) => state.deleteElement);
  const setElements = useBoardStore((state) => state.setElements);
  return { addElement, updateElement, deleteElement, setElements };
};

/** Get history actions */
export const useBoardHistory = () => {
  const history = useBoardStore((state) => state.history);
  const historyIndex = useBoardStore((state) => state.historyIndex);
  const undo = useBoardStore((state) => state.undo);
  const redo = useBoardStore((state) => state.redo);
  const addToHistory = useBoardStore((state) => state.addToHistory);
  return { history, historyIndex, undo, redo, addToHistory };
};

/** Get deep focus state */
export const useBoardDeepFocus = () => {
  const isDeepFocus = useBoardStore((state) => state.isDeepFocus);
  const toggleDeepFocus = useBoardStore((state) => state.toggleDeepFocus);
  return { isDeepFocus, toggleDeepFocus };
};
export const useBoardCanvas = () => {
  const elements = useBoardStore((state) => state.elements);
  const selectedElementId = useBoardStore((state) => state.selectedElementId);
  const setSelectedElement = useBoardStore((state) => state.setSelectedElement);
  const zoomLevel = useBoardStore((state) => state.zoomLevel);
  const panX = useBoardStore((state) => state.panX);
  const panY = useBoardStore((state) => state.panY);
  const isDeepFocus = useBoardStore((state) => state.isDeepFocus);
  return { elements, selectedElementId, setSelectedElement, zoomLevel, panX, panY, isDeepFocus };

};