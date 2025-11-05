import { useEditor } from '../../context/EditorContext';
import { CanvasElement } from '../../types/editor';
import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface DragState {
  isDragging: boolean;
  startX: number;
  startY: number;
  elementX: number;
  elementY: number;
}

interface ResizeState {
  isResizing: boolean;
  handle: string;
  startX: number;
  startY: number;
  startWidth: number;
  startHeight: number;
  startElementX: number;
  startElementY: number;
}

export default function Canvas() {
  const { elements, selectedElementId, selectElement, updateElement, zoom } = useEditor();
  const [dragState, setDragState] = useState<DragState>({
    isDragging: false,
    startX: 0,
    startY: 0,
    elementX: 0,
    elementY: 0,
  });
  const [resizeState, setResizeState] = useState<ResizeState>({
    isResizing: false,
    handle: '',
    startX: 0,
    startY: 0,
    startWidth: 0,
    startHeight: 0,
    startElementX: 0,
    startElementY: 0,
  });
  const [editingElementId, setEditingElementId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState<string>('');
  const [isMobile, setIsMobile] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  
  // Update edit content when element content changes
  useEffect(() => {
    if (editingElementId) {
      const element = elements.find(el => el.id === editingElementId);
      if (element && element.content !== editContent && element.type === 'text') {
        setEditContent(element.content || '');
      }
    }
  }, [elements, editingElementId]);
  
  // Track mobile state
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const getEventCoordinates = (e: MouseEvent | TouchEvent): { x: number; y: number } => {
    if ('touches' in e && e.touches.length > 0) {
      return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    if ('clientX' in e) {
      return { x: e.clientX, y: e.clientY };
    }
    return { x: 0, y: 0 };
  };

  const handleElementMouseDown = (e: React.MouseEvent, element: CanvasElement) => {
    e.stopPropagation();
    if ((e.target as HTMLElement).classList.contains('resize-handle')) {
      return;
    }
    selectElement(element.id);
    setDragState({
      isDragging: true,
      startX: e.clientX,
      startY: e.clientY,
      elementX: element.x,
      elementY: element.y,
    });
  };

  const handleElementTouchStart = (e: React.TouchEvent, element: CanvasElement) => {
    e.stopPropagation();
    if ((e.target as HTMLElement).classList.contains('resize-handle')) {
      return;
    }
    const touch = e.touches[0];
    
    // Store touch start position for tap detection on the element itself
    const target = e.currentTarget as HTMLElement;
    if (target) {
      const touchStart = { x: touch.clientX, y: touch.clientY, time: Date.now() };
      (target as any).touchStart = touchStart;
    }
    
    // Select element immediately (this will trigger panel to open on mobile)
    selectElement(element.id);
    
    setDragState({
      isDragging: true,
      startX: touch.clientX,
      startY: touch.clientY,
      elementX: element.x,
      elementY: element.y,
    });
    // Prevent scrolling while dragging
    e.preventDefault();
  };

  const handleResizeMouseDown = (e: React.MouseEvent, element: CanvasElement, handle: string) => {
    e.stopPropagation();
    selectElement(element.id);
    setResizeState({
      isResizing: true,
      handle,
      startX: e.clientX,
      startY: e.clientY,
      startWidth: element.width,
      startHeight: element.height,
      startElementX: element.x,
      startElementY: element.y,
    });
  };

  const handleResizeTouchStart = (e: React.TouchEvent, element: CanvasElement, handle: string) => {
    e.stopPropagation();
    const touch = e.touches[0];
    selectElement(element.id);
    setResizeState({
      isResizing: true,
      handle,
      startX: touch.clientX,
      startY: touch.clientY,
      startWidth: element.width,
      startHeight: element.height,
      startElementX: element.x,
      startElementY: element.y,
    });
    // Prevent scrolling while resizing
    e.preventDefault();
  };

  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
      const coords = getEventCoordinates(e);
      const zoomFactor = zoom / 100;

      if (dragState.isDragging && selectedElementId) {
        const deltaX = (coords.x - dragState.startX) / zoomFactor;
        const deltaY = (coords.y - dragState.startY) / zoomFactor;
        updateElement(selectedElementId, {
          x: dragState.elementX + deltaX,
          y: dragState.elementY + deltaY,
        });
      }

      if (resizeState.isResizing && selectedElementId) {
        const deltaX = (coords.x - resizeState.startX) / zoomFactor;
        const deltaY = (coords.y - resizeState.startY) / zoomFactor;

        let newWidth = resizeState.startWidth;
        let newHeight = resizeState.startHeight;
        let newX = resizeState.startElementX;
        let newY = resizeState.startElementY;

        switch (resizeState.handle) {
          case 'se':
            newWidth = Math.max(20, resizeState.startWidth + deltaX);
            newHeight = Math.max(20, resizeState.startHeight + deltaY);
            break;
          case 'sw':
            newWidth = Math.max(20, resizeState.startWidth - deltaX);
            newHeight = Math.max(20, resizeState.startHeight + deltaY);
            newX = resizeState.startElementX + deltaX;
            break;
          case 'ne':
            newWidth = Math.max(20, resizeState.startWidth + deltaX);
            newHeight = Math.max(20, resizeState.startHeight - deltaY);
            newY = resizeState.startElementY + deltaY;
            break;
          case 'nw':
            newWidth = Math.max(20, resizeState.startWidth - deltaX);
            newHeight = Math.max(20, resizeState.startHeight - deltaY);
            newX = resizeState.startElementX + deltaX;
            newY = resizeState.startElementY + deltaY;
            break;
        }

        updateElement(selectedElementId, {
          width: newWidth,
          height: newHeight,
          x: newX,
          y: newY,
        });
      }
    };

    const handleEnd = () => {
      setDragState(prev => ({ ...prev, isDragging: false }));
      setResizeState(prev => ({ ...prev, isResizing: false }));
    };

    if (dragState.isDragging || resizeState.isResizing) {
      const handleTouchMove = (e: TouchEvent) => {
        e.preventDefault(); // Prevent scrolling
        handleMove(e);
      };
      
      document.addEventListener('mousemove', handleMove);
      document.addEventListener('mouseup', handleEnd);
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('touchend', handleEnd);
      document.addEventListener('touchcancel', handleEnd);
      return () => {
        document.removeEventListener('mousemove', handleMove);
        document.removeEventListener('mouseup', handleEnd);
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', handleEnd);
        document.removeEventListener('touchcancel', handleEnd);
      };
    }
  }, [dragState, resizeState, selectedElementId, updateElement, zoom]);

  const renderElement = (element: CanvasElement) => {
    const isSelected = element.id === selectedElementId;
    const commonStyles = {
      position: 'absolute' as const,
      left: `${element.x}px`,
      top: `${element.y}px`,
      width: `${element.width}px`,
      height: `${element.height}px`,
      opacity: element.opacity,
      transform: `rotate(${element.rotation || 0}deg)`,
      cursor: 'move',
    };

    const baseElement = (() => {
      switch (element.type) {
        case 'text':
          const isEditing = editingElementId === element.id;
          
          return (
            <div
              style={{
                ...commonStyles,
                fontSize: `${element.fontSize}px`,
                fontFamily: element.fontFamily,
                color: element.color,
                textAlign: element.textAlign,
                display: 'flex',
                alignItems: 'center',
                padding: '8px',
              }}
              onMouseDown={(e) => {
                // Don't start dragging if clicking on resize handle
                if ((e.target as HTMLElement).classList.contains('resize-handle')) {
                  return;
                }
                if (!isEditing) {
                  handleElementMouseDown(e, element);
                }
              }}
              onDoubleClick={() => {
                setEditingElementId(element.id);
                setEditContent(element.content || '');
              }}
              onTouchEnd={(e) => {
                // Single tap on mobile to edit text (if not dragging)
                if (!isEditing && !dragState.isDragging && element.type === 'text') {
                  // Check if this was a tap (not a drag)
                  const touch = e.changedTouches[0];
                  const startTouch = (e.currentTarget as any).startTouch;
                  
                  if (startTouch) {
                    const deltaX = Math.abs(touch.clientX - startTouch.clientX);
                    const deltaY = Math.abs(touch.clientY - startTouch.clientY);
                    
                    // If moved less than 5px, it's a tap - allow editing
                    if (deltaX < 5 && deltaY < 5) {
                      e.preventDefault();
                      e.stopPropagation();
                      setEditingElementId(element.id);
                      setEditContent(element.content || '');
                    }
                  }
                  delete (e.currentTarget as any).startTouch;
                }
              }}
              onTouchStart={(e) => {
                // Don't handle touch if clicking on resize handle
                if ((e.target as HTMLElement).classList.contains('resize-handle')) {
                  return;
                }
                // Store initial touch position for tap detection
                const target = e.currentTarget as HTMLElement;
                if (!isEditing && element.type === 'text' && target) {
                  const touch = e.touches[0];
                  (target as any).startTouch = { clientX: touch.clientX, clientY: touch.clientY };
                }
                // Only start dragging if not editing
                if (!isEditing) {
                  // For text elements, just call handleElementTouchStart directly
                  // The tap detection will happen in onTouchEnd
                  handleElementTouchStart(e, element);
                }
              }}
            >
              {isEditing ? (
                <input
                  type="text"
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  onBlur={() => {
                    updateElement(element.id, { content: editContent });
                    setEditingElementId(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      updateElement(element.id, { content: editContent });
                      setEditingElementId(null);
                    }
                    if (e.key === 'Escape') {
                      setEditingElementId(null);
                    }
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    outline: 'none',
                    background: 'transparent',
                    fontSize: `${element.fontSize}px`,
                    fontFamily: element.fontFamily,
                    color: element.color,
                    textAlign: element.textAlign,
                    padding: '8px',
                    margin: 0,
                  }}
                  autoFocus
                  onTouchStart={(e) => e.stopPropagation()}
                  onTouchEnd={(e) => e.stopPropagation()}
                />
              ) : (
                element.content
              )}
            </div>
          );
        case 'shape':
          if (element.shapeType === 'triangle') {
            return (
              <div
                style={{
                  ...commonStyles,
                  width: 0,
                  height: 0,
                  backgroundColor: 'transparent',
                  borderLeft: `${element.width / 2}px solid transparent`,
                  borderRight: `${element.width / 2}px solid transparent`,
                  borderBottom: `${element.height}px solid ${element.backgroundColor}`,
                  borderTop: 'none',
                }}
                onMouseDown={(e) => handleElementMouseDown(e, element)}
              onTouchStart={(e) => handleElementTouchStart(e, element)}
              />
            );
          }
          return (
            <div
              style={{
                ...commonStyles,
                backgroundColor: element.backgroundColor,
                borderRadius: element.shapeType === 'circle' ? '50%' : '4px',
              }}
              onMouseDown={(e) => handleElementMouseDown(e, element)}
              onTouchStart={(e) => handleElementTouchStart(e, element)}
            />
          );
        case 'image':
          return (
            <img
              src={element.imageUrl}
              alt=""
              style={{
                ...commonStyles,
                objectFit: 'cover',
                borderRadius: '4px',
              }}
              onMouseDown={(e) => handleElementMouseDown(e, element)}
              onTouchStart={(e) => handleElementTouchStart(e, element)}
            />
          );
        case 'video':
          return (
            <video
              src={element.videoUrl}
              style={{
                ...commonStyles,
                objectFit: 'cover',
                borderRadius: '4px',
              }}
              controls={false}
              muted
              loop
              onMouseDown={(e) => handleElementMouseDown(e, element)}
              onTouchStart={(e) => handleElementTouchStart(e, element)}
            />
          );
        default:
          return null;
      }
    })();

    return (
      <div key={element.id} className="canvas-element">
        {baseElement}
        {isSelected && (
          <>
            {/* Selection border */}
            <div
              style={{
                position: 'absolute',
                left: `${element.x - 2}px`,
                top: `${element.y - 2}px`,
                width: `${element.width + 4}px`,
                height: `${element.height + 4}px`,
                border: '2px solid #6A5ACD',
                pointerEvents: 'none',
                transform: `rotate(${element.rotation || 0}deg)`,
                zIndex: 10,
              }}
            />
            {/* Resize handles */}
            {['nw', 'ne', 'sw', 'se'].map((handle) => {
              const handleSize = isMobile ? 20 : 12;
              const handleOffset = isMobile ? -10 : -6;
              const handleX = handle.includes('w') 
                ? element.x + handleOffset 
                : element.x + element.width - handleOffset;
              const handleY = handle.includes('n') 
                ? element.y + handleOffset 
                : element.y + element.height - handleOffset;
              
              return (
                <div
                  key={handle}
                  className="resize-handle"
                  style={{
                    position: 'absolute',
                    left: `${handleX}px`,
                    top: `${handleY}px`,
                    width: `${handleSize}px`,
                    height: `${handleSize}px`,
                    backgroundColor: '#6A5ACD',
                    border: '2px solid white',
                    borderRadius: '50%',
                    pointerEvents: 'auto',
                    cursor: `${handle}-resize`,
                    touchAction: 'none',
                    zIndex: 11,
                    transform: 'translate(-50%, -50%)',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                  }}
                  onMouseDown={(e) => {
                    e.stopPropagation();
                    handleResizeMouseDown(e, element, handle);
                  }}
                  onTouchStart={(e) => {
                    e.stopPropagation();
                    handleResizeTouchStart(e, element, handle);
                  }}
                />
              );
            })}
          </>
        )}
      </div>
    );
  };

  return (
    <div
      ref={canvasRef}
      className="flex-1 bg-gray-100 overflow-auto flex items-center justify-center p-2 sm:p-4 lg:p-8"
      onClick={() => selectElement(null)}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white shadow-2xl relative touch-none"
        style={{
          width: 'min(800px, calc(100vw - 2rem))',
          height: 'min(600px, calc(100vh - 8rem))',
          maxWidth: '800px',
          maxHeight: '600px',
          transform: `scale(${zoom / 100})`,
          transformOrigin: 'center',
          touchAction: 'none',
          backgroundImage: `
            linear-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 0, 0, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
        }}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          if (e.target === e.currentTarget) {
            selectElement(null);
          }
        }}
      >
        {elements.map(renderElement)}
      </motion.div>
    </div>
  );
}
