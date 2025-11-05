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
  const canvasRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const zoomFactor = zoom / 100;

      if (dragState.isDragging && selectedElementId) {
        const deltaX = (e.clientX - dragState.startX) / zoomFactor;
        const deltaY = (e.clientY - dragState.startY) / zoomFactor;
        updateElement(selectedElementId, {
          x: dragState.elementX + deltaX,
          y: dragState.elementY + deltaY,
        });
      }

      if (resizeState.isResizing && selectedElementId) {
        const deltaX = (e.clientX - resizeState.startX) / zoomFactor;
        const deltaY = (e.clientY - resizeState.startY) / zoomFactor;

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

    const handleMouseUp = () => {
      setDragState(prev => ({ ...prev, isDragging: false }));
      setResizeState(prev => ({ ...prev, isResizing: false }));
    };

    if (dragState.isDragging || resizeState.isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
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
              onMouseDown={(e) => handleElementMouseDown(e, element)}
            >
              {element.content}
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
            }}
          >
            {['nw', 'ne', 'sw', 'se'].map((handle) => (
              <div
                key={handle}
                className="resize-handle"
                style={{
                  position: 'absolute',
                  width: '12px',
                  height: '12px',
                  backgroundColor: '#6A5ACD',
                  border: '2px solid white',
                  borderRadius: '50%',
                  pointerEvents: 'auto',
                  cursor: `${handle}-resize`,
                  ...(handle.includes('n') ? { top: '-6px' } : { bottom: '-6px' }),
                  ...(handle.includes('w') ? { left: '-6px' } : { right: '-6px' }),
                }}
                onMouseDown={(e) => handleResizeMouseDown(e, element, handle)}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      ref={canvasRef}
      className="flex-1 bg-gray-100 overflow-auto flex items-center justify-center p-8"
      onClick={() => selectElement(null)}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white shadow-2xl relative"
        style={{
          width: '800px',
          height: '600px',
          transform: `scale(${zoom / 100})`,
          transformOrigin: 'center',
          backgroundImage: `
            linear-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 0, 0, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {elements.map(renderElement)}
      </motion.div>
    </div>
  );
}
