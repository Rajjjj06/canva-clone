import { useState, useEffect, useRef } from 'react';
import { EditorProvider, useEditor } from '../context/EditorContext';
import { motion } from 'framer-motion';
import { Sliders } from 'lucide-react';
import Topbar from '../components/editor/Topbar';
import Sidebar from '../components/editor/Sidebar';
import Canvas from '../components/editor/Canvas';
import RightPanel from '../components/editor/RightPanel';
import FloatingActions from '../components/editor/FloatingActions';

function EditorContent() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(false);
  const { selectedElementId, selectElement, selectionCounter, elements } = useEditor();
  const [isMobile, setIsMobile] = useState(false);
  
  // Check if selected element exists
  const selectedElement = elements.find(el => el.id === selectedElementId);

  // On desktop (lg and above), start with sidebars open by default
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true);
        setIsRightPanelOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // On mobile, don't auto-open panel - user clicks icon instead
  // On desktop, keep panel open when element is selected
  useEffect(() => {
    if (!isMobile && selectedElementId) {
      // On desktop, open panel when element is selected
      setIsRightPanelOpen(true);
    } else if (!isMobile && !selectedElementId) {
      // On desktop, keep panel state as is when no selection
    }
    // On mobile, panel only opens when user clicks the properties icon
  }, [selectedElementId, isMobile]);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Topbar onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />

      <div className="flex-1 flex relative">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <div
          className={`flex-1 transition-all duration-300 ${
            isSidebarOpen ? 'lg:ml-[352px]' : ''
          } ${isRightPanelOpen ? 'lg:mr-[320px]' : ''}`}
        >
          <Canvas />
        </div>

        <RightPanel 
          isOpen={isRightPanelOpen} 
          onClose={() => {
            setIsRightPanelOpen(false);
          }} 
        />

        <FloatingActions />

        {/* Mobile Properties Button - appears when element is selected on mobile, but NOT when panel is open */}
        {isMobile && selectedElement && !isRightPanelOpen && (
          <motion.button
            key={`properties-${selectedElementId}`}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsRightPanelOpen(true)}
            className="fixed top-20 right-4 w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-full shadow-2xl border-2 border-white flex items-center justify-center z-50 lg:hidden"
            title="Properties"
          >
            <Sliders className="w-6 h-6" />
          </motion.button>
        )}

        {/* Sidebar toggle button - only show on desktop when sidebar is closed */}
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className={`fixed left-4 top-1/2 -translate-y-1/2 w-8 h-16 bg-white rounded-r-lg shadow-lg border border-gray-200 hidden lg:flex items-center justify-center z-30 hover:bg-gray-50 transition-all ${
            isSidebarOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className={`w-2 h-2 border-t-2 border-r-2 border-gray-600 transform transition-transform ${isSidebarOpen ? 'rotate-[-135deg]' : 'rotate-45'}`} />
        </button>

        {/* Right panel toggle button - only show on desktop when panel is closed */}
        <button
          onClick={() => setIsRightPanelOpen(!isRightPanelOpen)}
          className={`fixed right-4 top-1/2 -translate-y-1/2 w-8 h-16 bg-white rounded-l-lg shadow-lg border border-gray-200 hidden lg:flex items-center justify-center z-30 hover:bg-gray-50 transition-all ${
            isRightPanelOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className={`w-2 h-2 border-t-2 border-r-2 border-gray-600 transform transition-transform ${isRightPanelOpen ? 'rotate-45' : 'rotate-[-135deg]'}`} />
        </button>
      </div>
    </div>
  );
}

export default function Editor() {
  return (
    <EditorProvider>
      <EditorContent />
    </EditorProvider>
  );
}
