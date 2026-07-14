import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { LegalDoc } from '../legal/content';
import { CONTENT_MAX_WIDTH, colors } from '../theme/theme';

export function LegalDocument({ doc }: { doc: LegalDoc }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 40 }]}>
        <View style={styles.content}>
          <Text style={styles.updated}>Last updated {doc.updated}</Text>
          <Text style={styles.intro}>{doc.intro}</Text>
          {doc.sections.map((section, i) => (
            <View key={i} style={styles.section}>
              {section.heading ? <Text style={styles.heading}>{section.heading}</Text> : null}
              <Text style={styles.body}>{section.body}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.navy900 },
  scroll: { flexGrow: 1 },
  content: {
    width: '100%',
    maxWidth: CONTENT_MAX_WIDTH,
    alignSelf: 'center',
    padding: 22,
  },
  updated: { color: colors.faint, fontSize: 12, marginBottom: 14 },
  intro: { color: colors.white, fontSize: 16, lineHeight: 24, fontWeight: '500' },
  section: { marginTop: 22 },
  heading: { color: colors.ice, fontSize: 15, fontWeight: '700', marginBottom: 6 },
  body: { color: colors.mist, fontSize: 14.5, lineHeight: 22 },
});
