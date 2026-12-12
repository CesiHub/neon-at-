export type OutfitId = 'classic' | 'crimson' | 'moonlight' | 'volt';

export interface OutfitConfig {
  id: OutfitId;
  swatchPrimary: string;
  swatchAccent: string;
  // Torso (HoodieBody, HoodCollar, HoodieHem)
  torsoColor: number;
  torsoRoughness: number;
  torsoMetalness: number;
  // Sleeves (UpperArm_L/R, ForearmMesh_L/R)
  sleeveColor: number;
  sleeveRoughness: number;
  sleeveMetalness: number;
  // Trim (SleeveStripe, Drawstrings, BackStarH/V)
  trimColor: number;
  trimEmissive: number;
  trimEmissiveIntensity: number;
  // Pants (Pelvis, Thigh, ShinMesh)
  pantsColor: number;
  // Shoes & glowing soles
  shoeColor: number;
  soleColor: number;
  soleEmissive: number;
  // Back emblem texture palette
  emblemBg: string;
  emblemStroke: string;
  emblemGlow: string;
  emblemText: string;
  emblemSub: string;
  // Speed trail & default runner aura
  auraColor: number;
  trailStops: [string, string, string];
}

export const OUTFIT_ORDER: OutfitId[] = ['classic', 'crimson', 'moonlight', 'volt'];

export const OUTFITS: Record<OutfitId, OutfitConfig> = {
  classic: {
    id: 'classic',
    swatchPrimary: '#151a26',
    swatchAccent: '#52e8ff',
    torsoColor: 0x111520,
    torsoRoughness: 0.72,
    torsoMetalness: 0.08,
    sleeveColor: 0x111520,
    sleeveRoughness: 0.72,
    sleeveMetalness: 0.08,
    trimColor: 0xd4ecff,
    trimEmissive: 0x52c8ff,
    trimEmissiveIntensity: 0.45,
    pantsColor: 0x0d1018,
    shoeColor: 0x151a24,
    soleColor: 0xdaf4ff,
    soleEmissive: 0x48e5ff,
    emblemBg: '#11141c',
    emblemStroke: '#d4eeff',
    emblemGlow: '#66d9ff',
    emblemText: '#b4d6f0',
    emblemSub: '#6da8d6',
    auraColor: 0x52dcff,
    trailStops: [
      'rgba(130, 240, 255, 0.92)',
      'rgba(95, 160, 255, 0.45)',
      'rgba(165, 90, 255, 0.0)',
    ],
  },
  crimson: {
    id: 'crimson',
    swatchPrimary: '#8c1628',
    swatchAccent: '#38f2ff',
    torsoColor: 0x7d1224,
    torsoRoughness: 0.48,
    torsoMetalness: 0.22,
    sleeveColor: 0x191d28,
    sleeveRoughness: 0.56,
    sleeveMetalness: 0.18,
    trimColor: 0x5ef7ff,
    trimEmissive: 0x26e5ff,
    trimEmissiveIntensity: 0.9,
    pantsColor: 0x12141c,
    shoeColor: 0x28121a,
    soleColor: 0x9cfcff,
    soleEmissive: 0x38f2ff,
    emblemBg: '#4c0b17',
    emblemStroke: '#5ef7ff',
    emblemGlow: '#26e5ff',
    emblemText: '#ffe2e8',
    emblemSub: '#6ef7ff',
    auraColor: 0xff4668,
    trailStops: [
      'rgba(255, 76, 112, 0.92)',
      'rgba(72, 232, 255, 0.5)',
      'rgba(56, 242, 255, 0.0)',
    ],
  },
  moonlight: {
    id: 'moonlight',
    swatchPrimary: '#dce8f8',
    swatchAccent: '#9072ff',
    torsoColor: 0xd8e4f5,
    torsoRoughness: 0.26,
    torsoMetalness: 0.32,
    sleeveColor: 0xc8d8ee,
    sleeveRoughness: 0.28,
    sleeveMetalness: 0.3,
    trimColor: 0x9c82ff,
    trimEmissive: 0x7a5cff,
    trimEmissiveIntensity: 0.85,
    pantsColor: 0x1a1e34,
    shoeColor: 0xccd8ec,
    soleColor: 0xd6c8ff,
    soleEmissive: 0x9072ff,
    emblemBg: '#c8d6ec',
    emblemStroke: '#4c32b8',
    emblemGlow: '#8b6eff',
    emblemText: '#231b52',
    emblemSub: '#5a42c8',
    auraColor: 0xb6a4ff,
    trailStops: [
      'rgba(230, 240, 255, 0.94)',
      'rgba(156, 124, 255, 0.5)',
      'rgba(105, 72, 240, 0.0)',
    ],
  },
  volt: {
    id: 'volt',
    swatchPrimary: '#222d3a',
    swatchAccent: '#c8ff2e',
    torsoColor: 0x1b2430,
    torsoRoughness: 0.58,
    torsoMetalness: 0.28,
    sleeveColor: 0x263522,
    sleeveRoughness: 0.5,
    sleeveMetalness: 0.14,
    trimColor: 0xd8ff4a,
    trimEmissive: 0xb8ff1a,
    trimEmissiveIntensity: 0.95,
    pantsColor: 0x13171e,
    shoeColor: 0x1c242c,
    soleColor: 0xeaff78,
    soleEmissive: 0xc8ff2e,
    emblemBg: '#16202b',
    emblemStroke: '#d4ff3e',
    emblemGlow: '#b2ff1a',
    emblemText: '#f4ff9c',
    emblemSub: '#ffd84d',
    auraColor: 0xc8ff2e,
    trailStops: [
      'rgba(208, 255, 58, 0.92)',
      'rgba(255, 216, 77, 0.48)',
      'rgba(120, 255, 90, 0.0)',
    ],
  },
};

export function isValidOutfitId(val: unknown): val is OutfitId {
  return val === 'classic' || val === 'crimson' || val === 'moonlight' || val === 'volt';
}
