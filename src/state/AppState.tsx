import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';

import { connectAndFetch, fetchCached } from '../providers/providers';
import type { SleepSession, WearableId } from '../lib/types';

interface PersistedState {
  legalAcceptedAt: string | null;
  wearable: WearableId | null;
  username: string;
}

interface AppState extends PersistedState {
  hydrated: boolean;
  connecting: boolean;
  sessions: SleepSession[];
  acceptLegal: () => void;
  connect: (id: WearableId) => Promise<void>;
  setUsername: (name: string) => void;
  disconnect: () => Promise<void>;
}

const STORAGE_KEY = 'sleepi:state:v1';

const defaults: PersistedState = {
  legalAcceptedAt: null,
  wearable: null,
  username: 'Dreamer',
};

const AppStateContext = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [persisted, setPersisted] = useState<PersistedState>(defaults);
  const [sessions, setSessions] = useState<SleepSession[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const skipNextSave = useRef(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const saved = { ...defaults, ...(JSON.parse(raw) as Partial<PersistedState>) };
          setPersisted(saved);
          // Sessions are regenerated (deterministically) rather than cached,
          // so "last night" always lines up with today's date.
          if (saved.wearable) setSessions(fetchCached(saved.wearable));
        }
      } catch {
        // Corrupt state: fall back to defaults and let onboarding run again.
      } finally {
        setHydrated(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (skipNextSave.current) {
      skipNextSave.current = false;
      return;
    }
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(persisted)).catch(() => {});
  }, [persisted, hydrated]);

  const value = useMemo<AppState>(
    () => ({
      ...persisted,
      hydrated,
      connecting,
      sessions,
      acceptLegal: () =>
        setPersisted((p) => (p.legalAcceptedAt ? p : { ...p, legalAcceptedAt: new Date().toISOString() })),
      connect: async (id: WearableId) => {
        setConnecting(true);
        try {
          const fetched = await connectAndFetch(id);
          setSessions(fetched);
          setPersisted((p) => ({
            ...p,
            wearable: id,
            legalAcceptedAt: p.legalAcceptedAt ?? new Date().toISOString(),
          }));
        } finally {
          setConnecting(false);
        }
      },
      setUsername: (name: string) => {
        const trimmed = name.trim().slice(0, 24);
        if (trimmed) setPersisted((p) => ({ ...p, username: trimmed }));
      },
      disconnect: async () => {
        setSessions([]);
        setPersisted({ ...defaults });
        await AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
      },
    }),
    [persisted, hydrated, connecting, sessions]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useApp must be used inside <AppStateProvider>');
  return ctx;
}
