import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import type { TrophyKind } from '../lib/types';
import { colors } from '../theme/theme';
import { GlassCard } from './GlassCard';

interface TrophyCardProps {
  kind: TrophyKind;
  title: string;
  subtitle: string;
  locked?: boolean;
  style?: StyleProp<ViewStyle>;
}

const KIND_COLOR: Record<TrophyKind, string> = {
  gold: colors.gold,
  silver: colors.silver,
  bronze: colors.bronze,
};

export function TrophyCard({ kind, title, subtitle, locked = false, style }: TrophyCardProps) {
  return (
    <GlassCard style={[styles.card, style]}>
      <View style={[styles.iconRing, { borderColor: locked ? colors.glassBorder : KIND_COLOR[kind] }]}>
        <Ionicons
          name={locked ? 'lock-closed' : 'trophy'}
          size={26}
          color={locked ? colors.ghost : KIND_COLOR[kind]}
        />
      </View>
      <Text style={[styles.title, locked && styles.lockedText]} numberOfLines={1}>
        {title}
      </Text>
      <Text style={styles.subtitle} numberOfLines={2}>
        {subtitle}
      </Text>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: { flexGrow: 1, flexBasis: '46%', alignItems: 'center' },
  iconRing: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  title: { color: colors.white, fontSize: 15, fontWeight: '700' },
  lockedText: { color: colors.faint },
  subtitle: { color: colors.faint, fontSize: 12, marginTop: 3, textAlign: 'center' },
});
