import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';

import { colors, tierForScore } from '../theme/theme';

interface ScoreRingProps {
  score: number;
  size?: number;
}

/**
 * The hero meter: last night's Sleepi score as a progress ring. The unfilled
 * track is a darker step of the same blue ramp so the meter reads as one
 * system; the number itself is the label (never color-alone).
 */
export function ScoreRing({ score, size = 230 }: ScoreRingProps) {
  const strokeWidth = 16;
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, score));
  const tier = tierForScore(clamped);

  return (
    <View style={{ width: size, height: size, alignSelf: 'center' }}>
      <Svg width={size} height={size}>
        <Defs>
          <SvgGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={colors.iceDeep} />
            <Stop offset="1" stopColor="#C8DEFF" />
          </SvgGradient>
        </Defs>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={colors.navy700}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="url(#ringGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${(c * clamped) / 100} ${c}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          fill="none"
        />
      </Svg>
      <View style={styles.center} pointerEvents="none">
        <Text style={styles.caption}>SLEEP SCORE</Text>
        <Text style={styles.value}>{Math.round(clamped)}</Text>
        <View style={[styles.tierPill, { backgroundColor: tier.chip }]}>
          <Text style={[styles.tierText, { color: tier.chipText }]}>{tier.label}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  caption: { color: colors.faint, fontSize: 11, fontWeight: '700', letterSpacing: 1.6 },
  value: { color: colors.white, fontSize: 68, fontWeight: '800', marginVertical: 2 },
  tierPill: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  tierText: { fontSize: 13, fontWeight: '700' },
});
