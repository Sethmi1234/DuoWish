export type OccasionType =
  | 'christmas'
  | 'birthday'
  | 'anniversary'
  | 'valentines'
  | 'wedding'
  | 'other';

export type CardPage = 'front' | 'inside';

export type ElementType = 'text' | 'image' | 'sticker' | 'shape' | 'frame' | 'drawing';

export type BrushTool = 'pen' | 'pencil' | 'marker' | 'highlighter' | 'eraser';

export type ShapeType =
  | 'rect'
  | 'circle'
  | 'line'
  | 'heart'
  | 'star'
  | 'triangle'
  | 'diamond'
  | 'arch'
  | 'sparkle'
  | 'speech-bubble'
  | 'ribbon-banner'
  | 'arrow'
  | 'double-border'
  | 'dashed-border';

export type FrameType = 'polaroid' | 'arch' | 'gold-border' | 'circle-frame';

export type BackgroundPattern = 'none' | 'snowflakes' | 'stars' | 'dots' | 'botanical';

export interface BackgroundConfig {
  type: 'solid' | 'gradient';
  color: string;
  gradientTo?: string;
  gradientAngle?: number;
  pattern?: BackgroundPattern;
  patternOpacity?: number;
}

export interface ElementStyle {
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: 'normal' | 'bold';
  fontStyle?: 'normal' | 'italic';
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  align?: 'left' | 'center' | 'right';
  lineHeight?: number;
  letterSpacing?: number;
  cornerRadius?: number;
  backgroundColor?: string;
  shadowColor?: string;
  shadowBlur?: number;
  shadowOpacity?: number;
}

export interface ElementContent {
  text?: string;
  imageUrl?: string;
  publicId?: string;
  stickerId?: string;
  shapeType?: ShapeType;
  frameType?: FrameType;
  caption?: string;
  addedBy?: string;
  points?: number[];
  brushType?: Exclude<BrushTool, 'eraser'>;
}

export interface CanvasElement {
  elementId: string;
  page: CardPage;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
  opacity: number;
  zIndex: number;
  locked: boolean;
  visible: boolean;
  style: ElementStyle;
  content: ElementContent;
}

export interface SecretMessageConfig {
  enabled: boolean;
  title: string;
  message: string;
  hint: string;
  senderName: string;
}

export interface DigitalEnvelopeConfig {
  enabled: boolean;
  envelopeColor: string;
  liningColor: string;
  waxSealText: string;
  recipientName: string;
  senderNames: string;
}

export interface PersonalWish {
  id: string;
  authorId: string;
  authorName: string;
  text: string;
  createdAt: string;
}

export interface CoupleMemory {
  id: string;
  imageUrl: string;
  caption: string;
  dateLabel?: string;
  addedByName: string;
  createdAt: string;
}

export interface CoupleFeaturesData {
  secretMessage: SecretMessageConfig;
  envelope: DigitalEnvelopeConfig;
  wishes: PersonalWish[];
  memories: CoupleMemory[];
}

export interface CollaboratorSummary {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  partnerColor: string;
  role?: 'owner' | 'editor';
}

export interface CardDocumentDTO {
  id: string;
  ownerId: string;
  collaboratorIds: string[];
  owner?: CollaboratorSummary;
  collaborators?: CollaboratorSummary[];
  title: string;
  occasion: OccasionType;
  category: string;
  templateId?: string | null;
  canvasWidth: number;
  canvasHeight: number;
  frontDesign: {
    background: BackgroundConfig;
    elementOrder: string[];
  };
  insideDesign: {
    background: BackgroundConfig;
    elementOrder: string[];
  };
  elements: CanvasElement[];
  coupleFeatures: CoupleFeaturesData;
  thumbnailUrl?: string;
  roomId: string;
  version: number;
  createdAt: string;
  updatedAt: string;
}
