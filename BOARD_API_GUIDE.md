# Focuro Board - Developer API Guide

## Quick Start for Developers

### Using the Zustand Store

```typescript
import { useBoardStore } from '@/store/boardStore';

export function MyComponent() {
  const { 
    elements, 
    selectedElementId, 
    zoomLevel, 
    isDeepFocus,
    addElement,
    updateElement,
    deleteElement,
    zoomIn,
    zoomOut,
    toggleDeepFocus,
  } = useBoardStore();

  // Your component code...
}
```

## Store API Reference

### Zoom Management
```typescript
// Get current zoom level
const { zoomLevel } = useBoardStore();

// Set zoom to specific level
useBoardStore.setState({ zoomLevel: 150 });
// Or use the action:
const { setZoomLevel } = useBoardStore();
setZoomLevel(150); // 25-400 range

// Increment zoom
const { zoomIn } = useBoardStore();
zoomIn(); // Adds 10%

// Decrement zoom
const { zoomOut } = useBoardStore();
zoomOut(); // Subtracts 10%
```

### Element Management
```typescript
const { elements, addElement, updateElement, deleteElement } = useBoardStore();

// Add new element
const newElement = {
  id: 'elem-unique-id',
  type: 'text' as const,
  x: 100,
  y: 200,
  width: 300,
  height: 100,
  content: 'Your text here',
  createdBy: '1', // User ID
  color: '#FF6B6B', // From USER_COLORS palette
  zIndex: 5,
};
addElement(newElement);

// Update existing element
updateElement('elem-unique-id', {
  x: 150,
  y: 250,
  content: 'Updated text',
});

// Delete element
deleteElement('elem-unique-id');

// Set all elements
useBoardStore.setState({ 
  elements: newElementsArray 
});
```

### Selection Management
```typescript
const { selectedElementId, setSelectedElement } = useBoardStore();

// Select an element
setSelectedElement('elem-1');

// Clear selection
setSelectedElement(null);

// Get selected element
const selected = useBoardStore.getState().elements.find(
  el => el.id === selectedElementId
);
```

### History (Undo/Redo)
```typescript
const { history, historyIndex, undo, redo, addToHistory } = useBoardStore();

// Undo last change
undo();

// Redo last undone change
redo();

// Manually add current state to history
addToHistory();

// Check if undo/redo available
const canUndo = historyIndex > 0;
const canRedo = historyIndex < history.length - 1;
```

### Deep Focus Mode
```typescript
const { isDeepFocus, toggleDeepFocus } = useBoardStore();

// Toggle deep focus on/off
toggleDeepFocus();

// Set specific state
useBoardStore.setState({ isDeepFocus: true });
```

### Canvas Panning
```typescript
const { panX, panY, setPan } = useBoardStore();

// Set pan position
setPan(100, 200); // x, y offsets

// Get current pan position
const { panX, panY } = useBoardStore();
```

## Element Type Definitions

```typescript
type ElementType = 'text' | 'code' | 'rectangle' | 'circle';

interface BoardElement {
  id: string;
  type: ElementType;
  x: number;           // X position on canvas
  y: number;           // Y position on canvas
  width: number;       // Element width
  height: number;      // Element height
  content: string;     // Text/code content
  createdBy: string;   // User ID who created it
  color: string;       // Hex color (user's color)
  rotation?: number;   // Optional rotation (not implemented yet)
  zIndex?: number;     // Stack order
}
```

## Creating Custom Elements

### Example: Adding a Custom Shape
```typescript
// In CreationToolbar.tsx, add to ELEMENT_TEMPLATES:
{
  type: 'triangle',
  label: 'Triangle',
  icon: '▲',
  template: {
    width: 150,
    height: 150,
    content: 'Triangle',
  },
}

// In Element.tsx, add to renderContent():
case 'triangle':
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div style={{
        width: 0,
        height: 0,
        borderLeft: `${element.width / 2}px solid transparent`,
        borderRight: `${element.width / 2}px solid transparent`,
        borderBottom: `${element.height}px solid ${element.color}`,
      }} />
    </div>
  );
```

## Integration with Backend

### Example: Loading Board Data from API
```typescript
'use client';

import { useEffect } from 'react';
import { useBoardStore } from '@/store/boardStore';

export default function BoardPage({ params }: { params: { id: string } }) {
  const { setElements, addToHistory } = useBoardStore();

  useEffect(() => {
    async function loadBoard() {
      try {
        const response = await fetch(`/api/boards/${params.id}`);
        const data = await response.json();
        
        // Initialize with server data
        setElements(data.elements);
        addToHistory();
      } catch (error) {
        console.error('Failed to load board:', error);
      }
    }

    loadBoard();
  }, [params.id, setElements, addToHistory]);

  return <BoardLayout isDarkMode={false} />;
}
```

### Example: Syncing Changes to Backend
```typescript
import { useEffect } from 'react';
import { useBoardStore } from '@/store/boardStore';

export function BoardSync({ boardId }: { boardId: string }) {
  const { elements } = useBoardStore();

  useEffect(() => {
    // Debounce save to avoid too many requests
    const timer = setTimeout(async () => {
      try {
        await fetch(`/api/boards/${boardId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ elements }),
        });
      } catch (error) {
        console.error('Failed to save board:', error);
      }
    }, 1000); // Wait 1s after last change before saving

    return () => clearTimeout(timer);
  }, [elements, boardId]);

  return null;
}

// Usage in BoardLayout:
// <BoardSync boardId={boardId} />
```

### Example: Real-time Collaboration with Supabase
```typescript
import { useEffect } from 'react';
import { useBoardStore } from '@/store/boardStore';
import { createClient } from '@/lib/supabase/client';

export function CollaborationSync({ boardId }: { boardId: string }) {
  const { updateElement, elements } = useBoardStore();
  const supabase = createClient();

  useEffect(() => {
    // Subscribe to element updates
    const channel = supabase
      .channel(`board:${boardId}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'board_elements',
          filter: `board_id=eq.${boardId}`,
        },
        (payload) => {
          const updatedElement = payload.new;
          updateElement(updatedElement.id, updatedElement);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [boardId, updateElement]);

  return null;
}
```

## Component Props Reference

### Canvas Component
```typescript
interface CanvasProps {
  isDarkMode?: boolean; // Toggle dark/light theme
}

<Canvas isDarkMode={false} />
```

### Element Component
```typescript
interface ElementProps {
  element: BoardElement;
  isSelected: boolean;
  onClick: () => void;
  isDarkMode?: boolean;
}

<Element 
  element={element}
  isSelected={selectedElementId === element.id}
  onClick={() => setSelectedElement(element.id)}
  isDarkMode={false}
/>
```

### ActivityIndicator Component
```typescript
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

<ActivityIndicator
  userId="1"
  userName="Mirjalol"
  color="#FF6B6B"
  elementId="elem-1"
  x={100}
  y={200}
  width={300}
  height={100}
/>
```

### CreationToolbar Component
```typescript
interface CreationToolbarProps {
  isDarkMode?: boolean;
}

<CreationToolbar isDarkMode={false} />
```

### CanvasControls Component
```typescript
interface CanvasControlsProps {
  isDarkMode?: boolean;
}

<CanvasControls isDarkMode={false} />
```

## Common Tasks

### Task: Add keyboard shortcut for new feature
```typescript
// In BoardLayout.tsx, add to handleKeyDown:
if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
  e.preventDefault();
  // Your action here
}
```

### Task: Make element draggable
```typescript
// In Element.tsx, add state and handlers:
const [isDragging, setIsDragging] = useState(false);
const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

const handleMouseDown = (e: React.MouseEvent) => {
  setIsDragging(true);
  setDragOffset({
    x: e.clientX - element.x,
    y: e.clientY - element.y,
  });
};

const handleMouseMove = (e: React.MouseEvent) => {
  if (isDragging) {
    updateElement(element.id, {
      x: e.clientX - dragOffset.x,
      y: e.clientY - dragOffset.y,
    });
  }
};

const handleMouseUp = () => {
  setIsDragging(false);
  addToHistory(); // Save state after drag
};
```

### Task: Add element resizing
```typescript
// In Element.tsx, update the resize handle:
const handleResizeMouseDown = (e: React.MouseEvent) => {
  e.stopPropagation();
  const startX = e.clientX;
  const startY = e.clientY;
  const startWidth = element.width;
  const startHeight = element.height;

  const handleMouseMove = (e: MouseEvent) => {
    updateElement(element.id, {
      width: Math.max(50, startWidth + (e.clientX - startX)),
      height: Math.max(50, startHeight + (e.clientY - startY)),
    });
  };

  const handleMouseUp = () => {
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mouseup', handleMouseUp);
    addToHistory();
  };

  window.addEventListener('mousemove', handleMouseMove);
  window.addEventListener('mouseup', handleMouseUp);
};
```

## Debugging

### Log all state
```typescript
import { useBoardStore } from '@/store/boardStore';

const state = useBoardStore.getState();
console.log('Current Board State:', state);
```

### Monitor state changes
```typescript
import { useBoardStore } from '@/store/boardStore';

useBoardStore.subscribe(
  (state) => state.elements,
  (elements) => console.log('Elements changed:', elements)
);
```

### View Redux DevTools Integration
```typescript
// Add to boardStore.ts for debugging:
import { devtools } from 'zustand/middleware';

export const useBoardStore = create<BoardState>()(
  devtools((set, get) => ({
    // ... store definition
  }), { name: 'BoardStore' })
);
```

---

**Happy coding! 🚀**
