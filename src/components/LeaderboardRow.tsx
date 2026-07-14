import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { ChampionshipPlayer } from '../lib/types';
import { colors } from '../theme/theme';

interface LeaderboardRowProps {
  player: ChampionshipPlayer;
  rank: number;
  isLast?: boolean;
}

const MEDAL_COLORS: Record<number, string> = {
  1: colors.gold,
  2: colors.silver,
  3: colors.bronze,
};

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function LeaderboardRow({ player, rank, isLast = false }: LeaderboardRowProps) {
  const medal = MEDAL_COLORS[rank];
  return (
    <View style={[styles.row, !isLast && styles.divider, player.isYou && styles.you]}>
      <View style={styles.rankWrap}>
        {medal ? (
          <Ionicons name="trophy" size={18} color={medal} />
        ) : (
          <Text style={styles.rank}>{rank}</Text>
        )}
      </View>
      <View style={[styles.avatar, player.isYou && styles.avatarYou]}>
        <Text style={styles.avatarText}>{initials(player.name)}</Text>
      </View>
      <View style={styles.nameWrap}>
        <Text style={styles.name} numberOfLines={1}>
          {player.name}
          {player.isYou ? '  (you)' : ''}
        </Text>
        <Text style={styles.sub}>
          {player.streakDays > 0 ? `${player.streakDays}-night streak` : 'no active streak'}
        </Text>
      </View>
      <View style={styles.movementWrap}>
        {player.movement !== 0 && (
          <Ionicons
            name={player.movement > 0 ? 'caret-up' : 'caret-down'}
            size={13}
            color={player.movement > 0 ? colors.up : colors.down}
          />
        )}
        <Text
          style={[
            styles.movement,
            { color: player.movement > 0 ? colors.up : player.movement < 0 ? colors.down : colors.ghost },
          ]}
        >
          {player.movement === 0 ? '—' : Math.abs(player.movement)}
        </Text>
      </View>
      <View style={styles.pointsWrap}>
        <Text style={styles.points}>{player.points.toFixed(1)}</Text>
        <Text style={styles.pointsCaption}>pts</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  divider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.glassBorder },
  you: { backgroundColor: 'rgba(143,193,255,0.10)' },
  rankWrap: { width: 28, alignItems: 'center' },
  rank: { color: colors.faint, fontSize: 14, fontWeight: '700', fontVariant: ['tabular-nums'] },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.navy600,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
  },
  avatarYou: { backgroundColor: colors.iceDeep },
  avatarText: { color: colors.white, fontSize: 13, fontWeight: '700' },
  nameWrap: { flex: 1, marginRight: 8 },
  name: { color: colors.white, fontSize: 15, fontWeight: '600' },
  sub: { color: colors.faint, fontSize: 12, marginTop: 1 },
  movementWrap: { flexDirection: 'row', alignItems: 'center', width: 34, justifyContent: 'flex-end' },
  movement: { fontSize: 12, fontWeight: '700', marginLeft: 1 },
  pointsWrap: { alignItems: 'flex-end', width: 52 },
  points: { color: colors.white, fontSize: 16, fontWeight: '800', fontVariant: ['tabular-nums'] },
  pointsCaption: { color: colors.ghost, fontSize: 10 },
});
