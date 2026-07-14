import type { SleepSession, StageMinutes, StageSegment, WearableId } from './types';

/**
 * Deterministic mock sleep data.
 *
 * Every provider adapter in this demo build returns simulated nights from a
 * seeded PRNG, so the app is fully explorable without OAuth credentials and
 * renders the same data on every launch. The seed is derived from the
 * provider id, which gives each wearable a distinct "sleep personality".
 */

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export interface SleepPersonality {
  /** Typical lights-out, minutes after 21:00. */
  bedtimeBase: number;
  bedtimeJitter: number;
  /** Typical number of ~90 minute sleep cycles. */
  cyclesBase: number;
  deepBias: number;
  remBias: number;
  /** 0–1 chance of a mid-night awakening per cycle. */
  wakeProne: number;
}

const pad2 = (n: number) => String(n).padStart(2, '0');

/** Convert "minutes after 21:00" to a wall-clock string, wrapping midnight. */
function clockFrom2100(minutesAfter2100: number): string {
  const total = (((21 * 60 + minutesAfter2100) % 1440) + 1440) % 1440;
  return `${pad2(Math.floor(total / 60))}:${pad2(total % 60)}`;
}

export function isoDaysAgo(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function formatDateLabel(dateISO: string): string {
  const [y, m, d] = dateISO.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

function generateNight(
  rng: () => number,
  dateISO: string,
  provider: WearableId,
  p: SleepPersonality
): SleepSession {
  const jitter = (range: number) => (rng() * 2 - 1) * range;

  const bedOffset = Math.round(p.bedtimeBase + jitter(p.bedtimeJitter));
  const latencyMin = Math.round(6 + rng() * 22);

  let cycles = p.cyclesBase;
  if (rng() < 0.3) cycles -= 1;
  if (rng() < 0.25) cycles += 1;
  cycles = Math.max(3, Math.min(6, cycles));

  const segments: StageSegment[] = [];
  let t = 0;
  const push = (stage: StageSegment['stage'], durationMin: number) => {
    const d = Math.round(durationMin);
    if (d <= 0) return;
    segments.push({ stage, startMin: t, durationMin: d });
    t += d;
  };

  for (let c = 0; c < cycles; c++) {
    push('light', 18 + rng() * 18);
    // Deep sleep dominates early cycles and fades later in the night.
    if (c < 3 || rng() < 0.45) {
      push('deep', Math.max(4, (26 - c * 7) * p.deepBias + jitter(5)));
    }
    push('light', 10 + rng() * 14);
    // REM grows across the night.
    push('rem', Math.max(5, (9 + c * 6) * p.remBias + jitter(5)));
    if (rng() < p.wakeProne) push('awake', 2 + rng() * 7);
  }

  const stages: StageMinutes = { deep: 0, rem: 0, light: 0, awake: 0 };
  for (const seg of segments) stages[seg.stage] += seg.durationMin;

  const minutesAsleep = stages.deep + stages.rem + stages.light;
  const tailInBed = Math.round(3 + rng() * 12);
  const minutesInBed = latencyMin + t + tailInBed;
  const awakenings = segments.filter((s) => s.stage === 'awake').length;

  return {
    id: `${provider}-${dateISO}`,
    dateISO,
    bedtime: clockFrom2100(bedOffset),
    waketime: clockFrom2100(bedOffset + minutesInBed),
    bedtimeMinutes: 9 * 60 + bedOffset,
    minutesInBed,
    minutesAsleep,
    latencyMin,
    awakenings,
    stages,
    segments,
    provider,
  };
}

/** Generate `nights` sessions ending with last night (wake date = today). */
export function generateHistory(
  provider: WearableId,
  personality: SleepPersonality,
  nights: number
): SleepSession[] {
  const rng = mulberry32(hashString(`sleepi:${provider}`));
  const sessions: SleepSession[] = [];
  for (let i = nights - 1; i >= 0; i--) {
    sessions.push(generateNight(rng, isoDaysAgo(i), provider, personality));
  }
  return sessions;
}
