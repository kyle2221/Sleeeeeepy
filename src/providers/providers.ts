import { generateHistory, type SleepPersonality } from '../lib/mock';
import type { SleepSession, WearableId } from '../lib/types';

/**
 * Wearable integrations.
 *
 * This demo build ships with simulated data so every feature works without
 * API credentials. Each adapter documents the real integration path:
 *
 * — Fitbit / Google Pixel Watch —
 *   OAuth 2.0 (PKCE) against https://www.fitbit.com/oauth2/authorize with the
 *   `sleep` scope, then GET https://api.fitbit.com/1.2/user/-/sleep/date/{date}.json
 *   which returns levels (deep/light/rem/wake) with 30-second granularity.
 *
 * — Apple Watch —
 *   HealthKit on-device: request read access to
 *   HKCategoryTypeIdentifierSleepAnalysis and query samples whose values are
 *   asleepDeep / asleepREM / asleepCore / awake (iOS 16+). Use a library such
 *   as `react-native-health` or a custom Expo module; requires the
 *   NSHealthShareUsageDescription string already present in app.json and a
 *   development build (HealthKit is not available in Expo Go).
 *
 * — WHOOP —
 *   OAuth 2.0 against https://api.prod.whoop.com/oauth/oauth2/auth with the
 *   `read:sleep` scope, then GET /developer/v2/activity/sleep which returns
 *   sleep stage summaries (slow-wave, REM, light, awake) per sleep activity.
 *
 * — Samsung Galaxy Watch —
 *   On Android, Samsung Health syncs sleep sessions to Health Connect: read
 *   `SleepSessionRecord` (with stage types DEEP / REM / LIGHT / AWAKE) via
 *   `react-native-health-connect`. On iOS, Samsung Health can export to
 *   Apple Health, which flows through the HealthKit path above.
 */

export interface WearableInfo {
  id: WearableId;
  name: string;
  maker: string;
  /** Ionicons glyph name. */
  icon: string;
  devices: string;
  personality: SleepPersonality;
}

export const wearables: WearableInfo[] = [
  {
    id: 'fitbit',
    name: 'Fitbit',
    maker: 'Google',
    icon: 'watch-outline',
    devices: 'Sense · Versa · Charge · Pixel Watch',
    personality: { bedtimeBase: 110, bedtimeJitter: 40, cyclesBase: 5, deepBias: 1.0, remBias: 1.0, wakeProne: 0.35 },
  },
  {
    id: 'apple',
    name: 'Apple Watch',
    maker: 'Apple Health',
    icon: 'logo-apple',
    devices: 'Series 4+ · Ultra · SE',
    personality: { bedtimeBase: 95, bedtimeJitter: 30, cyclesBase: 5, deepBias: 1.05, remBias: 1.1, wakeProne: 0.3 },
  },
  {
    id: 'whoop',
    name: 'WHOOP',
    maker: 'WHOOP',
    icon: 'pulse-outline',
    devices: '4.0 · MG',
    personality: { bedtimeBase: 150, bedtimeJitter: 55, cyclesBase: 4, deepBias: 1.15, remBias: 0.95, wakeProne: 0.45 },
  },
  {
    id: 'samsung',
    name: 'Galaxy Watch',
    maker: 'Samsung Health',
    icon: 'watch',
    devices: 'Watch4–Watch7 · Ultra',
    personality: { bedtimeBase: 75, bedtimeJitter: 35, cyclesBase: 5, deepBias: 0.95, remBias: 1.05, wakeProne: 0.32 },
  },
];

export function wearableInfo(id: WearableId): WearableInfo {
  const found = wearables.find((w) => w.id === id);
  if (!found) throw new Error(`Unknown wearable: ${id}`);
  return found;
}

const NIGHTS_OF_HISTORY = 28;

/** Simulates the OAuth hand-off + first sync, then returns sleep history. */
export async function connectAndFetch(id: WearableId): Promise<SleepSession[]> {
  const info = wearableInfo(id);
  await new Promise((resolve) => setTimeout(resolve, 900));
  return generateHistory(id, info.personality, NIGHTS_OF_HISTORY);
}

/** Silent refresh used on app launch for an already-connected wearable. */
export function fetchCached(id: WearableId): SleepSession[] {
  const info = wearableInfo(id);
  return generateHistory(id, info.personality, NIGHTS_OF_HISTORY);
}
