import { motion } from 'framer-motion';
import { LayoutTemplate, Box, Type, Upload as UploadIcon, FolderOpen, X, Square, Circle, Triangle, Minus } from 'lucide-react';
import { useState, useRef } from 'react';
import { useEditor } from '../../context/EditorContext';
import { CanvasElement } from '../../types/editor';

interface Tab {
  id: string;
  name: string;
  icon: typeof LayoutTemplate;
}

const tabs: Tab[] = [
  { id: 'templates', name: 'Templates', icon: LayoutTemplate },
  { id: 'elements', name: 'Elements', icon: Box },
  { id: 'text', name: 'Text', icon: Type },
  { id: 'uploads', name: 'Uploads', icon: UploadIcon },
  { id: 'projects', name: 'Projects', icon: FolderOpen },
];

interface TemplateItem {
  name: string;
  elements: CanvasElement[];
}

const templates: TemplateItem[] = [
  {
    name: 'Business Card',
    elements: [
      {
        id: 'template-bc-1',
        type: 'text',
        x: 150,
        y: 100,
        width: 300,
        height: 60,
        content: 'Your Name',
        fontSize: 32,
        fontFamily: 'Inter',
        color: '#000000',
        opacity: 1,
        rotation: 0,
        textAlign: 'left',
      },
      {
        id: 'template-bc-2',
        type: 'text',
        x: 150,
        y: 180,
        width: 300,
        height: 40,
        content: 'Your Title',
        fontSize: 18,
        fontFamily: 'Inter',
        color: '#666666',
        opacity: 1,
        rotation: 0,
        textAlign: 'left',
      },
      {
        id: 'template-bc-3',
        type: 'shape',
        x: 100,
        y: 80,
        width: 40,
        height: 40,
        backgroundColor: '#6A5ACD',
        opacity: 1,
        rotation: 0,
        shapeType: 'circle',
      },
    ],
  },
  {
    name: 'Flyer',
    elements: [
      {
        id: 'template-flyer-2',
        type: 'shape',
        x: 0,
        y: 0,
        width: 800,
        height: 600,
        backgroundColor: '#6A5ACD',
        opacity: 0.9,
        rotation: 0,
        shapeType: 'rectangle',
      },
      {
        id: 'template-flyer-1',
        type: 'text',
        x: 200,
        y: 100,
        width: 400,
        height: 80,
        content: 'Event Title',
        fontSize: 48,
        fontFamily: 'Inter',
        color: '#FFFFFF',
        opacity: 1,
        rotation: 0,
        textAlign: 'center',
      },
      {
        id: 'template-flyer-3',
        type: 'text',
        x: 200,
        y: 200,
        width: 400,
        height: 60,
        content: 'Date: TBD',
        fontSize: 24,
        fontFamily: 'Inter',
        color: '#FFFFFF',
        opacity: 1,
        rotation: 0,
        textAlign: 'center',
      },
    ],
  },
  {
    name: 'Brochure',
    elements: [
      {
        id: 'template-brochure-1',
        type: 'text',
        x: 100,
        y: 50,
        width: 600,
        height: 60,
        content: 'Company Name',
        fontSize: 36,
        fontFamily: 'Inter',
        color: '#000000',
        opacity: 1,
        rotation: 0,
        textAlign: 'left',
      },
      {
        id: 'template-brochure-2',
        type: 'shape',
        x: 50,
        y: 150,
        width: 700,
        height: 400,
        backgroundColor: '#F3F4F6',
        opacity: 1,
        rotation: 0,
        shapeType: 'rectangle',
      },
      {
        id: 'template-brochure-3',
        type: 'text',
        x: 100,
        y: 200,
        width: 600,
        height: 300,
        content: 'Add your content here...',
        fontSize: 16,
        fontFamily: 'Inter',
        color: '#333333',
        opacity: 1,
        rotation: 0,
        textAlign: 'left',
      },
    ],
  },
  {
    name: 'Resume',
    elements: [
      {
        id: 'template-resume-1',
        type: 'text',
        x: 100,
        y: 50,
        width: 600,
        height: 60,
        content: 'Your Name',
        fontSize: 42,
        fontFamily: 'Inter',
        color: '#000000',
        opacity: 1,
        rotation: 0,
        textAlign: 'left',
      },
      {
        id: 'template-resume-2',
        type: 'text',
        x: 100,
        y: 120,
        width: 600,
        height: 40,
        content: 'Contact Information',
        fontSize: 14,
        fontFamily: 'Inter',
        color: '#666666',
        opacity: 1,
        rotation: 0,
        textAlign: 'left',
      },
      {
        id: 'template-resume-3',
        type: 'shape',
        x: 100,
        y: 180,
        width: 600,
        height: 2,
        backgroundColor: '#000000',
        opacity: 1,
        rotation: 0,
        shapeType: 'rectangle',
      },
      {
        id: 'template-resume-4',
        type: 'text',
        x: 100,
        y: 220,
        width: 600,
        height: 40,
        content: 'Experience',
        fontSize: 24,
        fontFamily: 'Inter',
        color: '#000000',
        opacity: 1,
        rotation: 0,
        textAlign: 'left',
      },
    ],
  },
  {
    name: 'Certificate',
    elements: [
      {
        id: 'template-cert-1',
        type: 'shape',
        x: 50,
        y: 50,
        width: 700,
        height: 500,
        backgroundColor: '#FFFFFF',
        opacity: 1,
        rotation: 0,
        shapeType: 'rectangle',
      },
      {
        id: 'template-cert-4',
        type: 'shape',
        x: 100,
        y: 100,
        width: 600,
        height: 400,
        backgroundColor: '#F3F4F6',
        opacity: 0.3,
        rotation: 0,
        shapeType: 'rectangle',
      },
      {
        id: 'template-cert-2',
        type: 'text',
        x: 200,
        y: 150,
        width: 400,
        height: 60,
        content: 'Certificate of Completion',
        fontSize: 36,
        fontFamily: 'Georgia',
        color: '#000000',
        opacity: 1,
        rotation: 0,
        textAlign: 'center',
      },
      {
        id: 'template-cert-3',
        type: 'text',
        x: 200,
        y: 250,
        width: 400,
        height: 80,
        content: 'This is to certify that',
        fontSize: 20,
        fontFamily: 'Georgia',
        color: '#333333',
        opacity: 1,
        rotation: 0,
        textAlign: 'center',
      },
    ],
  },
  {
    name: 'Menu',
    elements: [
      {
        id: 'template-menu-1',
        type: 'text',
        x: 200,
        y: 50,
        width: 400,
        height: 60,
        content: 'Restaurant Menu',
        fontSize: 42,
        fontFamily: 'Georgia',
        color: '#000000',
        opacity: 1,
        rotation: 0,
        textAlign: 'center',
      },
      {
        id: 'template-menu-2',
        type: 'shape',
        x: 100,
        y: 150,
        width: 600,
        height: 2,
        backgroundColor: '#000000',
        opacity: 1,
        rotation: 0,
        shapeType: 'rectangle',
      },
      {
        id: 'template-menu-3',
        type: 'text',
        x: 150,
        y: 200,
        width: 500,
        height: 40,
        content: 'Appetizers',
        fontSize: 28,
        fontFamily: 'Inter',
        color: '#000000',
        opacity: 1,
        rotation: 0,
        textAlign: 'left',
      },
      {
        id: 'template-menu-4',
        type: 'text',
        x: 150,
        y: 260,
        width: 500,
        height: 300,
        content: 'Item 1 - $10\nItem 2 - $12\nItem 3 - $15',
        fontSize: 16,
        fontFamily: 'Inter',
        color: '#333333',
        opacity: 1,
        rotation: 0,
        textAlign: 'left',
      },
    ],
  },
];

interface ElementItem {
  name: string;
  icon: typeof Square;
  type: 'shape' | 'line';
  shapeType?: 'rectangle' | 'circle' | 'triangle';
}

const elementItems: ElementItem[] = [
  { name: 'Rectangle', icon: Square, type: 'shape', shapeType: 'rectangle' },
  { name: 'Circle', icon: Circle, type: 'shape', shapeType: 'circle' },
  { name: 'Triangle', icon: Triangle, type: 'shape', shapeType: 'triangle' },
  { name: 'Line', icon: Minus, type: 'line' },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [activeTab, setActiveTab] = useState('templates');
  const { addElement, replaceElements } = useEditor();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getTabContent = () => {
    switch (activeTab) {
      case 'templates':
        return templates;
      case 'elements':
        return elementItems;
      case 'text':
        return [
          { name: 'Heading', fontSize: 48, fontFamily: 'Inter', fontWeight: 'bold' },
          { name: 'Subheading', fontSize: 32, fontFamily: 'Inter', fontWeight: '600' },
          { name: 'Body text', fontSize: 16, fontFamily: 'Inter', fontWeight: 'normal' },
          { name: 'Text box', fontSize: 14, fontFamily: 'Inter', fontWeight: 'normal' },
        ];
      case 'uploads':
        return [
          { name: 'Upload image', type: 'image' },
          { name: 'Upload video', type: 'video' },
        ];
      case 'projects':
        return ['Recent designs', 'Folders', 'Shared with me'];
      default:
        return [];
    }
  };

  const handleTemplateClick = (template: TemplateItem) => {
    // Replace all existing elements with template elements
    const newElements = template.elements.map((element) => ({
      ...element,
      id: `${element.id}-${Date.now()}-${Math.random()}`,
    }));
    replaceElements(newElements);
  };

  const handleElementClick = (element: ElementItem) => {
    const centerX = 400;
    const centerY = 300;
    let newElement: CanvasElement;

    if (element.type === 'line') {
      newElement = {
        id: Date.now().toString(),
        type: 'shape',
        x: centerX - 100,
        y: centerY,
        width: 200,
        height: 2,
        backgroundColor: '#000000',
        opacity: 1,
        rotation: 0,
        shapeType: 'rectangle',
      };
    } else {
      newElement = {
        id: Date.now().toString(),
        type: 'shape',
        x: centerX - 50,
        y: centerY - 50,
        width: 100,
        height: 100,
        backgroundColor: '#6A5ACD',
        opacity: 1,
        rotation: 0,
        shapeType: element.shapeType || 'rectangle',
      };
    }
    addElement(newElement);
  };

  const handleTextClick = (textType: { name: string; fontSize: number; fontFamily: string; fontWeight?: string }) => {
    const centerX = 300;
    const centerY = 250;
    const defaultContent: Record<string, string> = {
      'Heading': 'Heading',
      'Subheading': 'Subheading',
      'Body text': 'Body text',
      'Text box': 'Click to edit text',
    };

    const newElement: CanvasElement = {
      id: Date.now().toString(),
      type: 'text',
      x: centerX,
      y: centerY,
      width: 300,
      height: textType.fontSize * 1.5,
      content: defaultContent[textType.name] || 'New Text',
      fontSize: textType.fontSize,
      fontFamily: textType.fontFamily,
      color: '#000000',
      opacity: 1,
      rotation: 0,
      textAlign: 'left',
    };
    addElement(newElement);
  };

  const handleUploadClick = (uploadType: { name: string; type: string }) => {
    if (fileInputRef.current) {
      fileInputRef.current.accept = uploadType.type === 'image' ? 'image/*' : 'video/*';
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      const centerX = 300;
      const centerY = 250;

      if (file.type.startsWith('image/')) {
        const img = new Image();
        img.onload = () => {
          const aspectRatio = img.width / img.height;
          const maxWidth = 400;
          const maxHeight = 400;
          let width = maxWidth;
          let height = maxWidth / aspectRatio;

          if (height > maxHeight) {
            height = maxHeight;
            width = height * aspectRatio;
          }

          const newElement: CanvasElement = {
            id: Date.now().toString(),
            type: 'image',
            x: centerX - width / 2,
            y: centerY - height / 2,
            width,
            height,
            imageUrl: result,
            opacity: 1,
            rotation: 0,
          };
          addElement(newElement);
        };
        img.src = result;
      } else if (file.type.startsWith('video/')) {
        const video = document.createElement('video');
        video.preload = 'metadata';
        video.onloadedmetadata = () => {
          const aspectRatio = video.videoWidth / video.videoHeight;
          const maxWidth = 400;
          const maxHeight = 400;
          let width = maxWidth;
          let height = maxWidth / aspectRatio;

          if (height > maxHeight) {
            height = maxHeight;
            width = height * aspectRatio;
          }

          const newElement: CanvasElement = {
            id: Date.now().toString(),
            type: 'video',
            x: centerX - width / 2,
            y: centerY - height / 2,
            width,
            height,
            videoUrl: result,
            opacity: 1,
            rotation: 0,
          };
          addElement(newElement);
        };
        video.src = result;
      }
    };
    reader.readAsDataURL(file);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <>
      <motion.div
        initial={{ x: -280 }}
        animate={{ x: isOpen ? 0 : -280 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed left-0 top-14 sm:top-16 h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)] w-16 sm:w-20 bg-white border-r border-gray-200 z-[10000] flex flex-col items-center py-2 sm:py-4 gap-2"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-12 h-12 sm:w-16 sm:h-16 rounded-lg flex flex-col items-center justify-center gap-0.5 sm:gap-1 transition-colors ${
              activeTab === tab.id
                ? 'bg-gray-100 text-gray-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <tab.icon className="w-4 h-4 sm:w-6 sm:h-6" />
            <span className="text-[10px] sm:text-xs font-medium hidden sm:block">{tab.name}</span>
          </button>
        ))}
      </motion.div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={onClose}
        />
      )}
      
      <motion.div
        initial={{ x: -280 }}
        animate={{ x: isOpen ? 0 : -280 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed left-16 lg:left-20 top-14 sm:top-16 h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)] w-64 sm:w-72 bg-white border-r border-gray-200 z-[10000] overflow-y-auto shadow-lg lg:shadow-none"
      >
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">
              {tabs.find(t => t.id === activeTab)?.name}
            </h2>
            <button
              onClick={onClose}
              className="lg:hidden p-1 rounded hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-2">
            {activeTab === 'templates' && (getTabContent() as TemplateItem[]).map((template, index) => (
              <motion.div
                key={template.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleTemplateClick(template)}
                className="p-3 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-200 to-blue-300 rounded" />
                  <span className="text-sm font-medium text-gray-700">{template.name}</span>
                </div>
              </motion.div>
            ))}

            {activeTab === 'elements' && (getTabContent() as ElementItem[]).map((element, index) => (
              <motion.div
                key={element.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleElementClick(element)}
                className="p-3 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-200 to-cyan-300 rounded flex items-center justify-center">
                    <element.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{element.name}</span>
                </div>
              </motion.div>
            ))}

            {activeTab === 'text' && (getTabContent() as Array<{ name: string; fontSize: number; fontFamily: string; fontWeight?: string }>).map((textType, index) => (
              <motion.div
                key={textType.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleTextClick(textType)}
                className="p-3 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-200 to-emerald-300 rounded flex items-center justify-center">
                    <Type className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <span className="text-sm font-medium text-gray-700 block">{textType.name}</span>
                    <span className="text-xs text-gray-500">{textType.fontSize}px</span>
                  </div>
                </div>
              </motion.div>
            ))}

            {activeTab === 'uploads' && (getTabContent() as Array<{ name: string; type: string }>).map((uploadType, index) => (
              <motion.div
                key={uploadType.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleUploadClick(uploadType)}
                className="p-3 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-200 to-pink-300 rounded flex items-center justify-center">
                    <UploadIcon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{uploadType.name}</span>
                </div>
              </motion.div>
            ))}

            {activeTab === 'projects' && (getTabContent() as string[]).map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-3 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-200 to-gray-300 rounded" />
                  <span className="text-sm font-medium text-gray-700">{item}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
      </motion.div>
    </>
  );
}
