import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { GlassCard } from '../../src/components/GlassCard';
import { ScoreRing } from '../../src/components/ScoreRing';
import { Screen } from '../../src/components/Screen';
import { SectionHeader } from '../../src/components/SectionHeader';
import { StageBars } from '../../src/components/StageBars';
import { StageTimeline } from '../../src/components/StageTimeline';
import { currentStreak, levelInfo, xpFromNights } from '../../src/lib/gamification';
import { formatDateLabel } from '../../src/lib/mock';
import { formatDuration, scoreHistory } from '../../src/lib/sleepScore';
import { wearableInfo } from '../../src/providers/providers';
import { useApp } from '../../src/state/AppState';
import { colors, type } from '../../src/theme/theme';

function greeting(): string {
  const h = new Date().getHours();
  if (h < 5) return 'Still up';
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function TonightScreen() {
  const { sessions, username, wearable } = useApp();
  const nights = useMemo(() => scoreHistory(sessions), [sessions]);

  if (!nights.length || !wearable) {
    return (
      <Screen tabbed>
        <Text style={type.title}>Syncing your nights…</Text>
      </Screen>
    );
  }

  const latest = nights[nights.length - 1];
  const { session, score } = latest;
  const streak = currentStreak(nights);
  const level = levelInfo(xpFromNights(nights));
  const provider = wearableInfo(wearable);

  const stats = [
    { icon: 'bed-outline', label: 'Time asleep', value: formatDuration(session.minutesAsleep) },
    {
      icon: 'speedometer-outline',
      label: 'Efficiency',
      value: `${Math.round((session.minutesAsleep / Math.max(1, session.minutesInBed)) * 100)}%`,
    },
    { icon: 'moon-outline', label: 'Bedtime', value: session.bedtime },
    { icon: 'sunny-outline', label: 'Wake up', value: session.waketime },
  ] as const;

  return (
    <Screen tabbed>
      <Text style={styles.greeting}>
        {greeting()}, {username}
      </Text>
      <Text style={styles.synced}>
        {provider.name} · synced {formatDateLabel(session.dateISO)}
      </Text>

      <View style={styles.ringWrap}>
        <ScoreRing score={score.total} />
      </View>

      <View style={styles.statGrid}>
        {stats.map((stat) => (
          <GlassCard key={stat.label} style={styles.statTile}>
            <Ionicons name={stat.icon as never} size={18} color={colors.ice} />
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </GlassCard>
        ))}
      </View>

      <SectionHeader title="Last night" detail={`${session.bedtime} → ${session.waketime}`} />
      <GlassCard>
        <StageTimeline segments={session.segments} bedtime={session.bedtime} waketime={session.waketime} />
        <View style={styles.stageDivider} />
        <StageBars stages={session.stages} />
      </GlassCard>

      <SectionHeader title="Your journey" />
      <View style={styles.journeyRow}>
        <GlassCard style={styles.journeyCard}>
          <View style={styles.streakRow}>
            <Ionicons name="flame" size={22} color={streak > 0 ? colors.gold : colors.ghost} />
            <Text style={styles.streakValue}>{streak}</Text>
          </View>
          <Text style={styles.statLabel}>night streak</Text>
          <Text style={styles.journeyHint}>Score 70+ to keep it alive</Text>
        </GlassCard>
        <GlassCard style={styles.journeyCard}>
          <Text style={styles.levelTitle}>
            Lv {level.level} · {level.title}
          </Text>
          <View style={styles.xpTrack}>
            <View style={[styles.xpFill, { width: `${Math.round(level.progress * 100)}%` }]} />
          </View>
          <Text style={styles.journeyHint}>
            {level.xpIntoLevel} / {level.xpForNext} XP to next level
          </Text>
        </GlassCard>
      </View>

      <SectionHeader title="Score breakdown" />
      <GlassCard>
        {score.components.map((c, i) => (
          <View key={c.key} style={[styles.componentRow, i > 0 && styles.componentSpacing]}>
            <View style={styles.componentHead}>
              <Text style={styles.componentLabel}>{c.label}</Text>
              <Text style={styles.componentPoints}>
                {c.points}
                <Text style={styles.componentMax}> / {c.max}</Text>
              </Text>
            </View>
            <View style={styles.componentTrack}>
              <View style={[styles.componentFill, { width: `${(c.points / c.max) * 100}%` }]} />
            </View>
            <Text style={styles.componentDetail}>{c.detail}</Text>
          </View>
        ))}
      </GlassCard>

      <Text style={styles.disclaimer}>
        Sleepi is a wellness game, not a medical device.{' '}
        <Link href="/legal/disclaimer" style={styles.disclaimerLink}>
          Read the Sleep Disclaimer
        </Link>
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  greeting: { ...type.hero, marginTop: 8 },
  synced: { color: colors.faint, fontSize: 13, marginTop: 4 },
  ringWrap: { marginTop: 24, marginBottom: 8 },
  statGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 14 },
  statTile: { flexGrow: 1, flexBasis: '46%' },
  statValue: { color: colors.white, fontSize: 22, fontWeight: '800', marginTop: 8 },
  statLabel: { color: colors.faint, fontSize: 12, marginTop: 2 },
  stageDivider: { height: 18 },
  journeyRow: { flexDirection: 'row', gap: 10 },
  journeyCard: { flex: 1 },
  streakRow: { flexDirection: 'row', alignItems: 'center', columnGap: 6 },
  streakValue: { color: colors.white, fontSize: 28, fontWeight: '800' },
  journeyHint: { color: colors.ghost, fontSize: 11, marginTop: 6 },
  levelTitle: { color: colors.white, fontSize: 14, fontWeight: '700' },
  xpTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.navy700,
    marginTop: 10,
    overflow: 'hidden',
  },
  xpFill: { height: '100%', borderRadius: 4, backgroundColor: colors.ice },
  componentRow: {},
  componentSpacing: { marginTop: 16 },
  componentHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  componentLabel: { color: colors.white, fontSize: 14, fontWeight: '600' },
  componentPoints: { color: colors.white, fontSize: 14, fontWeight: '800', fontVariant: ['tabular-nums'] },
  componentMax: { color: colors.faint, fontWeight: '500' },
  componentTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.navy700,
    marginTop: 6,
    overflow: 'hidden',
  },
  componentFill: { height: '100%', borderRadius: 3, backgroundColor: colors.iceDeep },
  componentDetail: { color: colors.faint, fontSize: 12, marginTop: 4 },
  disclaimer: { color: colors.ghost, fontSize: 12, textAlign: 'center', marginTop: 28, lineHeight: 18 },
  disclaimerLink: { color: colors.ice, textDecorationLine: 'underline' },
});
