import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';

import { AppStateProvider } from '../src/state/AppState';
import { colors } from '../src/theme/theme';

function legalModal(title: string) {
  return {
    presentation: 'modal' as const,
    headerShown: true,
    title,
    headerStyle: { backgroundColor: colors.navy900 },
    headerTintColor: colors.white,
    headerTitleStyle: { fontWeight: '700' as const },
    contentStyle: { backgroundColor: colors.navy900 },
  };
}

export default function RootLayout() {
  return (
    <AppStateProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.navy950 },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="legal/disclaimer" options={legalModal('Sleep Disclaimer')} />
        <Stack.Screen name="legal/terms" options={legalModal('Terms of Service')} />
        <Stack.Screen name="legal/privacy" options={legalModal('Privacy Policy')} />
      </Stack>
    </AppStateProvider>
  );
}
