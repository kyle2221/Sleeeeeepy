import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { GlassCard } from '../../src/components/GlassCard';
import { PillowButton } from '../../src/components/PillowButton';
import { Screen } from '../../src/components/Screen';
import { SectionHeader } from '../../src/components/SectionHeader';
import { levelInfo, xpFromNights } from '../../src/lib/gamification';
import { scoreHistory } from '../../src/lib/sleepScore';
import type { WearableId } from '../../src/lib/types';
import { wearableInfo, wearables } from '../../src/providers/providers';
import { useApp } from '../../src/state/AppState';
import { colors, type } from '../../src/theme/theme';

const LEGAL_LINKS = [
  { title: 'Sleep Disclaimer', href: '/legal/disclaimer', icon: 'alert-circle-outline' },
  { title: 'Terms of Service', href: '/legal/terms', icon: 'document-text-outline' },
  { title: 'Privacy Policy', href: '/legal/privacy', icon: 'shield-checkmark-outline' },
] as const;

export default function ProfileScreen() {
  const router = useRouter();
  const { sessions, username, setUsername, wearable, connect, connecting, disconnect } = useApp();
  const nights = useMemo(() => scoreHistory(sessions), [sessions]);
  const level = levelInfo(xpFromNights(nights));
  const [nameDraft, setNameDraft] = useState(username);
  const [showSwitcher, setShowSwitcher] = useState(false);

  const connected = wearable ? wearableInfo(wearable) : null;

  const switchTo = async (id: WearableId) => {
    setShowSwitcher(false);
    if (id !== wearable) await connect(id);
  };

  const reset = async () => {
    await disconnect();
    router.replace('/onboarding');
  };

  return (
    <Screen tabbed>
      <Text style={type.hero}>Profile</Text>

      <GlassCard style={styles.userCard}>
        <View style={styles.userRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{username.slice(0, 2).toUpperCase()}</Text>
          </View>
          <View style={styles.userText}>
            <TextInput
              style={styles.nameInput}
              value={nameDraft}
              onChangeText={setNameDraft}
              onBlur={() => setUsername(nameDraft)}
              onSubmitEditing={() => setUsername(nameDraft)}
              maxLength={24}
              placeholder="Display name"
              placeholderTextColor={colors.ghost}
              returnKeyType="done"
            />
            <Text style={styles.userSub}>
              Lv {level.level} · {level.title} · {nights.length} nights tracked
            </Text>
          </View>
        </View>
        <Text style={styles.nameHint}>
          Your display name is all other championship players ever see.
        </Text>
      </GlassCard>

      <SectionHeader title="Connected wearable" />
      <GlassCard>
        {connected && (
          <View style={styles.deviceRow}>
            <View style={styles.deviceIcon}>
              <Ionicons name={connected.icon as never} size={22} color={colors.white} />
            </View>
            <View style={styles.deviceText}>
              <Text style={styles.deviceName}>{connected.name}</Text>
              <Text style={styles.deviceSub}>
                {connected.maker} · connected · simulated data
              </Text>
            </View>
            <Ionicons name="checkmark-circle" size={22} color={colors.up} />
          </View>
        )}
        {connecting ? (
          <View style={styles.switching}>
            <ActivityIndicator color={colors.ice} />
            <Text style={styles.switchingText}>Syncing…</Text>
          </View>
        ) : (
          <View style={styles.switchWrap}>
            <PillowButton
              label={showSwitcher ? 'Cancel' : 'Switch device'}
              variant="ghost"
              height={50}
              onPress={() => setShowSwitcher((s) => !s)}
            />
          </View>
        )}
        {showSwitcher && !connecting && (
          <View style={styles.switcherList}>
            {wearables
              .filter((w) => w.id !== wearable)
              .map((w) => (
                <Pressable key={w.id} style={styles.switcherRow} onPress={() => switchTo(w.id)}>
                  <Ionicons name={w.icon as never} size={20} color={colors.mist} />
                  <Text style={styles.switcherName}>{w.name}</Text>
                  <Ionicons name="chevron-forward" size={18} color={colors.ghost} />
                </Pressable>
              ))}
          </View>
        )}
      </GlassCard>

      <SectionHeader title="Legal & policies" />
      <GlassCard padded={false}>
        {LEGAL_LINKS.map((link, i) => (
          <Pressable
            key={link.href}
            style={[styles.legalRow, i < LEGAL_LINKS.length - 1 && styles.legalDivider]}
            onPress={() => router.push(link.href)}
            accessibilityRole="link"
          >
            <Ionicons name={link.icon as never} size={20} color={colors.ice} />
            <Text style={styles.legalTitle}>{link.title}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.ghost} />
          </Pressable>
        ))}
      </GlassCard>

      <SectionHeader title="About" />
      <GlassCard>
        <Text style={styles.aboutLine}>Sleepi 1.0.0</Text>
        <Text style={styles.aboutSub}>
          Built for iPhone, iPad, and Android phones & tablets from a single codebase.
        </Text>
        <Text style={styles.aboutSub}>
          Sleepi is a wellness game, not a medical device. Sweet dreams are on you; the scoreboard
          is on us.
        </Text>
      </GlassCard>

      <View style={styles.dangerWrap}>
        <PillowButton label="Disconnect & erase data" variant="ghost" height={54} onPress={reset} />
        <Text style={styles.dangerHint}>
          Removes your wearable connection and wipes all locally stored sleep data.
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  userCard: { marginTop: 18 },
  userRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.iceDeep,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarText: { color: colors.white, fontSize: 20, fontWeight: '800' },
  userText: { flex: 1 },
  nameInput: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '800',
    padding: 0,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.glassBorder,
    paddingBottom: 2,
  },
  userSub: { color: colors.faint, fontSize: 12, marginTop: 6 },
  nameHint: { color: colors.ghost, fontSize: 11, marginTop: 12 },
  deviceRow: { flexDirection: 'row', alignItems: 'center' },
  deviceIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.navy700,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  deviceText: { flex: 1 },
  deviceName: { color: colors.white, fontSize: 16, fontWeight: '700' },
  deviceSub: { color: colors.faint, fontSize: 12, marginTop: 2 },
  switchWrap: { marginTop: 14 },
  switching: { flexDirection: 'row', alignItems: 'center', columnGap: 10, marginTop: 14 },
  switchingText: { color: colors.mist, fontSize: 14 },
  switcherList: { marginTop: 10 },
  switcherRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 10,
    paddingVertical: 11,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.glassBorder,
  },
  switcherName: { color: colors.white, fontSize: 15, fontWeight: '600', flex: 1 },
  legalRow: { flexDirection: 'row', alignItems: 'center', columnGap: 12, padding: 16 },
  legalDivider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.glassBorder },
  legalTitle: { color: colors.white, fontSize: 15, fontWeight: '600', flex: 1 },
  aboutLine: { color: colors.white, fontSize: 15, fontWeight: '700' },
  aboutSub: { color: colors.faint, fontSize: 13, lineHeight: 19, marginTop: 8 },
  dangerWrap: { marginTop: 26 },
  dangerHint: { color: colors.ghost, fontSize: 11, textAlign: 'center', marginTop: 10 },
});
