import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { StageSegment } from '../lib/types';
import { colors } from '../theme/theme';

interface StageTimelineProps {
  segments: StageSegment[];
  bedtime: string;
  waketime: string;
}

/** Bar height per stage — deeper sleep reads lower/heavier, hypnogram-style. */
const STAGE_HEIGHT: Record<StageSegment['stage'], number> = {
  awake: 10,
  rem: 18,
  light: 26,
  deep: 38,
};

const STAGE_COLOR: Record<StageSegment['stage'], string> = {
  awake: colors.stageAwake,
  rem: colors.stageRem,
  light: colors.stageLight,
  deep: colors.stageDeep,
};

/**
 * Last night as a timeline: one colored block per stage run, width
 * proportional to duration, depth encoded by block height. Identity is
 * carried by the StageBars legend rendered alongside it, never color alone.
 */
export function StageTimeline({ segments, bedtime, waketime }: StageTimelineProps) {
  return (
    <View>
      <View style={styles.track}>
        {segments.map((seg, i) => (
          <View
            key={i}
            style={{
              flex: seg.durationMin,
              height: STAGE_HEIGHT[seg.stage],
              backgroundColor: STAGE_COLOR[seg.stage],
              borderRadius: 3,
            }}
          />
        ))}
      </View>
      <View style={styles.axis}>
        <Text style={styles.axisLabel}>{bedtime}</Text>
        <Text style={styles.axisCaption}>asleep → awake</Text>
        <Text style={styles.axisLabel}>{waketime}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 40,
    columnGap: 2,
  },
  axis: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.chartBaseline,
    paddingTop: 6,
  },
  axisLabel: { color: colors.mist, fontSize: 12, fontWeight: '600', fontVariant: ['tabular-nums'] },
  axisCaption: { color: colors.ghost, fontSize: 11 },
});
