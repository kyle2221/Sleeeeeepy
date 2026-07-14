import * as Haptics from 'expo-haptics';
import React, { useMemo, useRef } from 'react';
import { Animated, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, Ellipse, LinearGradient as SvgGradient, Path, Stop } from 'react-native-svg';

import { colors } from '../theme/theme';

/**
 * A button shaped like a pillow: bowed edges, puffed corners, a soft top
 * sheen — and a squish animation when pressed, because pillows squish.
 */

const PILLOW_PATH =
  'M 120 7 C 60 7, 30 1, 17 14 C 7 25, 11 32, 11 40 C 11 48, 7 55, 17 66 ' +
  'C 30 79, 60 73, 120 73 C 180 73, 210 79, 223 66 C 233 55, 229 48, 229 40 ' +
  'C 229 32, 233 25, 223 14 C 210 1, 180 7, 120 7 Z';

let pillowInstance = 0;

interface PillowButtonProps {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'ghost';
  disabled?: boolean;
  height?: number;
  style?: object;
}

export function PillowButton({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  height = 60,
  style,
}: PillowButtonProps) {
  const squishX = useRef(new Animated.Value(1)).current;
  const squishY = useRef(new Animated.Value(1)).current;
  const gradientId = useMemo(() => `pillowFill${++pillowInstance}`, []);

  const animate = (toX: number, toY: number) =>
    Animated.parallel([
      Animated.spring(squishX, { toValue: toX, useNativeDriver: true, speed: 40, bounciness: 9 }),
      Animated.spring(squishY, { toValue: toY, useNativeDriver: true, speed: 40, bounciness: 9 }),
    ]).start();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      onPressIn={() => {
        animate(0.98, 0.9);
        if (Platform.OS !== 'web') {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
        }
      }}
      onPressOut={() => animate(1, 1)}
      style={[{ height, opacity: disabled ? 0.4 : 1 }, style]}
    >
      <Animated.View style={[styles.fill, { transform: [{ scaleX: squishX }, { scaleY: squishY }] }]}>
        <Svg
          width="100%"
          height="100%"
          style={StyleSheet.absoluteFill}
          viewBox="0 0 240 80"
          preserveAspectRatio="none"
        >
          {variant === 'primary' ? (
            <>
              <Defs>
                <SvgGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor="#FFFFFF" />
                  <Stop offset="1" stopColor="#DCE9FF" />
                </SvgGradient>
              </Defs>
              <Path d={PILLOW_PATH} fill={`url(#${gradientId})`} />
              <Ellipse cx={120} cy={19} rx={72} ry={6} fill="rgba(255,255,255,0.6)" />
            </>
          ) : (
            <Path
              d={PILLOW_PATH}
              fill="rgba(255,255,255,0.10)"
              stroke="rgba(255,255,255,0.32)"
              strokeWidth={1.5}
            />
          )}
        </Svg>
        <View style={styles.labelWrap}>
          <Text style={[styles.label, variant === 'primary' ? styles.labelPrimary : styles.labelGhost]}>
            {label}
          </Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  labelWrap: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },
  labelPrimary: { color: colors.navy850 },
  labelGhost: { color: colors.white },
});
