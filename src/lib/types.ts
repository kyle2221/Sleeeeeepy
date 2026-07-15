export type WearableId = 'fitbit' | 'apple' | 'whoop' | 'samsung';

export interface StageMinutes {
  deep: number;
  rem: number;
  light: number;
  awake: number;
}

export type StageName = keyof StageMinutes;

/** One contiguous run of a single sleep stage, offset from sleep onset. */
export interface StageSegment {
  stage: StageName;
  startMin: number;
  durationMin: number;
}

export interface SleepSession {
  id: string;
  /** Wake-up date, YYYY-MM-DD. */
  dateISO: string;
  /** "23:12" — display only. */
  bedtime: string;
  waketime: string;
  /** Bedtime expressed as minutes after 12:00 noon, so nights that cross
   *  midnight compare cleanly for the consistency score. */
  bedtimeMinutes: number;
  minutesInBed: number;
  minutesAsleep: number;
  latencyMin: number;
  awakenings: number;
  stages: StageMinutes;
  segments: StageSegment[];
  provider: WearableId;
}

export interface ScoreComponent {
  key: string;
  label: string;
  points: number;
  max: number;
  detail: string;
}

export interface SleepScore {
  total: number;
  /** Beli-style 0–10 rating shown in chips. */
  rating10: number;
  components: ScoreComponent[];
}

export interface ScoredNight {
  session: SleepSession;
  score: SleepScore;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
}

export interface ChampionshipPlayer {
  id: string;
  name: string;
  /** Weekly championship points (avg nightly score + streak bonus). */
  points: number;
  streakDays: number;
  /** Rank movement since yesterday: positive = climbed. */
  movement: number;
  isYou: boolean;
}

export interface Championship {
  leagueName: string;
  leagueIcon: string;
  weekLabel: string;
  endsInLabel: string;
  players: ChampionshipPlayer[];
  yourRank: number;
}

export type TrophyKind = 'gold' | 'silver' | 'bronze';

export interface Trophy {
  id: string;
  kind: TrophyKind;
  title: string;
  subtitle: string;
}
