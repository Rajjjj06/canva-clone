import { motion } from 'framer-motion';
import { Plus, Copy, Trash2, Layers } from 'lucide-react';
import { useState } from 'react';
import { useEditor } from '../../context/EditorContext';

export default function FloatingActions() {
  const [showLayers, setShowLayers] = useState(false);
  const { elements, selectedElementId, addElement, deleteElement, selectElement } = useEditor();

  const handleAddText = () => {
    const newElement = {
      id: Date.now().toString(),
      type: 'text' as const,
      x: 200,
      y: 150,
      width: 200,
      height: 50,
      content: 'New Text',
      fontSize: 24,
      fontFamily: 'Inter',
      color: '#000000',
      opacity: 1,
      rotation: 0,
      textAlign: 'left' as const,
    };
    addElement(newElement);
  };

  const handleAddShape = () => {
    const newElement = {
      id: Date.now().toString(),
      type: 'shape' as const,
      x: 250,
      y: 200,
      width: 100,
      height: 100,
      backgroundColor: '#6A5ACD',
      opacity: 1,
      rotation: 0,
      shapeType: 'rectangle' as const,
    };
    addElement(newElement);
  };

  const handleDuplicate = () => {
    if (selectedElementId) {
      const element = elements.find(el => el.id === selectedElementId);
      if (element) {
        const newElement = {
          ...element,
          id: Date.now().toString(),
          x: element.x + 20,
          y: element.y + 20,
        };
        addElement(newElement);
      }
    }
  };

  const handleDelete = () => {
    if (selectedElementId) {
      deleteElement(selectedElementId);
    }
  };

  return (
    <>
      <div className="fixed bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-40 w-full max-w-fit px-2 sm:px-0">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-full shadow-2xl border border-gray-200 px-3 sm:px-6 py-2 sm:py-3 flex items-center gap-2 sm:gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleAddText}
            className="flex flex-col items-center gap-1 group"
            title="Add Text"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-purple-100 group-hover:bg-purple-200 flex items-center justify-center transition-colors">
              <Plus className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
            </div>
            <span className="text-xs text-gray-600 hidden sm:block">Text</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleAddShape}
            className="flex flex-col items-center gap-1 group"
            title="Add Shape"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-100 group-hover:bg-blue-200 flex items-center justify-center transition-colors">
              <Plus className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            </div>
            <span className="text-xs text-gray-600 hidden sm:block">Shape</span>
          </motion.button>

          <div className="w-px h-6 sm:h-8 bg-gray-300" />

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleDuplicate}
            disabled={!selectedElementId}
            className="flex flex-col items-center gap-1 group disabled:opacity-50 disabled:cursor-not-allowed"
            title="Duplicate"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-green-100 group-hover:bg-green-200 flex items-center justify-center transition-colors">
              <Copy className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
            </div>
            <span className="text-xs text-gray-600 hidden sm:block">Copy</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleDelete}
            disabled={!selectedElementId}
            className="flex flex-col items-center gap-1 group disabled:opacity-50 disabled:cursor-not-allowed"
            title="Delete"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-red-100 group-hover:bg-red-200 flex items-center justify-center transition-colors">
              <Trash2 className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" />
            </div>
            <span className="text-xs text-gray-600 hidden sm:block">Delete</span>
          </motion.button>
        </motion.div>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowLayers(!showLayers)}
        className="fixed bottom-4 sm:bottom-8 right-4 sm:right-8 w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-full shadow-xl border border-gray-200 flex items-center justify-center z-40"
        title="Layers"
      >
        <Layers className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
      </motion.button>

      {showLayers && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="fixed bottom-20 sm:bottom-24 right-4 sm:right-8 w-64 max-w-[calc(100vw-2rem)] bg-white rounded-lg shadow-2xl border border-gray-200 p-4 z-40"
        >
          <h3 className="font-semibold text-gray-900 mb-3">Layers</h3>
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {elements.map((element, index) => (
              <div
                key={element.id}
                onClick={() => selectElement(element.id)}
                className={`p-2 rounded hover:bg-gray-50 cursor-pointer transition-colors ${
                  element.id === selectedElementId ? 'bg-purple-50 border border-purple-300' : 'border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-gray-200 to-gray-300 rounded" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">
                      {element.type === 'text' 
                        ? element.content 
                        : element.type === 'shape' 
                        ? element.shapeType || 'shape'
                        : element.type}
                    </div>
                    <div className="text-xs text-gray-500">Layer {elements.length - index}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </>
  );
}
