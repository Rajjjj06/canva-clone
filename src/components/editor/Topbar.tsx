import { motion } from 'framer-motion';
import { Undo2, Redo2, Download, Share2, ZoomIn, ZoomOut, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEditor } from '../../context/EditorContext';
import { useState } from 'react';

interface TopbarProps {
  onMenuClick: () => void;
}

export default function Topbar({ onMenuClick }: TopbarProps) {
  const { zoom, setZoom, undo, redo } = useEditor();
  const [filename, setFilename] = useState('Untitled Design');
  const [isEditingFilename, setIsEditingFilename] = useState(false);

  const handleZoomIn = () => {
    setZoom(Math.min(zoom + 10, 200));
  };

  const handleZoomOut = () => {
    setZoom(Math.max(zoom - 10, 25));
  };

  return (
    <motion.div
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 z-50"
    >
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded hover:bg-gray-100"
        >
          <Menu className="w-5 h-5" />
        </button>

        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-500 rounded-lg" />
          <span className="hidden sm:inline text-lg font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
            Canva Clone
          </span>
        </Link>

        <div className="h-8 w-px bg-gray-300 hidden sm:block" />

        <div className="flex items-center gap-2">
          <button
            onClick={undo}
            className="p-2 rounded hover:bg-gray-100 transition-colors"
            title="Undo"
          >
            <Undo2 className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={redo}
            className="p-2 rounded hover:bg-gray-100 transition-colors"
            title="Redo"
          >
            <Redo2 className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="flex-1 max-w-md mx-4">
        {isEditingFilename ? (
          <input
            type="text"
            value={filename}
            onChange={(e) => setFilename(e.target.value)}
            onBlur={() => setIsEditingFilename(false)}
            onKeyDown={(e) => e.key === 'Enter' && setIsEditingFilename(false)}
            className="w-full px-3 py-1 text-center border border-purple-500 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
            autoFocus
          />
        ) : (
          <button
            onClick={() => setIsEditingFilename(true)}
            className="w-full px-3 py-1 text-center font-medium text-gray-700 hover:bg-gray-100 rounded transition-colors"
          >
            {filename}
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden sm:flex items-center gap-2 mr-4">
          <button
            onClick={handleZoomOut}
            className="p-2 rounded hover:bg-gray-100 transition-colors"
          >
            <ZoomOut className="w-5 h-5 text-gray-600" />
          </button>
          <span className="text-sm font-medium text-gray-700 min-w-[3rem] text-center">
            {zoom}%
          </span>
          <button
            onClick={handleZoomIn}
            className="p-2 rounded hover:bg-gray-100 transition-colors"
          >
            <ZoomIn className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium text-gray-700 transition-colors"
        >
          <Share2 className="w-4 h-4" />
          <span>Share</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-lg font-medium shadow-md hover:shadow-lg transition-all"
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Download</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
