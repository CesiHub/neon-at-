export type DistrictId = 'downtown' | 'industrial' | 'atriums' | 'spire';

export interface DistrictTheme {
  id: DistrictId;
  index: number;
  // Sky & atmospheric fog palette
  bgColor: number;
  fogColor: number;
  fogDensity: number;
  skyTop: number;
  skyMid: number;
  skyHorizon: number;
  neonFillColor: number;
  neonFillIntensity: number;
  // Rooftop trim & accent palette
  trimPrimaryBase: number;
  trimPrimaryPeak: number;
  trimSecondaryBase: number;
  trimSecondaryPeak: number;
  wallEmissive: number;
  facadeEmissive: number;
  rooftopTint: number;
  // HUD banner accent CSS color
  hudAccent: string;
}

export const DISTRICT_LENGTH_METERS = 420;

export const DISTRICT_ORDER: DistrictId[] = ['downtown', 'industrial', 'atriums', 'spire'];

export const DISTRICTS: Record<DistrictId, DistrictTheme> = {
  downtown: {
    id: 'downtown',
    index: 0,
    bgColor: 0x070d1e,
    fogColor: 0x09132a,
    fogDensity: 0.0064,
    skyTop: 0x040714,
    skyMid: 0x0d1c3d,
    skyHorizon: 0x162b54,
    neonFillColor: 0xff52b8,
    neonFillIntensity: 0.75,
    trimPrimaryBase: 0x3ad6f5,
    trimPrimaryPeak: 0x96fbff,
    trimSecondaryBase: 0xe63eb5,
    trimSecondaryPeak: 0xff92e4,
    wallEmissive: 0x134a78,
    facadeEmissive: 0x1f3a66,
    rooftopTint: 0x9cb8d8,
    hudAccent: '#48e5ff',
  },
  industrial: {
    id: 'industrial',
    index: 1,
    bgColor: 0x120d1a,
    fogColor: 0x1d1424,
    fogDensity: 0.0072,
    skyTop: 0x09060f,
    skyMid: 0x1e1526,
    skyHorizon: 0x36222c,
    neonFillColor: 0xff8c38,
    neonFillIntensity: 0.92,
    trimPrimaryBase: 0xff9234,
    trimPrimaryPeak: 0xffcf78,
    trimSecondaryBase: 0x26d8b4,
    trimSecondaryPeak: 0x8effe8,
    wallEmissive: 0x5c2e14,
    facadeEmissive: 0x3c2824,
    rooftopTint: 0xb2a69c,
    hudAccent: '#ff9c38',
  },
  atriums: {
    id: 'atriums',
    index: 2,
    bgColor: 0x071326,
    fogColor: 0x0d1e3b,
    fogDensity: 0.0058,
    skyTop: 0x040a1a,
    skyMid: 0x102448,
    skyHorizon: 0x1e3866,
    neonFillColor: 0xb46eff,
    neonFillIntensity: 0.86,
    trimPrimaryBase: 0x62f2ff,
    trimPrimaryPeak: 0xc2fcff,
    trimSecondaryBase: 0xa864ff,
    trimSecondaryPeak: 0xdcb8ff,
    wallEmissive: 0x243a78,
    facadeEmissive: 0x26447a,
    rooftopTint: 0xaac8ea,
    hudAccent: '#b87aff',
  },
  spire: {
    id: 'spire',
    index: 3,
    bgColor: 0x060714,
    fogColor: 0x120f24,
    fogDensity: 0.0056,
    skyTop: 0x02030a,
    skyMid: 0x12122b,
    skyHorizon: 0x2a1836,
    neonFillColor: 0xff4668,
    neonFillIntensity: 0.9,
    trimPrimaryBase: 0xffcf48,
    trimPrimaryPeak: 0xfff0a6,
    trimSecondaryBase: 0xff3b6b,
    trimSecondaryPeak: 0xff98b2,
    wallEmissive: 0x4c1b36,
    facadeEmissive: 0x2a2248,
    rooftopTint: 0x9ca8c6,
    hudAccent: '#ffd866',
  },
};

export function getDistrictForDistance(meters: number): DistrictTheme {
  const idx = Math.floor(Math.max(0, meters) / DISTRICT_LENGTH_METERS) % DISTRICT_ORDER.length;
  return DISTRICTS[DISTRICT_ORDER[idx]];
}
