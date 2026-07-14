/**
 * Sleepi design system — navy & white with Liquid Glass.
 *
 * Chart colors were validated for contrast + color-vision-deficiency
 * separation against the navy glass surface (#122649) with the dataviz
 * palette validator. The deep-sleep blue sits just under 3:1 contrast,
 * so every place it appears also shows a visible text label (minutes /
 * legend) — never color alone.
 */

export const colors = {
  // Navy scale (background world)
  navy950: '#040B1C',
  navy900: '#081633',
  navy850: '#0B1D3A',
  navy800: '#0E2447',
  navy700: '#143061',
  navy600: '#1E3F7C',

  // Ink (text on navy)
  white: '#FFFFFF',
  mist: 'rgba(255,255,255,0.72)',
  faint: 'rgba(255,255,255,0.45)',
  ghost: 'rgba(255,255,255,0.28)',

  // Accent
  ice: '#8FC1FF',
  iceDeep: '#5D9DF0',

  // Liquid Glass surfaces
  glassFill: 'rgba(255,255,255,0.07)',
  glassFillStrong: 'rgba(255,255,255,0.12)',
  glassBorder: 'rgba(255,255,255,0.14)',
  glassSheenTop: 'rgba(255,255,255,0.12)',
  glassSheenBottom: 'rgba(255,255,255,0.015)',

  // Sleep-stage palette (CVD-validated ordering: rem, awake, light, deep)
  stageDeep: '#2265BD',
  stageLight: '#4E92E8',
  stageRem: '#9085E9',
  stageAwake: '#C98500',

  // Single-hue series color for magnitude charts (weekly score bars)
  chartBar: '#4E92E8',
  chartBarMuted: 'rgba(78,146,232,0.38)',
  chartBaseline: 'rgba(255,255,255,0.18)',
  chartGrid: 'rgba(255,255,255,0.08)',

  // Deltas / status
  up: '#34C77B',
  down: '#E66767',

  gold: '#F5C64F',
  silver: '#C9D4E4',
  bronze: '#D89B6A',
} as const;

/** Score tiers — Beli-style rating chips. The 0–10 rating is always
 *  printed inside the chip, so the tier is never communicated by color alone. */
export interface Tier {
  id: 'dreamlike' | 'restful' | 'fair' | 'restless';
  label: string;
  min: number;
  chip: string;
  chipText: string;
}

export const tiers: Tier[] = [
  { id: 'dreamlike', label: 'Dreamlike', min: 85, chip: '#0CA30C', chipText: '#FFFFFF' },
  { id: 'restful', label: 'Restful', min: 70, chip: '#8DB600', chipText: '#081633' },
  { id: 'fair', label: 'Fair', min: 55, chip: '#FAB219', chipText: '#081633' },
  { id: 'restless', label: 'Restless', min: 0, chip: '#D03B3B', chipText: '#FFFFFF' },
];

export function tierForScore(score: number): Tier {
  return tiers.find((t) => score >= t.min) ?? tiers[tiers.length - 1];
}

export const stageMeta = [
  { key: 'awake', label: 'Awake', color: colors.stageAwake },
  { key: 'rem', label: 'REM', color: colors.stageRem },
  { key: 'light', label: 'Light', color: colors.stageLight },
  { key: 'deep', label: 'Deep', color: colors.stageDeep },
] as const;

export type StageKey = (typeof stageMeta)[number]['key'];

export const radii = {
  card: 24,
  chip: 10,
  bar: 4,
} as const;

export const spacing = {
  screen: 20,
  card: 18,
  gap: 14,
} as const;

/** Max content width so iPad / large screens get a centered column, not stretched cards. */
export const CONTENT_MAX_WIDTH = 720;

export const type = {
  hero: { fontSize: 34, fontWeight: '800' as const, color: colors.white, letterSpacing: 0.2 },
  title: { fontSize: 22, fontWeight: '700' as const, color: colors.white },
  body: { fontSize: 15, color: colors.mist, lineHeight: 22 },
  section: {
    fontSize: 12,
    fontWeight: '700' as const,
    color: colors.faint,
    letterSpacing: 1.4,
    textTransform: 'uppercase' as const,
  },
};
