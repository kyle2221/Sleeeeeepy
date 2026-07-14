import { Ionicons } from '@expo/vector-icons';
import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { GlassCard } from '../../src/components/GlassCard';
import { Screen } from '../../src/components/Screen';
import { SectionHeader } from '../../src/components/SectionHeader';
import { TrophyCard } from '../../src/components/TrophyCard';
import { currentChampionship, trophyCabinet } from '../../src/lib/championships';
import { currentStreak, evaluateBadges } from '../../src/lib/gamification';
import { scoreHistory } from '../../src/lib/sleepScore';
import { useApp } from '../../src/state/AppState';
import { colors, type } from '../../src/theme/theme';

export default function AwardsScreen() {
  const { sessions, username } = useApp();
  const nights = useMemo(() => scoreHistory(sessions), [sessions]);
  const trophies = useMemo(() => trophyCabinet(nights, username), [nights, username]);
  const badges = useMemo(() => evaluateBadges(nights), [nights]);
  const streak = currentStreak(nights);
  const champ = useMemo(
    () => currentChampionship(nights, username, streak),
    [nights, username, streak]
  );

  const earnedBadges = badges.filter((b) => b.earned);
  const lockedBadges = badges.filter((b) => !b.earned);

  return (
    <Screen tabbed>
      <Text style={type.hero}>Trophy Cabinet</Text>
      <Text style={styles.sub}>
        {trophies.length
          ? `${trophies.length} championship ${trophies.length === 1 ? 'trophy' : 'trophies'} · ${earnedBadges.length} badges`
          : 'Your future trophies are still asleep.'}
      </Text>

      <SectionHeader title="Championship trophies" />
      {trophies.length ? (
        <View style={styles.grid}>
          {trophies.map((trophy) => (
            <TrophyCard
              key={trophy.id}
              kind={trophy.kind}
              title={trophy.title}
              subtitle={trophy.subtitle}
            />
          ))}
        </View>
      ) : (
        <GlassCard>
          <Text style={type.body}>
            No trophies yet — finish top-3 in a weekly Sleep Championship and your first one lands
            here.
          </Text>
        </GlassCard>
      )}

      <SectionHeader title="In play this week" detail={champ.endsInLabel} />
      <View style={styles.grid}>
        <TrophyCard
          kind="gold"
          title="Golden Pillow"
          subtitle={champ.yourRank === 1 ? 'Yours if you hold #1!' : 'Finish 1st this week'}
          locked
          style={styles.inPlayTile}
        />
        <TrophyCard
          kind="silver"
          title="Silver Duvet"
          subtitle={champ.yourRank === 2 ? 'Yours if you hold #2!' : 'Finish 2nd this week'}
          locked
          style={styles.inPlayTile}
        />
        <TrophyCard
          kind="bronze"
          title="Bronze Blanket"
          subtitle={champ.yourRank === 3 ? 'Yours if you hold #3!' : 'Finish 3rd this week'}
          locked
          style={styles.inPlayTile}
        />
      </View>

      <SectionHeader title="Badges" detail={`${earnedBadges.length} / ${badges.length}`} />
      <GlassCard padded={false}>
        {[...earnedBadges, ...lockedBadges].map((badge, i, all) => (
          <View key={badge.id} style={[styles.badgeRow, i < all.length - 1 && styles.badgeDivider]}>
            <View style={[styles.badgeIcon, badge.earned && styles.badgeIconEarned]}>
              <Ionicons
                name={badge.icon as never}
                size={20}
                color={badge.earned ? colors.navy900 : colors.ghost}
              />
            </View>
            <View style={styles.badgeText}>
              <Text style={[styles.badgeName, !badge.earned && styles.badgeNameLocked]}>
                {badge.name}
              </Text>
              <Text style={styles.badgeDesc}>{badge.description}</Text>
            </View>
            <Ionicons
              name={badge.earned ? 'checkmark-circle' : 'lock-closed'}
              size={20}
              color={badge.earned ? colors.up : colors.ghost}
            />
          </View>
        ))}
      </GlassCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  sub: { color: colors.faint, fontSize: 13, marginTop: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  inPlayTile: { flexBasis: '30%' },
  badgeRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 16 },
  badgeDivider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.glassBorder },
  badgeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.glassFillStrong,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  badgeIconEarned: { backgroundColor: colors.ice },
  badgeText: { flex: 1, marginRight: 10 },
  badgeName: { color: colors.white, fontSize: 15, fontWeight: '700' },
  badgeNameLocked: { color: colors.mist },
  badgeDesc: { color: colors.faint, fontSize: 12, marginTop: 2 },
});
