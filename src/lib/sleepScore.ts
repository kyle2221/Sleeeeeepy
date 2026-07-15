import type { ScoreComponent, ScoredNight, SleepScore, SleepSession } from './types';

/**
 * The Sleepi score — 0 to 100, built from six weighted components.
 *
 * | Component    | Max | What it rewards                                  |
 * |--------------|-----|--------------------------------------------------|
 * | Duration     | 30  | 7–9 h asleep (peak at 7.5–8.5 h)                  |
 * | Efficiency   | 20  | Time asleep vs time in bed (≥ 90 %)               |
 * | Deep sleep   | 15  | 12–24 % of the night in deep sleep                |
 * | REM sleep    | 15  | 17–28 % of the night in REM                       |
 * | Consistency  | 10  | Bedtime within ~20 min of your recent median      |
 * | Restfulness  | 10  | Few awakenings, falling asleep within ~20 min     |
 *
 * The 0–10 rating shown in chips (the Beli-style number) is total / 10.
 */

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

/** Trapezoid: 0 at/below zeroLo, 1 between idealLo..idealHi, 0 at/above zeroHi. */
function trapezoid(value: number, zeroLo: number, idealLo: number, idealHi: number, zeroHi: number): number {
  if (value <= zeroLo || value >= zeroHi) return 0;
  if (value < idealLo) return (value - zeroLo) / (idealLo - zeroLo);
  if (value <= idealHi) return 1;
  return (zeroHi - value) / (zeroHi - idealHi);
}

export function formatDuration(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = Math.round(mins % 60);
  return h > 0 ? `${h}h ${m.toString().padStart(2, '0')}m` : `${m}m`;
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

export function scoreSession(s: SleepSession, priorBedtimes: number[]): SleepScore {
  const components: ScoreComponent[] = [];
  const add = (key: string, label: string, max: number, fraction: number, detail: string) => {
    components.push({ key, label, max, points: Math.round(clamp01(fraction) * max), detail });
  };

  add(
    'duration',
    'Duration',
    30,
    trapezoid(s.minutesAsleep, 240, 450, 510, 680),
    `${formatDuration(s.minutesAsleep)} asleep`
  );

  const efficiency = s.minutesAsleep / Math.max(1, s.minutesInBed);
  add(
    'efficiency',
    'Efficiency',
    20,
    clamp01((efficiency - 0.7) / 0.2),
    `${Math.round(efficiency * 100)}% of time in bed`
  );

  const deepPct = s.stages.deep / Math.max(1, s.minutesAsleep);
  add('deep', 'Deep sleep', 15, trapezoid(deepPct, 0.04, 0.12, 0.24, 0.36), `${Math.round(deepPct * 100)}% of the night`);

  const remPct = s.stages.rem / Math.max(1, s.minutesAsleep);
  add('rem', 'REM sleep', 15, trapezoid(remPct, 0.07, 0.17, 0.28, 0.4), `${Math.round(remPct * 100)}% of the night`);

  if (priorBedtimes.length === 0) {
    add('consistency', 'Consistency', 10, 1, 'First tracked night');
  } else {
    const dev = Math.abs(s.bedtimeMinutes - median(priorBedtimes.slice(-7)));
    add(
      'consistency',
      'Consistency',
      10,
      1 - clamp01((dev - 20) / 100),
      `${Math.round(dev)}m from your usual bedtime`
    );
  }

  const restPenalty = s.awakenings * 0.14 + Math.max(0, s.latencyMin - 20) * 0.015;
  add(
    'restfulness',
    'Restfulness',
    10,
    1 - restPenalty,
    `${s.awakenings} wake-up${s.awakenings === 1 ? '' : 's'} · ${s.latencyMin}m to fall asleep`
  );

  const total = components.reduce((sum, c) => sum + c.points, 0);
  return { total, rating10: Math.round(total) / 10, components };
}

/** Score a chronologically-sorted history; each night is judged for
 *  consistency against the bedtimes that came before it. */
export function scoreHistory(sessions: SleepSession[]): ScoredNight[] {
  const priorBedtimes: number[] = [];
  return sessions.map((session) => {
    const score = scoreSession(session, priorBedtimes);
    priorBedtimes.push(session.bedtimeMinutes);
    return { session, score };
  });
}
