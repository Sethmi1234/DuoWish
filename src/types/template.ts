import type {
  BackgroundConfig,
  CanvasElement,
  CoupleFeaturesData,
  OccasionType,
} from './card';

export type TemplateCategory =
  | 'romantic'
  | 'cute'
  | 'minimal'
  | 'traditional'
  | 'funny'
  | 'photo';

export interface CardTemplate {
  id: string;
  name: string;
  subtitle: string;
  occasion: OccasionType;
  category: TemplateCategory;
  featured?: boolean;
  canvasWidth: number;
  canvasHeight: number;
  previewAccent: string;
  frontBackground: BackgroundConfig;
  insideBackground: BackgroundConfig;
  frontElements: Omit<CanvasElement, 'elementId'>[];
  insideElements: Omit<CanvasElement, 'elementId'>[];
  defaultCoupleFeatures?: Partial<CoupleFeaturesData>;
}
