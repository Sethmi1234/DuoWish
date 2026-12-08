import type { OccasionType } from '@/types/card';
import type { CardTemplate, TemplateCategory } from '@/types/template';
import { CHRISTMAS_TEMPLATES } from './christmasTemplates';

export interface OccasionMeta {
  id: OccasionType;
  label: string;
  available: boolean;
  description: string;
}

export const OCCASIONS: OccasionMeta[] = [
  {
    id: 'christmas',
    label: 'Christmas',
    available: true,
    description: 'Romantic & festive holiday cards crafted together',
  },
  {
    id: 'valentines',
    label: "Valentine's Day",
    available: false,
    description: 'Love letters and keepsakes (Coming Soon)',
  },
  {
    id: 'anniversary',
    label: 'Anniversaries',
    available: false,
    description: 'Milestone celebrations for couples (Coming Soon)',
  },
  {
    id: 'birthday',
    label: 'Birthdays',
    available: false,
    description: 'Collaborative birthday wishes (Coming Soon)',
  },
  {
    id: 'wedding',
    label: 'Weddings',
    available: false,
    description: 'Elegant wedding greetings (Coming Soon)',
  },
];

export const TEMPLATE_CATEGORIES: { id: TemplateCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Styles' },
  { id: 'romantic', label: 'Romantic Christmas' },
  { id: 'cute', label: 'Cute Christmas' },
  { id: 'minimal', label: 'Minimal Christmas' },
  { id: 'traditional', label: 'Traditional Christmas' },
  { id: 'funny', label: 'Funny Christmas' },
  { id: 'photo', label: 'Photo Cards' },
];

export const ALL_TEMPLATES: CardTemplate[] = [...CHRISTMAS_TEMPLATES];

export function getTemplatesByOccasion(occasion: OccasionType = 'christmas'): CardTemplate[] {
  return ALL_TEMPLATES.filter((t) => t.occasion === occasion);
}

export function getTemplateById(id?: string | null): CardTemplate | undefined {
  if (!id) return undefined;
  return ALL_TEMPLATES.find((t) => t.id === id);
}
