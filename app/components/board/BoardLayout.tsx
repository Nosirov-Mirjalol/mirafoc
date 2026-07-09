  'use client';

  import { useEffect, useRef, useState } from 'react';
  import { motion } from 'framer-motion';
  import { Canvas } from './Canvas';
  import { CreationToolbar } from './CreationToolbar';
  import { CanvasControls } from './CanvasControls';
  import { useBoardStore, useBoardPan, useBoardHistory, useBoardElements, useBoardZoom } from '@/store/boardStore';

  interface BoardLayoutProps {
    isDarkMode?: boolean;
  }

  export function BoardLayout({ isDarkMode = false }: BoardLayoutProps) {
    const canvasRef = useRef<HTMLDivElement>(null);
    const [isPanning, setIsPanning] = useState(false);
    const [panStart, setPanStart] = useState({ x: 0, y: 0 });
    const hasCenteredRef = useRef(false);
    
    const { panX, panY, setPan } = useBoardPan();
    const { undo, redo } = useBoardHistory();
    const elements = useBoardElements();
    const zoomLevel = useBoardZoom();

    // Center the board on first load: find the bounding box of all elements
    // and pan so that box's center lands in the middle of the viewport.
    // Runs once, after elements are populated (BoardPage sets them on mount),
    // and never again — once the user drags/pans, their position is theirs.
    useEffect(() => {
      if (hasCenteredRef.current) return;
      if (elements.length === 0) return;

      const scale = zoomLevel / 100;
      const minX = Math.min(...elements.map((el) => el.x));
      const maxX = Math.max(...elements.map((el) => el.x + el.width));
      const minY = Math.min(...elements.map((el) => el.y));
      const maxY = Math.max(...elements.map((el) => el.y + el.height));

      const contentCenterX = (minX + maxX) / 2;
      const contentCenterY = (minY + maxY) / 2;

      const viewportW = window.innerWidth;
      const viewportH = window.innerHeight;

      // Canvas transform is translate(panX, panY) scale(scale), applied to
      // content in that order, so to land contentCenter at the viewport
      // center we need: panX + contentCenterX * scale = viewportCenterX
      const targetPanX = viewportW / 2 - contentCenterX * scale;
      const targetPanY = viewportH / 2 - contentCenterY * scale;

      setPan(targetPanX, targetPanY);
      hasCenteredRef.current = true;
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [elements.length]);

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

    // Touchpad gestures on the canvas — implemented against the standard
    // WheelEvent API, so this works the same in any browser on any OS
    // (Windows, macOS, or Linux/GNOME with Chrome, Firefox, or Epiphany):
    // - Pinch-to-zoom: browsers translate a trackpad pinch into a wheel event
    //   with ctrlKey===true (this is a W3C-standard synthetic flag, not
    //   OS-specific), so it shares the same branch as Ctrl+scroll zoom.
    //   Zoom is anchored to the cursor position so the point under your
    //   fingers stays put instead of the board drifting.
    // - Two-finger scroll (no ctrlKey): pans the board on both axes.
    //
    // deltaMode/deltaY magnitude varies more between browsers and trackpad
    // drivers on Linux than on Windows/macOS, so both deltas are normalized
    // below rather than assumed to be small pixel values — this keeps zoom
    // step size and pan speed consistent everywhere, GNOME included.
    useEffect(() => {
      const handleWheel = (e: WheelEvent) => {
        e.preventDefault();
        const store = useBoardStore.getState();

        // Normalize delta units: DOM_DELTA_LINE (1) and DOM_DELTA_PAGE (2)
        // report much smaller numbers than DOM_DELTA_PIXEL (0); some Linux
        // trackpad drivers use line mode. Scale them up to pixel-equivalent
        // so pan/zoom speed doesn't feel wildly different across setups.
        const lineHeight = 16;
        const unitScale = e.deltaMode === 1 ? lineHeight : e.deltaMode === 2 ? window.innerHeight : 1;
        const rawDeltaX = e.deltaX * unitScale;
        const rawDeltaY = e.deltaY * unitScale;

        if (e.ctrlKey || e.metaKey) {
          // --- Zoom, anchored to cursor position ---
          const rect = canvasRef.current?.getBoundingClientRect();
          const cursorX = e.clientX - (rect?.left ?? 0);
          const cursorY = e.clientY - (rect?.top ?? 0);

          const oldScale = store.zoomLevel / 100;
          // Clamp the per-event magnitude before applying it: trackpad pinch
          // can report a huge deltaY in one event on some Linux drivers,
          // which would otherwise cause the zoom to jump instead of glide.
          const clampedDeltaY = Math.max(-50, Math.min(50, rawDeltaY));
          const zoomStep = clampedDeltaY * -0.5; // negative deltaY (scroll up / pinch out) => zoom in
          const newZoomLevel = Math.max(25, Math.min(400, store.zoomLevel + zoomStep));
          const newScale = newZoomLevel / 100;

          // Keep the world point currently under the cursor fixed on screen:
          // worldX = (cursorX - panX) / oldScale must equal
          // (cursorX - newPanX) / newScale, solved for newPanX/newPanY.
          const worldX = (cursorX - store.panX) / oldScale;
          const worldY = (cursorY - store.panY) / oldScale;
          const newPanX = cursorX - worldX * newScale;
          const newPanY = cursorY - worldY * newScale;

          store.setZoomLevel(newZoomLevel);
          store.setPan(newPanX, newPanY);
        } else {
          // --- Pan with two-finger scroll ---
          store.setPan(store.panX - rawDeltaX, store.panY - rawDeltaY);
        }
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
            <div>Pinch / ⌘/Ctrl + Scroll: Zoom</div>
            <div>Two-finger Scroll / Middle Mouse: Pan</div>
          </div>
        </motion.div>
      </motion.div>
    );
  }