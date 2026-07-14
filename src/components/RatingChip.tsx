import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { radii, tierForScore } from '../theme/theme';

interface RatingChipProps {
  /** Sleepi score, 0–100; displayed as the Beli-style 0–10 rating. */
  score: number;
  size?: 'sm' | 'md';
}

/** Beli-style rating chip. The number is always printed inside the chip, so
 *  tier is never communicated by color alone. */
export function RatingChip({ score, size = 'md' }: RatingChipProps) {
  const tier = tierForScore(score);
  const rating = (Math.round(score) / 10).toFixed(1);
  const sm = size === 'sm';
  return (
    <View style={[styles.chip, sm && styles.chipSm, { backgroundColor: tier.chip }]}>
      <Text style={[styles.text, sm && styles.textSm, { color: tier.chipText }]}>{rating}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    minWidth: 46,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: radii.chip,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipSm: { minWidth: 38, paddingHorizontal: 8, paddingVertical: 4 },
  text: { fontSize: 16, fontWeight: '800', fontVariant: ['tabular-nums'] },
  textSm: { fontSize: 13 },
});
