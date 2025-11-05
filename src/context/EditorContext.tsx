import { createContext, useContext, useState, ReactNode } from 'react';
import { CanvasElement, EditorState } from '../types/editor';

interface EditorContextType extends EditorState {
  addElement: (element: CanvasElement) => void;
  updateElement: (id: string, updates: Partial<CanvasElement>) => void;
  deleteElement: (id: string) => void;
  selectElement: (id: string | null) => void;
  replaceElements: (elements: CanvasElement[]) => void;
  setZoom: (zoom: number) => void;
  selectionCounter: number;
  undo: () => void;
  redo: () => void;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

export const EditorProvider = ({ children }: { children: ReactNode }) => {
  const [elements, setElements] = useState<CanvasElement[]>([
    {
      id: '1',
      type: 'text',
      x: 100,
      y: 100,
      width: 200,
      height: 50,
      content: 'Add heading',
      fontSize: 32,
      fontFamily: 'Inter',
      color: '#000000',
      opacity: 1,
      rotation: 0,
      textAlign: 'left',
    },
    {
      id: '2',
      type: 'shape',
      x: 300,
      y: 200,
      width: 150,
      height: 150,
      backgroundColor: '#6A5ACD',
      opacity: 0.8,
      rotation: 0,
      shapeType: 'rectangle',
    },
  ]);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [selectionCounter, setSelectionCounter] = useState(0);
  const [zoom, setZoom] = useState(100);

  const addElement = (element: CanvasElement) => {
    setElements([...elements, element]);
  };

  const updateElement = (id: string, updates: Partial<CanvasElement>) => {
    setElements(elements.map(el => el.id === id ? { ...el, ...updates } : el));
  };

  const deleteElement = (id: string) => {
    setElements(elements.filter(el => el.id !== id));
    if (selectedElementId === id) {
      setSelectedElementId(null);
      setSelectionCounter(prev => prev + 1);
    }
  };

  const selectElement = (id: string | null) => {
    setSelectedElementId(id);
    // Increment counter even if same element to trigger panel reopen on mobile
    setSelectionCounter(prev => prev + 1);
  };

  const replaceElements = (newElements: CanvasElement[]) => {
    setElements(newElements);
    setSelectedElementId(null);
  };

  const undo = () => {
  };

  const redo = () => {
  };

  return (
    <EditorContext.Provider
      value={{
        elements,
        selectedElementId,
        zoom,
        selectionCounter,
        addElement,
        updateElement,
        deleteElement,
        selectElement,
        replaceElements,
        setZoom,
        undo,
        redo,
      }}
    >
      {children}
    </EditorContext.Provider>
  );
};

export const useEditor = () => {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error('useEditor must be used within EditorProvider');
  }
  return context;
};
