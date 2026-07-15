import { hashString, mulberry32 } from './mock';
import type { Championship, ChampionshipPlayer, ScoredNight, Trophy, TrophyKind } from './types';

/**
 * The Sleep Championships.
 *
 * Every week (Monday 00:00 → Sunday 23:59, local time) you're drawn into an
 * 8-player bracket inside your league. Championship points = your average
 * nightly Sleepi score this week + a small streak bonus (0.5 pts per streak
 * night, capped at 7). Finish top-3 when the week closes and a digital
 * trophy lands in your cabinet: the Golden Pillow, Silver Duvet, or Bronze
 * Blanket. Champions are promoted a league; last place drops one.
 *
 * In this demo build, opponents are deterministic simulations seeded by the
 * week — in production they would be real Sleepi players matched by league.
 */

export const leagues = [
  { name: 'Pillow League', icon: 'cloud-outline' },
  { name: 'Duvet Division', icon: 'layers-outline' },
  { name: 'Cloud Circuit', icon: 'partly-sunny-outline' },
  { name: 'Dream League', icon: 'sparkles-outline' },
  { name: 'REM Royalty', icon: 'diamond-outline' },
] as const;

const OPPONENT_NAMES = [
  'LunaMoth',
  'SnoozeQueen',
  'Captain Zzz',
  'DuvetDiva',
  'NocturnalNed',
  'DreamWeaver77',
  'SirSnoozalot',
  'MidnightMags',
  'PillowPilot',
  'CountSheepula',
  'TheNapKing',
  'BlanketBandit',
  'SnoreLord',
  'HushHazel',
];

const DAY_MS = 24 * 60 * 60 * 1000;

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/** Monday 00:00 of the week containing `d`. */
export function mondayOf(d: Date): Date {
  const day = startOfDay(d);
  const offset = (day.getDay() + 6) % 7; // Mon=0 … Sun=6
  return new Date(day.getTime() - offset * DAY_MS);
}

const pad2 = (n: number) => String(n).padStart(2, '0');
const iso = (d: Date) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;

function weekLabel(monday: Date): string {
  return `Week of ${monday.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`;
}

function averageScore(nights: ScoredNight[]): number {
  if (!nights.length) return 0;
  return nights.reduce((s, n) => s + n.score.total, 0) / nights.length;
}

export function leagueForAverage(avg: number): (typeof leagues)[number] {
  if (avg < 60) return leagues[0];
  if (avg < 68) return leagues[1];
  if (avg < 76) return leagues[2];
  if (avg < 84) return leagues[3];
  return leagues[4];
}

function nightsInWeek(nights: ScoredNight[], monday: Date): ScoredNight[] {
  const start = iso(monday);
  const end = iso(new Date(monday.getTime() + 6 * DAY_MS));
  return nights.filter((n) => n.session.dateISO >= start && n.session.dateISO <= end);
}

function simulatedField(
  monday: Date,
  baseline: number,
  streakDays: number,
  yourPoints: number,
  username: string
): ChampionshipPlayer[] {
  const rng = mulberry32(hashString(`sleepi:week:${iso(monday)}`));
  const pool = [...OPPONENT_NAMES];
  const players: ChampionshipPlayer[] = [];
  for (let i = 0; i < 7; i++) {
    const name = pool.splice(Math.floor(rng() * pool.length), 1)[0];
    players.push({
      id: `sim-${name}`,
      name,
      points: Math.round((baseline + (rng() * 2 - 1) * 14) * 10) / 10,
      streakDays: Math.floor(rng() * 9),
      movement: Math.floor(rng() * 5) - 2,
      isYou: false,
    });
  }
  players.push({
    id: 'you',
    name: username,
    points: Math.round(yourPoints * 10) / 10,
    streakDays,
    movement: 0,
    isYou: true,
  });
  return players.sort((a, b) => b.points - a.points);
}

export function currentChampionship(
  nights: ScoredNight[],
  username: string,
  streakDays: number
): Championship {
  const now = new Date();
  const monday = mondayOf(now);

  const recentAvg = averageScore(nights.slice(-14));
  const league = leagueForAverage(recentAvg);

  const thisWeek = nightsInWeek(nights, monday);
  const scoring = thisWeek.length ? thisWeek : nights.slice(-3);
  const yourPoints = averageScore(scoring) + Math.min(streakDays, 7) * 0.5;

  // Simulated rivals hover around your league's mid-band so races stay close.
  const players = simulatedField(monday, Math.max(55, recentAvg - 2), streakDays, yourPoints, username);
  const yourRank = players.findIndex((p) => p.isYou) + 1;

  const end = new Date(monday.getTime() + 7 * DAY_MS); // next Monday 00:00
  const msLeft = Math.max(0, end.getTime() - now.getTime());
  const d = Math.floor(msLeft / DAY_MS);
  const h = Math.floor((msLeft % DAY_MS) / (60 * 60 * 1000));
  const endsInLabel = d > 0 ? `Ends in ${d}d ${h}h` : `Ends in ${h}h`;

  return {
    leagueName: league.name,
    leagueIcon: league.icon,
    weekLabel: weekLabel(monday),
    endsInLabel,
    players,
    yourRank,
  };
}

const TROPHY_META: Record<TrophyKind, { title: string }> = {
  gold: { title: 'Golden Pillow' },
  silver: { title: 'Silver Duvet' },
  bronze: { title: 'Bronze Blanket' },
};

export function trophyTitle(kind: TrophyKind): string {
  return TROPHY_META[kind].title;
}

/** Replay past completed weeks against their simulated fields to build the
 *  trophy cabinet. Deterministic: the same history yields the same cabinet. */
export function trophyCabinet(nights: ScoredNight[], username: string): Trophy[] {
  const trophies: Trophy[] = [];
  const thisMonday = mondayOf(new Date());

  for (let weeksBack = 1; weeksBack <= 8; weeksBack++) {
    const monday = new Date(thisMonday.getTime() - weeksBack * 7 * DAY_MS);
    const weekNights = nightsInWeek(nights, monday);
    if (weekNights.length < 3) continue; // not enough data to have competed

    const yourPoints = averageScore(weekNights);
    // Past fields are seeded slightly softer, so a solid sleeper medals often.
    const players = simulatedField(monday, Math.max(52, yourPoints - 8), 0, yourPoints, username);
    const rank = players.findIndex((p) => p.isYou) + 1;
    if (rank > 3) continue;

    const kind: TrophyKind = rank === 1 ? 'gold' : rank === 2 ? 'silver' : 'bronze';
    const league = leagueForAverage(yourPoints);
    trophies.push({
      id: `trophy-${iso(monday)}`,
      kind,
      title: TROPHY_META[kind].title,
      subtitle: `${weekLabel(monday)} · ${league.name}`,
    });
  }

  return trophies;
}
