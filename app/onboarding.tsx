import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { GlassCard } from '../src/components/GlassCard';
import { PillowButton } from '../src/components/PillowButton';
import { Screen } from '../src/components/Screen';
import { SectionHeader } from '../src/components/SectionHeader';
import type { WearableId } from '../src/lib/types';
import { wearables } from '../src/providers/providers';
import { useApp } from '../src/state/AppState';
import { colors, type } from '../src/theme/theme';

export default function Onboarding() {
  const router = useRouter();
  const { connect, connecting } = useApp();
  const [selected, setSelected] = useState<WearableId | null>(null);
  const [agreed, setAgreed] = useState(false);

  const selectedInfo = wearables.find((w) => w.id === selected);

  const start = async () => {
    if (!selected) return;
    await connect(selected);
    router.replace('/(tabs)');
  };

  return (
    <Screen>
      <View style={styles.hero}>
        <View style={styles.moonRing}>
          <Ionicons name="moon" size={44} color={colors.ice} />
        </View>
        <Text style={styles.appName}>Sleepi</Text>
        <Text style={styles.tagline}>Sleep like it’s a sport. Because now it is.</Text>
        <Text style={styles.subline}>
          Connect your wearable, get every night scored, climb the weekly Sleep Championships,
          and fill your cabinet with digital trophies.
        </Text>
      </View>

      <SectionHeader title="Connect your wearable" />
      <View style={styles.deviceList}>
        {wearables.map((w) => {
          const isSelected = selected === w.id;
          return (
            <Pressable key={w.id} onPress={() => setSelected(w.id)} disabled={connecting}>
              <GlassCard style={isSelected ? styles.deviceSelected : undefined}>
                <View style={styles.deviceRow}>
                  <View style={styles.deviceIcon}>
                    <Ionicons name={w.icon as never} size={24} color={colors.white} />
                  </View>
                  <View style={styles.deviceText}>
                    <Text style={styles.deviceName}>
                      {w.name} <Text style={styles.deviceMaker}>· {w.maker}</Text>
                    </Text>
                    <Text style={styles.deviceDevices}>{w.devices}</Text>
                  </View>
                  <Ionicons
                    name={isSelected ? 'checkmark-circle' : 'ellipse-outline'}
                    size={24}
                    color={isSelected ? colors.ice : colors.ghost}
                  />
                </View>
              </GlassCard>
            </Pressable>
          );
        })}
      </View>

      <SectionHeader title="The fine print" />
      <GlassCard>
        <Text style={type.body}>
          Sleepi is a wellness game, not a medical device. Before you dive in, please read the{' '}
          <Link href="/legal/disclaimer" style={styles.link}>
            Sleep Disclaimer
          </Link>
          ,{' '}
          <Link href="/legal/terms" style={styles.link}>
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link href="/legal/privacy" style={styles.link}>
            Privacy Policy
          </Link>
          .
        </Text>
        <Pressable
          style={styles.agreeRow}
          onPress={() => setAgreed((a) => !a)}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: agreed }}
        >
          <View style={[styles.checkbox, agreed && styles.checkboxOn]}>
            {agreed && <Ionicons name="checkmark" size={16} color={colors.navy900} />}
          </View>
          <Text style={styles.agreeText}>I’ve read and agree to all three</Text>
        </Pressable>
      </GlassCard>

      <View style={styles.ctaWrap}>
        {connecting ? (
          <View style={styles.connecting}>
            <ActivityIndicator color={colors.ice} />
            <Text style={styles.connectingText}>
              Fluffing pillows… syncing with {selectedInfo?.name ?? 'your wearable'}
            </Text>
          </View>
        ) : (
          <PillowButton
            label="Tuck Me In"
            height={64}
            disabled={!selected || !agreed}
            onPress={start}
          />
        )}
        <Text style={styles.demoNote}>
          Demo build: wearable connections are simulated so you can explore every feature without
          an account.
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', marginTop: 24 },
  moonRing: {
    width: 92,
    height: 92,
    borderRadius: 46,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    backgroundColor: colors.glassFillStrong,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  appName: { ...type.hero, fontSize: 42 },
  tagline: { color: colors.ice, fontSize: 15, fontWeight: '600', marginTop: 6 },
  subline: { ...type.body, textAlign: 'center', marginTop: 12, maxWidth: 420 },
  deviceList: { rowGap: 10 },
  deviceSelected: { borderColor: colors.ice },
  deviceRow: { flexDirection: 'row', alignItems: 'center' },
  deviceIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.navy700,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  deviceText: { flex: 1 },
  deviceName: { color: colors.white, fontSize: 16, fontWeight: '700' },
  deviceMaker: { color: colors.faint, fontWeight: '500', fontSize: 13 },
  deviceDevices: { color: colors.faint, fontSize: 12, marginTop: 2 },
  link: { color: colors.ice, textDecorationLine: 'underline' },
  agreeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  checkboxOn: { backgroundColor: colors.ice, borderColor: colors.ice },
  agreeText: { color: colors.white, fontSize: 14, fontWeight: '600' },
  ctaWrap: { marginTop: 24 },
  connecting: { alignItems: 'center', paddingVertical: 14, rowGap: 10 },
  connectingText: { color: colors.mist, fontSize: 14 },
  demoNote: { color: colors.ghost, fontSize: 12, textAlign: 'center', marginTop: 14, lineHeight: 17 },
});
