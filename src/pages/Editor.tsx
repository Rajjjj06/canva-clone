import { useState } from 'react';
import { EditorProvider } from '../context/EditorContext';
import Topbar from '../components/editor/Topbar';
import Sidebar from '../components/editor/Sidebar';
import Canvas from '../components/editor/Canvas';
import RightPanel from '../components/editor/RightPanel';
import FloatingActions from '../components/editor/FloatingActions';

export default function Editor() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(true);

  return (
    <EditorProvider>
      <div className="h-screen flex flex-col overflow-hidden">
        <Topbar onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />

        <div className="flex-1 flex relative">
          <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

          <div
            className="flex-1 transition-all duration-300"
            style={{
              marginLeft: isSidebarOpen ? '352px' : '0',
              marginRight: isRightPanelOpen ? '320px' : '0',
            }}
          >
            <Canvas />
          </div>

          <RightPanel isOpen={isRightPanelOpen} onClose={() => setIsRightPanelOpen(false)} />

          <FloatingActions />

          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="fixed left-4 top-1/2 -translate-y-1/2 w-8 h-16 bg-white rounded-r-lg shadow-lg border border-gray-200 hidden lg:flex items-center justify-center z-30 hover:bg-gray-50 transition-colors"
          >
            <div className={`w-2 h-2 border-t-2 border-r-2 border-gray-600 transform transition-transform ${isSidebarOpen ? 'rotate-[-135deg]' : 'rotate-45'}`} />
          </button>

          <button
            onClick={() => setIsRightPanelOpen(!isRightPanelOpen)}
            className="fixed right-4 top-1/2 -translate-y-1/2 w-8 h-16 bg-white rounded-l-lg shadow-lg border border-gray-200 hidden lg:flex items-center justify-center z-30 hover:bg-gray-50 transition-colors"
          >
            <div className={`w-2 h-2 border-t-2 border-r-2 border-gray-600 transform transition-transform ${isRightPanelOpen ? 'rotate-45' : 'rotate-[-135deg]'}`} />
          </button>
        </div>
      </div>
    </EditorProvider>
  );
}
