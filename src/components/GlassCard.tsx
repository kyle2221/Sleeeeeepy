import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radii, spacing } from '../theme/theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  /** Set false when the children manage their own padding (e.g. list rows). */
  padded?: boolean;
  intensity?: number;
}

/**
 * Liquid Glass surface: real blur of whatever glows behind it, a frosted
 * white wash, a top-light sheen, and a hairline border.
 */
export function GlassCard({ children, style, padded = true, intensity = 26 }: GlassCardProps) {
  return (
    <View style={[styles.card, style]}>
      <BlurView
        tint="dark"
        intensity={intensity}
        experimentalBlurMethod="dimezisBlurView"
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={[colors.glassSheenTop, colors.glassSheenBottom]}
        style={StyleSheet.absoluteFill}
      />
      <View style={padded ? styles.padded : undefined}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.glassBorder,
    backgroundColor: colors.glassFill,
  },
  padded: { padding: spacing.card },
});
