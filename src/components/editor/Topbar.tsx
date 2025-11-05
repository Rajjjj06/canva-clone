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
      className="h-14 sm:h-16 bg-white border-b border-gray-200 flex items-center justify-between px-2 sm:px-4 z-50"
    >
      <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-1.5 sm:p-2 rounded hover:bg-gray-100"
        >
          <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        <Link to="/" className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-purple-600 to-blue-500 rounded-lg" />
          <span className="hidden sm:inline text-base sm:text-lg font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
            Canva Clone
          </span>
        </Link>

        <div className="h-6 sm:h-8 w-px bg-gray-300 hidden sm:block" />

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={undo}
            className="p-1.5 sm:p-2 rounded hover:bg-gray-100 transition-colors"
            title="Undo"
          >
            <Undo2 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
          </button>
          <button
            onClick={redo}
            className="p-1.5 sm:p-2 rounded hover:bg-gray-100 transition-colors"
            title="Redo"
          >
            <Redo2 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="flex-1 max-w-md mx-2 sm:mx-4 min-w-0">
        {isEditingFilename ? (
          <input
            type="text"
            value={filename}
            onChange={(e) => setFilename(e.target.value)}
            onBlur={() => setIsEditingFilename(false)}
            onKeyDown={(e) => e.key === 'Enter' && setIsEditingFilename(false)}
            className="w-full px-2 sm:px-3 py-1 text-xs sm:text-sm text-center border border-purple-500 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
            autoFocus
          />
        ) : (
          <button
            onClick={() => setIsEditingFilename(true)}
            className="w-full px-2 sm:px-3 py-1 text-xs sm:text-sm text-center font-medium text-gray-700 hover:bg-gray-100 rounded transition-colors truncate"
          >
            {filename}
          </button>
        )}
      </div>

      <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
        <div className="hidden md:flex items-center gap-1 sm:gap-2 mr-2 sm:mr-4">
          <button
            onClick={handleZoomOut}
            className="p-1.5 sm:p-2 rounded hover:bg-gray-100 transition-colors"
          >
            <ZoomOut className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
          </button>
          <span className="text-xs sm:text-sm font-medium text-gray-700 min-w-[2.5rem] sm:min-w-[3rem] text-center">
            {zoom}%
          </span>
          <button
            onClick={handleZoomIn}
            className="p-1.5 sm:p-2 rounded hover:bg-gray-100 transition-colors"
          >
            <ZoomIn className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
          </button>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="hidden lg:flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-xs sm:text-sm font-medium text-gray-700 transition-colors"
        >
          <Share2 className="w-3 h-3 sm:w-4 sm:h-4" />
          <span>Share</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-lg text-xs sm:text-sm font-medium shadow-md hover:shadow-lg transition-all"
        >
          <Download className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="hidden sm:inline">Download</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
