import type { BackgroundConfig } from '@/types/card';

export interface BackgroundPreset {
  id: string;
  name: string;
  config: BackgroundConfig;
}

export const BACKGROUND_PRESETS: BackgroundPreset[] = [
  {
    id: 'forest-green',
    name: 'Evergreen Spruce',
    config: {
      type: 'solid',
      color: '#174C3B',
      pattern: 'none',
      patternOpacity: 0.14,
    },
  },
  {
    id: 'deep-burgundy',
    name: 'Velvet Burgundy',
    config: {
      type: 'solid',
      color: '#7B2638',
      pattern: 'none',
      patternOpacity: 0.14,
    },
  },
  {
    id: 'warm-cream',
    name: 'Warm Cream',
    config: {
      type: 'solid',
      color: '#FFF9F0',
      pattern: 'none',
      patternOpacity: 0.12,
    },
  },
  {
    id: 'parchment-gold',
    name: 'Vintage Parchment',
    config: {
      type: 'solid',
      color: '#EDE0C8',
      pattern: 'none',
      patternOpacity: 0.12,
    },
  },
  {
    id: 'midnight-pine',
    name: 'Midnight Pine Gradient',
    config: {
      type: 'gradient',
      color: '#174C3B',
      gradientTo: '#0B241C',
      gradientAngle: 145,
      pattern: 'snowflakes',
      patternOpacity: 0.16,
    },
  },
  {
    id: 'burgundy-wine-grad',
    name: 'Crimson Velvet Gradient',
    config: {
      type: 'gradient',
      color: '#8E2D42',
      gradientTo: '#4B1420',
      gradientAngle: 145,
      pattern: 'stars',
      patternOpacity: 0.15,
    },
  },
  {
    id: 'champagne-blush',
    name: 'Champagne Blush',
    config: {
      type: 'gradient',
      color: '#FFF9F0',
      gradientTo: '#F5E4CA',
      gradientAngle: 135,
      pattern: 'dots',
      patternOpacity: 0.14,
    },
  },
  {
    id: 'winter-slate',
    name: 'Starry Winter Night',
    config: {
      type: 'gradient',
      color: '#1B2A38',
      gradientTo: '#0E1720',
      gradientAngle: 160,
      pattern: 'stars',
      patternOpacity: 0.22,
    },
  },
  {
    id: 'soft-sage',
    name: 'Misty Sage',
    config: {
      type: 'solid',
      color: '#DCE7E1',
      pattern: 'botanical',
      patternOpacity: 0.12,
    },
  },
  {
    id: 'rose-petal',
    name: 'Soft Rose Cream',
    config: {
      type: 'solid',
      color: '#F7E9EC',
      pattern: 'dots',
      patternOpacity: 0.12,
    },
  },
  {
    id: 'obsidian-gold',
    name: 'Charcoal Gala',
    config: {
      type: 'solid',
      color: '#222222',
      pattern: 'stars',
      patternOpacity: 0.18,
    },
  },
  {
    id: 'pure-snow',
    name: 'Pure Snow White',
    config: {
      type: 'solid',
      color: '#FFFFFF',
      pattern: 'none',
      patternOpacity: 0.1,
    },
  },
];
