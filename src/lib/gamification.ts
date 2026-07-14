import type { Badge, ScoredNight } from './types';

/** A night "counts" toward streaks when it reaches the Restful tier. */
const STREAK_THRESHOLD = 70;

export const levelTitles = [
  'Drowsy Beginner',
  'Nap Apprentice',
  'Slumber Scout',
  'Dozing Adept',
  'Dream Chaser',
  'Night Sage',
  'Moonlit Master',
  'REM Royalty',
];

export interface LevelInfo {
  level: number;
  title: string;
  xp: number;
  xpIntoLevel: number;
  xpForNext: number;
  progress: number;
}

export function xpFromNights(nights: ScoredNight[]): number {
  return nights.reduce((xp, n) => xp + Math.round(n.score.total * 1.2), 0);
}

export function levelInfo(xp: number): LevelInfo {
  let level = 1;
  let remaining = xp;
  let cost = 400;
  while (remaining >= cost && level < 99) {
    remaining -= cost;
    level += 1;
    cost = 400 + level * 200;
  }
  return {
    level,
    title: levelTitles[Math.min(level - 1, levelTitles.length - 1)],
    xp,
    xpIntoLevel: remaining,
    xpForNext: cost,
    progress: remaining / cost,
  };
}

export function currentStreak(nights: ScoredNight[]): number {
  let streak = 0;
  for (let i = nights.length - 1; i >= 0; i--) {
    if (nights[i].score.total >= STREAK_THRESHOLD) streak += 1;
    else break;
  }
  return streak;
}

export function evaluateBadges(nights: ScoredNight[]): Badge[] {
  const bedtimes = nights.map((n) => n.session.bedtimeMinutes);
  const last7 = bedtimes.slice(-7);
  const bedtimeSpread = last7.length ? Math.max(...last7) - Math.min(...last7) : Infinity;

  return [
    {
      id: 'deep-diver',
      name: 'Deep Diver',
      description: 'Spend 22% of a night in deep sleep',
      icon: 'water',
      earned: nights.some((n) => n.session.stages.deep / Math.max(1, n.session.minutesAsleep) >= 0.22),
    },
    {
      id: 'early-bird',
      name: 'Early Bird',
      description: 'Lights out before 10:30 pm, three times',
      icon: 'sunny',
      earned: nights.filter((n) => n.session.bedtimeMinutes < 630).length >= 3,
    },
    {
      id: 'clockwork',
      name: 'Clockwork',
      description: 'Keep a week of bedtimes within 45 minutes',
      icon: 'time',
      earned: bedtimeSpread <= 45,
    },
    {
      id: 'marathon',
      name: 'Marathon Sleeper',
      description: 'Sleep 8h 30m in a single night',
      icon: 'bed',
      earned: nights.some((n) => n.session.minutesAsleep >= 510),
    },
    {
      id: 'hot-streak',
      name: 'Hot Streak',
      description: 'Five Restful-or-better nights in a row',
      icon: 'flame',
      earned: currentStreak(nights) >= 5,
    },
    {
      id: 'dreamlike',
      name: 'Dreamlike Debut',
      description: 'Score 85+ on a single night',
      icon: 'sparkles',
      earned: nights.some((n) => n.score.total >= 85),
    },
    {
      id: 'century',
      name: 'Century Club',
      description: 'Track 100 nights with Sleepi',
      icon: 'infinite',
      earned: nights.length >= 100,
    },
  ];
}
