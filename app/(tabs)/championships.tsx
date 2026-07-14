import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { GlassCard } from '../../src/components/GlassCard';
import { LeaderboardRow } from '../../src/components/LeaderboardRow';
import { PillowButton } from '../../src/components/PillowButton';
import { Screen } from '../../src/components/Screen';
import { SectionHeader } from '../../src/components/SectionHeader';
import { currentChampionship } from '../../src/lib/championships';
import { currentStreak } from '../../src/lib/gamification';
import { scoreHistory } from '../../src/lib/sleepScore';
import { useApp } from '../../src/state/AppState';
import { colors, type } from '../../src/theme/theme';

const PRIZES = [
  { icon: 'trophy', color: colors.gold, name: 'Golden Pillow', place: '1st' },
  { icon: 'trophy', color: colors.silver, name: 'Silver Duvet', place: '2nd' },
  { icon: 'trophy', color: colors.bronze, name: 'Bronze Blanket', place: '3rd' },
] as const;

export default function ChampionshipsScreen() {
  const router = useRouter();
  const { sessions, username } = useApp();
  const nights = useMemo(() => scoreHistory(sessions), [sessions]);
  const streak = currentStreak(nights);
  const champ = useMemo(
    () => currentChampionship(nights, username, streak),
    [nights, username, streak]
  );

  return (
    <Screen tabbed>
      <Text style={type.hero}>Sleep Championships</Text>
      <Text style={styles.sub}>Eight sleepers. Seven nights. One Golden Pillow.</Text>

      <GlassCard style={styles.leagueCard}>
        <View style={styles.leagueRow}>
          <View style={styles.leagueIcon}>
            <Ionicons name={champ.leagueIcon as never} size={26} color={colors.ice} />
          </View>
          <View style={styles.leagueText}>
            <Text style={styles.leagueName}>{champ.leagueName}</Text>
            <Text style={styles.leagueWeek}>{champ.weekLabel}</Text>
          </View>
          <View style={styles.countdown}>
            <Ionicons name="hourglass-outline" size={13} color={colors.navy900} />
            <Text style={styles.countdownText}>{champ.endsInLabel}</Text>
          </View>
        </View>
        <Text style={styles.rankLine}>
          You’re <Text style={styles.rankStrong}>#{champ.yourRank}</Text> of {champ.players.length}
          {champ.yourRank <= 3
            ? ' — hold your podium spot to win a trophy!'
            : ' — top 3 win digital trophies this Sunday.'}
        </Text>
      </GlassCard>

      <SectionHeader title="This week's prizes" />
      <View style={styles.prizeRow}>
        {PRIZES.map((prize) => (
          <GlassCard key={prize.name} style={styles.prizeTile}>
            <Ionicons name={prize.icon} size={26} color={prize.color} />
            <Text style={styles.prizeName}>{prize.name}</Text>
            <Text style={styles.prizePlace}>{prize.place} place</Text>
          </GlassCard>
        ))}
      </View>

      <SectionHeader title="Leaderboard" detail="live" />
      <GlassCard padded={false}>
        {champ.players.map((player, i) => (
          <LeaderboardRow
            key={player.id}
            player={player}
            rank={i + 1}
            isLast={i === champ.players.length - 1}
          />
        ))}
      </GlassCard>

      <SectionHeader title="How it works" />
      <GlassCard>
        <Text style={type.body}>
          Championship points are your average nightly Sleepi score this week, plus 0.5 for each
          night of your active streak (capped at 7). Standings close Sunday at midnight — the top
          three win digital trophies for the cabinet, champions get promoted a league, and last
          place drifts down one.
        </Text>
        <Text style={[type.body, styles.fairPlay]}>
          Fair play: spoofed or manipulated sleep data leads to disqualification. Sleep it, don’t
          fake it.
        </Text>
      </GlassCard>

      <View style={styles.ctaWrap}>
        <PillowButton
          label="Read the fair-play rules"
          variant="ghost"
          height={56}
          onPress={() => router.push('/legal/terms')}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  sub: { color: colors.faint, fontSize: 13, marginTop: 4 },
  leagueCard: { marginTop: 18 },
  leagueRow: { flexDirection: 'row', alignItems: 'center' },
  leagueIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.navy700,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  leagueText: { flex: 1 },
  leagueName: { color: colors.white, fontSize: 18, fontWeight: '800' },
  leagueWeek: { color: colors.faint, fontSize: 12, marginTop: 2 },
  countdown: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 4,
    backgroundColor: colors.ice,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  countdownText: { color: colors.navy900, fontSize: 12, fontWeight: '800' },
  rankLine: { color: colors.mist, fontSize: 14, marginTop: 14, lineHeight: 20 },
  rankStrong: { color: colors.white, fontWeight: '800' },
  prizeRow: { flexDirection: 'row', gap: 10 },
  prizeTile: { flex: 1, alignItems: 'center' },
  prizeName: { color: colors.white, fontSize: 12.5, fontWeight: '700', marginTop: 8, textAlign: 'center' },
  prizePlace: { color: colors.faint, fontSize: 11, marginTop: 2 },
  fairPlay: { marginTop: 12, color: colors.ice },
  ctaWrap: { marginTop: 22 },
});
