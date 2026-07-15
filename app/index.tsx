import { Ionicons } from '@expo/vector-icons';
import { Redirect } from 'expo-router';
import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { useApp } from '../src/state/AppState';
import { colors } from '../src/theme/theme';

export default function Index() {
  const { hydrated, wearable } = useApp();

  if (!hydrated) {
    return (
      <View style={styles.splash}>
        <Ionicons name="moon" size={56} color={colors.ice} />
        <ActivityIndicator color={colors.faint} style={styles.spinner} />
      </View>
    );
  }

  return <Redirect href={wearable ? '/(tabs)' : '/onboarding'} />;
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: colors.navy900,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinner: { marginTop: 24 },
});
