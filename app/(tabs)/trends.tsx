import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { GlassCard } from '../../src/components/GlassCard';
import { RatingChip } from '../../src/components/RatingChip';
import { Screen } from '../../src/components/Screen';
import { SectionHeader } from '../../src/components/SectionHeader';
import { WeekChart } from '../../src/components/WeekChart';
import { formatDateLabel } from '../../src/lib/mock';
import { formatDuration, scoreHistory } from '../../src/lib/sleepScore';
import type { ScoredNight } from '../../src/lib/types';
import { useApp } from '../../src/state/AppState';
import { colors, tierForScore, type } from '../../src/theme/theme';

function NightRow({
  night,
  leading,
  isLast,
}: {
  night: ScoredNight;
  leading: string;
  isLast: boolean;
}) {
  const { session, score } = night;
  return (
    <View style={[styles.nightRow, !isLast && styles.nightDivider]}>
      <Text style={styles.nightLeading}>{leading}</Text>
      <View style={styles.nightText}>
        <Text style={styles.nightDate}>{formatDateLabel(session.dateISO)}</Text>
        <Text style={styles.nightSub}>
          {tierForScore(score.total).label} · {formatDuration(session.minutesAsleep)} ·{' '}
          {session.bedtime}–{session.waketime}
        </Text>
      </View>
      <RatingChip score={score.total} />
    </View>
  );
}

export default function TrendsScreen() {
  const { sessions } = useApp();
  const nights = useMemo(() => scoreHistory(sessions), [sessions]);

  const week = nights.slice(-7);
  const avgScore = week.length
    ? Math.round(week.reduce((s, n) => s + n.score.total, 0) / week.length)
    : 0;
  const avgSleep = week.length
    ? Math.round(week.reduce((s, n) => s + n.session.minutesAsleep, 0) / week.length)
    : 0;
  const bestWeekNight = week.length ? Math.max(...week.map((n) => n.score.total)) : 0;

  const topNights = [...nights].sort((a, b) => b.score.total - a.score.total).slice(0, 5);
  const history = [...nights].reverse();

  return (
    <Screen tabbed>
      <Text style={type.hero}>Trends</Text>
      <Text style={styles.sub}>Every night, ranked — like your favorite restaurants, but in bed.</Text>

      <SectionHeader title="This week" />
      <View style={styles.statRow}>
        <GlassCard style={styles.statTile}>
          <Text style={styles.statValue}>{avgScore}</Text>
          <Text style={styles.statLabel}>avg score</Text>
        </GlassCard>
        <GlassCard style={styles.statTile}>
          <Text style={styles.statValue}>{formatDuration(avgSleep)}</Text>
          <Text style={styles.statLabel}>avg sleep</Text>
        </GlassCard>
        <GlassCard style={styles.statTile}>
          <Text style={styles.statValue}>{bestWeekNight}</Text>
          <Text style={styles.statLabel}>best night</Text>
        </GlassCard>
      </View>

      <SectionHeader title="Sleep score — last 7 nights" />
      <GlassCard>
        <WeekChart nights={nights} />
      </GlassCard>

      <SectionHeader title="Your top nights" detail="all-time" />
      <GlassCard padded={false}>
        {topNights.map((night, i) => (
          <NightRow
            key={night.session.id}
            night={night}
            leading={`#${i + 1}`}
            isLast={i === topNights.length - 1}
          />
        ))}
      </GlassCard>

      <SectionHeader title="History" detail={`${history.length} nights`} />
      <GlassCard padded={false}>
        {history.map((night, i) => (
          <NightRow
            key={night.session.id}
            night={night}
            leading={night.session.dateISO.slice(8)}
            isLast={i === history.length - 1}
          />
        ))}
      </GlassCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  sub: { color: colors.faint, fontSize: 13, marginTop: 4 },
  statRow: { flexDirection: 'row', gap: 10 },
  statTile: { flex: 1, alignItems: 'center' },
  statValue: { color: colors.white, fontSize: 20, fontWeight: '800' },
  statLabel: { color: colors.faint, fontSize: 11, marginTop: 2 },
  nightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  nightDivider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.glassBorder },
  nightLeading: {
    width: 34,
    color: colors.ice,
    fontSize: 15,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  nightText: { flex: 1, marginRight: 10 },
  nightDate: { color: colors.white, fontSize: 15, fontWeight: '600' },
  nightSub: { color: colors.faint, fontSize: 12, marginTop: 2 },
});
