import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, type } from '../theme/theme';

interface SectionHeaderProps {
  title: string;
  detail?: string;
}

export function SectionHeader({ title, detail }: SectionHeaderProps) {
  return (
    <View style={styles.row}>
      <Text style={type.section}>{title}</Text>
      {detail ? <Text style={styles.detail}>{detail}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: 26,
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  detail: { color: colors.faint, fontSize: 12, fontWeight: '600' },
});
