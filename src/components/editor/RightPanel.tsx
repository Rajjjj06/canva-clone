import { motion, AnimatePresence } from 'framer-motion';
import { X, Palette, Type, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';
import { useEditor } from '../../context/EditorContext';

interface RightPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RightPanel({ isOpen, onClose }: RightPanelProps) {
  const { elements, selectedElementId, updateElement } = useEditor();
  const selectedElement = elements.find(el => el.id === selectedElementId);

  if (!selectedElement) {
    return null;
  }

  const handleColorChange = (color: string) => {
    if (selectedElement.type === 'text') {
      updateElement(selectedElement.id, { color });
    } else {
      updateElement(selectedElement.id, { backgroundColor: color });
    }
  };

  const handleFontSizeChange = (fontSize: number) => {
    updateElement(selectedElement.id, { fontSize });
  };

  const handleFontFamilyChange = (fontFamily: string) => {
    updateElement(selectedElement.id, { fontFamily });
  };

  const handleOpacityChange = (opacity: number) => {
    updateElement(selectedElement.id, { opacity });
  };

  const handleRotationChange = (rotation: number) => {
    updateElement(selectedElement.id, { rotation });
  };

  const handleTextAlignChange = (textAlign: 'left' | 'center' | 'right') => {
    updateElement(selectedElement.id, { textAlign });
  };

  const presetColors = [
    '#000000', '#FFFFFF', '#6A5ACD', '#00B4D8', '#FF6B6B',
    '#4ECDC4', '#FFE66D', '#FF8C42', '#A8E6CF', '#C77DFF'
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay for mobile */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
            onClick={onClose}
          />
          
          <motion.div
          initial={{ x: 320 }}
          animate={{ x: 0 }}
          exit={{ x: 320 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed right-0 top-14 sm:top-16 h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)] w-full sm:w-80 max-w-sm bg-white border-l border-gray-200 shadow-lg overflow-y-auto z-[10000] [&_input[type='range']]:accent-gray-600 [&_input[type='color']]:accent-gray-600"
        >
          <div className="p-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Properties</h2>
              <button
                onClick={onClose}
                className="p-1 rounded hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              {(selectedElement.type === 'text' || selectedElement.type === 'shape') && (
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
                    <Palette className="w-4 h-4" />
                    Color
                  </label>
                         <div className="grid grid-cols-5 gap-2 mb-3">
                           {presetColors.map((color) => (
                             <button
                               key={color}
                               onClick={() => handleColorChange(color)}
                               className="w-full aspect-square rounded-lg border-2 border-gray-300 hover:scale-110 hover:border-gray-400 transition-transform"
                               style={{
                                 backgroundColor: color,
                               }}
                             />
                           ))}
                         </div>
                  <input
                    type="color"
                    value={selectedElement.type === 'text' ? selectedElement.color || '#000000' : selectedElement.backgroundColor || '#6A5ACD'}
                    onChange={(e) => handleColorChange(e.target.value)}
                    className="w-full h-10 rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />
                </div>
              )}

              {selectedElement.type === 'text' && (
                <>
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
                      <Type className="w-4 h-4" />
                      Font Family
                    </label>
                    <select
                      value={selectedElement.fontFamily}
                      onChange={(e) => handleFontFamilyChange(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
                    >
                      <option value="Inter">Inter</option>
                      <option value="Arial">Arial</option>
                      <option value="Times New Roman">Times New Roman</option>
                      <option value="Courier New">Courier New</option>
                      <option value="Georgia">Georgia</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-3 block">
                      Font Size: {selectedElement.fontSize}px
                    </label>
                  <input
                    type="range"
                    min="12"
                    max="120"
                    value={selectedElement.fontSize}
                    onChange={(e) => handleFontSizeChange(Number(e.target.value))}
                    className="w-full accent-gray-600"
                    style={{
                      accentColor: '#4B5563',
                    }}
                  />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
                      <AlignLeft className="w-4 h-4" />
                      Text Align
                    </label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleTextAlignChange('left')}
                        className="flex-1 p-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
                      >
                        <AlignLeft className="w-5 h-5 mx-auto" />
                      </button>
                      <button
                        onClick={() => handleTextAlignChange('center')}
                        className="flex-1 p-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
                      >
                        <AlignCenter className="w-5 h-5 mx-auto" />
                      </button>
                      <button
                        onClick={() => handleTextAlignChange('right')}
                        className="flex-1 p-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
                      >
                        <AlignRight className="w-5 h-5 mx-auto" />
                      </button>
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="text-sm font-medium text-gray-700 mb-3 block">
                  Opacity: {Math.round((selectedElement.opacity || 1) * 100)}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={selectedElement.opacity || 1}
                  onChange={(e) => handleOpacityChange(Number(e.target.value))}
                  className="w-full accent-gray-600"
                  style={{
                    accentColor: '#4B5563',
                  }}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-3 block">
                  Rotation: {selectedElement.rotation || 0}°
                </label>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={selectedElement.rotation || 0}
                  onChange={(e) => handleRotationChange(Number(e.target.value))}
                  className="w-full accent-gray-600"
                  style={{
                    accentColor: '#4B5563',
                  }}
                />
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="text-xs text-gray-500 space-y-1">
                  <div>Position: X: {Math.round(selectedElement.x)}, Y: {Math.round(selectedElement.y)}</div>
                  <div>Size: {Math.round(selectedElement.width)} × {Math.round(selectedElement.height)}</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
