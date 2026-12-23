import type {
  OrnamentCategory,
  TreeFoliage,
  TreeGarlandMode,
  TreeLightsMode,
  TreeSceneMode,
  TreeSize,
} from '@/types/tree';

export interface OrnamentDefinition {
  id: string;
  name: string;
  category: OrnamentCategory;
  /** Where clicking auto-places it by default */
  placementZone: 'topper' | 'branch' | 'under-tree';
  defaultScale: number;
}

export const TREE_SIZE_OPTIONS: {
  id: TreeSize;
  label: string;
  heightLabel: string;
  subtitle: string;
  tiers: number;
}[] = [
  {
    id: 'small',
    label: 'Small Tabletop Pine',
    heightLabel: '4 ft',
    subtitle: 'Cozy brass-potted pine for intimate candlelight charm',
    tiers: 4,
  },
  {
    id: 'medium',
    label: 'Medium Classic Spruce',
    heightLabel: '6.5 ft',
    subtitle: 'Full living-room boughs with a warm velvet tree skirt',
    tiers: 5,
  },
  {
    id: 'big',
    label: 'Big Grand Nordmann Fir',
    heightLabel: '9 ft',
    subtitle: 'Majestic sweeping branches for lavish holiday decorating',
    tiers: 6,
  },
];

export const TREE_FOLIAGE_OPTIONS: {
  id: TreeFoliage;
  label: string;
  swatch: string;
  accent: string;
}[] = [
  {
    id: 'classic',
    label: 'Classic Evergreen',
    swatch: '#184A36',
    accent: '#276B4F',
  },
  {
    id: 'frosted',
    label: 'Snow-Frosted Spruce',
    swatch: '#27594B',
    accent: '#E9F2F4',
  },
  {
    id: 'golden',
    label: 'Candlelight Fir',
    swatch: '#1B4B33',
    accent: '#D9A657',
  },
];

export const TREE_LIGHTS_OPTIONS: {
  id: TreeLightsMode;
  label: string;
  dots: string[];
}[] = [
  { id: 'warm-gold', label: 'Warm Candlelight', dots: ['#FFE7A8', '#F6C453', '#FFF5D6'] },
  { id: 'multicolor', label: 'Festive Glow', dots: ['#FF5C72', '#FFD166', '#4FD1A5', '#6CB4FF'] },
  { id: 'rose-gold', label: 'Romantic Rose', dots: ['#FFD6DE', '#F497A9', '#F6D39A'] },
  { id: 'off', label: 'Lights Off', dots: ['#5B4B4D'] },
];

export const TREE_GARLAND_OPTIONS: {
  id: TreeGarlandMode;
  label: string;
}[] = [
  { id: 'gold-beads', label: 'Golden Bead Chain' },
  { id: 'crimson-ribbon', label: 'Velvet Crimson Ribbon' },
  { id: 'frosted-berries', label: 'Frosted Holly & Berries' },
  { id: 'none', label: 'No Garland' },
];

export const TREE_SCENE_OPTIONS: {
  id: TreeSceneMode;
  label: string;
}[] = [
  { id: 'fireside', label: 'Fireside Hearth' },
  { id: 'snowy-window', label: 'Snowy Night Window' },
  { id: 'velvet-night', label: 'Velvet Candlelight' },
];

export const ORNAMENT_CATEGORIES: { id: OrnamentCategory; label: string }[] = [
  { id: 'toppers', label: 'Toppers' },
  { id: 'bells', label: 'Bells' },
  { id: 'baubles', label: 'Baubles' },
  { id: 'stars', label: 'Stars' },
  { id: 'cozy', label: 'Cozy' },
  { id: 'couple', label: 'Love & Gifts' },
];

export const ORNAMENT_CATALOG: OrnamentDefinition[] = [
  // Toppers
  { id: 'topper-gold-star', name: 'Bethlehem Gold Star', category: 'toppers', placementZone: 'topper', defaultScale: 1.25 },
  { id: 'topper-crystal-star', name: 'Crystal Frost Star', category: 'toppers', placementZone: 'topper', defaultScale: 1.25 },
  { id: 'topper-velvet-bow', name: 'Crimson Velvet Bow', category: 'toppers', placementZone: 'topper', defaultScale: 1.2 },
  { id: 'topper-angel-wings', name: 'Golden Angel Wings', category: 'toppers', placementZone: 'topper', defaultScale: 1.25 },

  // Bells
  { id: 'bell-twin-gold', name: 'Twin Brass Bells', category: 'bells', placementZone: 'branch', defaultScale: 1 },
  { id: 'bell-sleigh-gold', name: 'Antique Sleigh Bell', category: 'bells', placementZone: 'branch', defaultScale: 0.95 },
  { id: 'bell-silver-holly', name: 'Silver Holly Bell', category: 'bells', placementZone: 'branch', defaultScale: 0.95 },
  { id: 'bell-crimson-jingle', name: 'Crimson Jingle Bell', category: 'bells', placementZone: 'branch', defaultScale: 0.9 },

  // Glass Baubles
  { id: 'bauble-ruby', name: 'Ruby Glass Bauble', category: 'baubles', placementZone: 'branch', defaultScale: 0.95 },
  { id: 'bauble-gold', name: 'Champagne Gold Globe', category: 'baubles', placementZone: 'branch', defaultScale: 0.95 },
  { id: 'bauble-emerald', name: 'Emerald Pine Globe', category: 'baubles', placementZone: 'branch', defaultScale: 0.95 },
  { id: 'bauble-rose-pearl', name: 'Rose-Gold Pearl', category: 'baubles', placementZone: 'branch', defaultScale: 0.95 },
  { id: 'bauble-snowflake', name: 'Frosted Snow Globe', category: 'baubles', placementZone: 'branch', defaultScale: 1 },
  { id: 'bauble-peppermint', name: 'Peppermint Swirl', category: 'baubles', placementZone: 'branch', defaultScale: 0.95 },

  // Stars & Snowflakes
  { id: 'star-hammered-gold', name: 'Hammered Gold Star', category: 'stars', placementZone: 'branch', defaultScale: 0.95 },
  { id: 'star-snowflake-lace', name: 'Crystal Snowflake', category: 'stars', placementZone: 'branch', defaultScale: 1 },
  { id: 'star-icicle', name: 'Glass Winter Icicle', category: 'stars', placementZone: 'branch', defaultScale: 1.05 },
  { id: 'star-crescent-moon', name: 'Golden Moon Charm', category: 'stars', placementZone: 'branch', defaultScale: 0.95 },

  // Cozy Classics
  { id: 'cozy-candy-cane', name: 'Striped Candy Cane', category: 'cozy', placementZone: 'branch', defaultScale: 1 },
  { id: 'cozy-gingerbread', name: 'Gingerbread Heart', category: 'cozy', placementZone: 'branch', defaultScale: 0.95 },
  { id: 'cozy-pinecone', name: 'Snowy Pine Cone', category: 'cozy', placementZone: 'branch', defaultScale: 0.95 },
  { id: 'cozy-ribbon-bow', name: 'Satin Red Bow', category: 'cozy', placementZone: 'branch', defaultScale: 0.95 },
  { id: 'cozy-holly-sprig', name: 'Holly & Red Berries', category: 'cozy', placementZone: 'branch', defaultScale: 0.95 },
  { id: 'cozy-stocking', name: 'Knitted Mini Stocking', category: 'cozy', placementZone: 'branch', defaultScale: 1 },

  // Couple Love & Under-Tree Gifts
  { id: 'couple-heart-locket', name: 'Crimson Heart Locket', category: 'couple', placementZone: 'branch', defaultScale: 1 },
  { id: 'couple-mistletoe', name: 'Mistletoe Kiss Sprig', category: 'couple', placementZone: 'branch', defaultScale: 1 },
  { id: 'couple-love-letter', name: 'Wax-Sealed Mini Letter', category: 'couple', placementZone: 'branch', defaultScale: 0.95 },
  { id: 'gift-crimson-gold', name: 'Crimson & Gold Gift', category: 'couple', placementZone: 'under-tree', defaultScale: 1.25 },
  { id: 'gift-champagne', name: 'Champagne Satin Gift', category: 'couple', placementZone: 'under-tree', defaultScale: 1.2 },
  { id: 'gift-evergreen', name: 'Evergreen Ribbon Gift', category: 'couple', placementZone: 'under-tree', defaultScale: 1.2 },
];

export const ORNAMENT_MAP = new Map<string, OrnamentDefinition>(
  ORNAMENT_CATALOG.map((o) => [o.id, o])
);

/**
 * Computes a natural realistic default drop position on the tree based on size and zone.
 */
export function getSmartPlacementCoords(
  zone: 'topper' | 'branch' | 'under-tree',
  treeSize: TreeSize,
  existingCount: number
): { x: number; y: number } {
  const topY = treeSize === 'small' ? 23 : treeSize === 'medium' ? 16 : 10;
  const baseY = treeSize === 'small' ? 75 : treeSize === 'medium' ? 79 : 83;

  if (zone === 'topper') {
    return { x: 50, y: topY };
  }

  if (zone === 'under-tree') {
    const giftSlots = [35, 65, 44, 57, 28, 72];
    const x = giftSlots[existingCount % giftSlots.length];
    const y = baseY + 8 + ((existingCount % 2) * 3);
    return { x, y: Math.min(93, y) };
  }

  // Spread ornaments naturally across the conical silhouette of the tree
  const goldenRatio = 0.61803398875;
  const t = ((existingCount * goldenRatio) % 0.78) + 0.14; // 0.14..0.92 down the tree
  const y = topY + 6 + t * (baseY - topY - 10);
  const maxHalfWidth =
    (treeSize === 'small' ? 20 : treeSize === 'medium' ? 25 : 29) * t + 3;
  const side = existingCount % 2 === 0 ? 1 : -1;
  const spread = 0.25 + (((existingCount * 37) % 100) / 100) * 0.65;
  const x = Math.max(18, Math.min(82, 50 + side * maxHalfWidth * spread));

  return {
    x: Number(x.toFixed(1)),
    y: Number(y.toFixed(1)),
  };
}
