import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ScrollView, StyleSheet, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CONTENT_MAX_WIDTH, colors, spacing } from '../theme/theme';

interface ScreenProps {
  children: React.ReactNode;
  scrollable?: boolean;
  /** Extra bottom padding for screens under the floating glass tab bar. */
  tabbed?: boolean;
  contentStyle?: ViewStyle;
}

/**
 * Night-sky backdrop shared by every screen: a navy gradient with soft
 * moonlight glows. The glows sit behind the glass cards, which is what makes
 * the blur read as "liquid glass" instead of flat translucency.
 */
export function Screen({ children, scrollable = true, tabbed = false, contentStyle }: ScreenProps) {
  const insets = useSafeAreaInsets();

  const inner = (
    <View
      style={[
        styles.content,
        { paddingTop: insets.top + 12, paddingBottom: tabbed ? 130 : insets.bottom + 32 },
        contentStyle,
      ]}
    >
      {children}
    </View>
  );

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[colors.navy800, colors.navy900, colors.navy950]}
        style={StyleSheet.absoluteFill}
      />
      <View pointerEvents="none" style={[styles.glow, styles.glowTop]} />
      <View pointerEvents="none" style={[styles.glow, styles.glowBottom]} />
      {scrollable ? (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {inner}
        </ScrollView>
      ) : (
        <View style={styles.fill}>{inner}</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.navy950 },
  fill: { flex: 1 },
  scroll: { flexGrow: 1 },
  content: {
    width: '100%',
    maxWidth: CONTENT_MAX_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: spacing.screen,
    flexGrow: 1,
  },
  glow: {
    position: 'absolute',
    width: 380,
    height: 380,
    borderRadius: 190,
    backgroundColor: colors.ice,
    opacity: 0.07,
  },
  glowTop: { top: -120, right: -100 },
  glowBottom: { bottom: 40, left: -160, backgroundColor: colors.stageRem, opacity: 0.05 },
});
