import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Redirect, Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useApp } from '../../src/state/AppState';
import { colors } from '../../src/theme/theme';

type IconName = keyof typeof Ionicons.glyphMap;

function tabIcon(name: IconName, nameOutline: IconName) {
  return ({ color, focused }: { color: string; focused: boolean }) => (
    <Ionicons name={focused ? name : nameOutline} size={22} color={color} />
  );
}

export default function TabsLayout() {
  const { hydrated, wearable } = useApp();

  if (hydrated && !wearable) {
    return <Redirect href="/onboarding" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.white,
        tabBarInactiveTintColor: colors.faint,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: 'transparent',
          borderTopWidth: StyleSheet.hairlineWidth,
          borderTopColor: colors.glassBorder,
          elevation: 0,
        },
        tabBarBackground: () => (
          <BlurView
            tint="dark"
            intensity={40}
            experimentalBlurMethod="dimezisBlurView"
            style={StyleSheet.absoluteFill}
          >
            <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(8,22,51,0.6)' }]} />
          </BlurView>
        ),
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Tonight', tabBarIcon: tabIcon('moon', 'moon-outline') }} />
      <Tabs.Screen
        name="trends"
        options={{ title: 'Trends', tabBarIcon: tabIcon('stats-chart', 'stats-chart-outline') }}
      />
      <Tabs.Screen
        name="championships"
        options={{ title: 'Champs', tabBarIcon: tabIcon('trophy', 'trophy-outline') }}
      />
      <Tabs.Screen name="awards" options={{ title: 'Awards', tabBarIcon: tabIcon('medal', 'medal-outline') }} />
      <Tabs.Screen
        name="profile"
        options={{ title: 'Profile', tabBarIcon: tabIcon('person-circle', 'person-circle-outline') }}
      />
    </Tabs>
  );
}
