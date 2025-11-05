export interface CanvasElement {
  id: string;
  type: 'text' | 'image' | 'shape' | 'video';
  x: number;
  y: number;
  width: number;
  height: number;
  content?: string;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
  backgroundColor?: string;
  opacity?: number;
  rotation?: number;
  textAlign?: 'left' | 'center' | 'right';
  imageUrl?: string;
  videoUrl?: string;
  shapeType?: 'rectangle' | 'circle' | 'triangle';
}

export interface EditorState {
  elements: CanvasElement[];
  selectedElementId: string | null;
  zoom: number;
}
