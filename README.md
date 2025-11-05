# Canva Clone - Modern Design Editor

A full-featured, Canva-inspired design editor built with React, TypeScript, and Tailwind CSS. This project replicates the modern UI and core functionality of Canva's web editor.

## Features

### Pages
- **Home (`/`)**: Landing page with search, hero section, and template cards
- **Editor (`/editor`)**: Full-screen design editor with drag-and-drop canvas
- **Login (`/login`)**: Beautiful gradient authentication page

### Editor Capabilities
- **Collapsible Left Sidebar**: Access templates, elements, text, uploads, and projects
- **Top Toolbar**: Undo/redo, editable filename, share, download, and zoom controls
- **Canvas Workspace**:
  - Drag elements around the canvas
  - Resize elements using corner handles
  - Grid background for alignment
  - Zoom in/out functionality
  - Click to select elements
- **Right Properties Panel**:
  - Color picker with presets
  - Font family and size controls (for text)
  - Text alignment options
  - Opacity and rotation sliders
  - Position and size display
- **Floating Actions**: Quick access to add text, shapes, duplicate, and delete
- **Layers Panel**: View and manage all canvas elements

## Technology Stack

- **Framework**: Vite + React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router v6
- **State Management**: React Context API

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   └── editor/
│       ├── Canvas.tsx          # Main canvas with drag & resize
│       ├── FloatingActions.tsx # Bottom action bar
│       ├── RightPanel.tsx      # Properties panel
│       ├── Sidebar.tsx         # Left sidebar with tabs
│       └── Topbar.tsx          # Top toolbar
├── context/
│   └── EditorContext.tsx       # Global editor state
├── pages/
│   ├── Editor.tsx              # Editor page layout
│   ├── Home.tsx                # Landing page
│   └── Login.tsx               # Login page
├── types/
│   └── editor.ts               # TypeScript interfaces
├── App.tsx                     # Router configuration
├── main.tsx                    # Entry point
└── index.css                   # Global styles
```

## Core Components

### Canvas
The canvas component handles:
- **Drag functionality**: Click and drag elements to reposition
- **Resize functionality**: Use corner handles to resize elements
- **Selection**: Click elements to select and show properties
- **Zoom-aware**: All interactions respect the current zoom level

### Editor Context
Manages the global state including:
- Canvas elements array
- Selected element ID
- Zoom level
- CRUD operations for elements

### Element Types
- **Text**: Editable text with font controls
- **Shape**: Rectangles and circles with color controls
- **Image**: Placeholder for image uploads

## Testing Drag & Resize

1. Navigate to `/editor`
2. Click on any element to select it (purple border appears)
3. **To Drag**: Click and hold on the element, then move your mouse
4. **To Resize**: Click and drag any of the four corner handles
5. **Properties**: Selected elements show editable properties in the right panel
6. **Add Elements**: Use the floating action buttons at the bottom
7. **Layers**: Click the layers button (bottom right) to see all elements

## Keyboard Shortcuts

- **Click element**: Select
- **Click canvas**: Deselect all
- **Drag element**: Move
- **Drag corner handle**: Resize

## Design Features

- **Color Palette**: Purple-blue gradient theme (#6A5ACD → #00B4D8)
- **Smooth Animations**: Framer Motion transitions throughout
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Shadow & Depth**: Modern card-based UI with subtle shadows
- **Hover States**: Interactive feedback on all buttons and elements

## Future Enhancements

- Undo/redo history implementation
- Export to PNG/JPG/PDF
- Real file uploads
- Multi-select elements
- Alignment guides
- Snap-to-grid
- Keyboard shortcuts
- Collaborative editing
- Template library
- Authentication integration

## Notes

This is a UI-only implementation. Features like "Share", "Download", and "Login" are visual interfaces without backend functionality. Perfect for demonstrations, prototypes, or as a starting point for a full implementation.

## License

MIT
