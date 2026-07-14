import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { formatDuration } from '../lib/sleepScore';
import type { StageMinutes } from '../lib/types';
import { colors, stageMeta } from '../theme/theme';

interface StageBarsProps {
  stages: StageMinutes;
}

/**
 * Composition of the night: a stacked bar with 2px surface gaps between
 * segments, plus a legend row per stage with minutes and share — the visible
 * labels that let the deep-blue segment sit below 3:1 contrast legally.
 */
export function StageBars({ stages }: StageBarsProps) {
  const total = Math.max(1, stageMeta.reduce((sum, s) => sum + stages[s.key], 0));

  return (
    <View>
      <View style={styles.bar}>
        {stageMeta.map((s) =>
          stages[s.key] > 0 ? (
            <View
              key={s.key}
              style={[styles.segment, { flex: stages[s.key], backgroundColor: s.color }]}
            />
          ) : null
        )}
      </View>
      <View style={styles.legend}>
        {stageMeta.map((s) => (
          <View key={s.key} style={styles.legendRow}>
            <View style={[styles.dot, { backgroundColor: s.color }]} />
            <Text style={styles.legendLabel}>{s.label}</Text>
            <Text style={styles.legendValue}>{formatDuration(stages[s.key])}</Text>
            <Text style={styles.legendPct}>{Math.round((stages[s.key] / total) * 100)}%</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    height: 18,
    borderRadius: 9,
    overflow: 'hidden',
    columnGap: 2,
  },
  segment: { borderRadius: 3 },
  legend: { marginTop: 14, rowGap: 8 },
  legendRow: { flexDirection: 'row', alignItems: 'center' },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  legendLabel: { color: colors.mist, fontSize: 14, flex: 1 },
  legendValue: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
    marginRight: 12,
  },
  legendPct: {
    color: colors.faint,
    fontSize: 13,
    width: 40,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
});
