import React, { useState } from 'react';
import { StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import Svg, { Line, Path, Text as SvgText } from 'react-native-svg';

import type { ScoredNight } from '../lib/types';
import { colors } from '../theme/theme';

interface WeekChartProps {
  nights: ScoredNight[];
}

const CHART_HEIGHT = 150;
const LABEL_ROW = 22;
const TOP_PAD = 18;

/** Column with a 4px rounded data-end and a square baseline. */
function columnPath(x: number, width: number, top: number, baseline: number): string {
  const r = Math.min(4, width / 2, Math.max(0, baseline - top));
  return [
    `M ${x} ${baseline}`,
    `L ${x} ${top + r}`,
    `Q ${x} ${top} ${x + r} ${top}`,
    `L ${x + width - r} ${top}`,
    `Q ${x + width} ${top} ${x + width} ${top + r}`,
    `L ${x + width} ${baseline}`,
    'Z',
  ].join(' ');
}

/**
 * Sleep score, last 7 nights. Single series (one hue — magnitude only), so no
 * legend; the newest bar is emphasized and direct-labeled, the axis row
 * carries the day letters.
 */
export function WeekChart({ nights }: WeekChartProps) {
  const [width, setWidth] = useState(0);
  const week = nights.slice(-7);
  const baseline = TOP_PAD + CHART_HEIGHT;

  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);

  return (
    <View onLayout={onLayout} style={styles.wrap}>
      {width > 0 && (
        <Svg width={width} height={baseline + LABEL_ROW}>
          <Line
            x1={0}
            y1={baseline}
            x2={width}
            y2={baseline}
            stroke={colors.chartBaseline}
            strokeWidth={1}
          />
          {week.map((night, i) => {
            const slot = width / week.length;
            const barWidth = Math.min(24, slot - 10);
            const x = i * slot + (slot - barWidth) / 2;
            const h = (night.score.total / 100) * CHART_HEIGHT;
            const top = baseline - h;
            const isLatest = i === week.length - 1;
            const [y, m, d] = night.session.dateISO.split('-').map(Number);
            const dayLetter = new Date(y, m - 1, d)
              .toLocaleDateString(undefined, { weekday: 'narrow' });
            return (
              <React.Fragment key={night.session.id}>
                <Path
                  d={columnPath(x, barWidth, top, baseline)}
                  fill={isLatest ? colors.chartBar : colors.chartBarMuted}
                />
                {isLatest && (
                  <SvgText
                    x={x + barWidth / 2}
                    y={top - 6}
                    fontSize={12}
                    fontWeight="700"
                    fill={colors.white}
                    textAnchor="middle"
                  >
                    {String(night.score.total)}
                  </SvgText>
                )}
                <SvgText
                  x={x + barWidth / 2}
                  y={baseline + 16}
                  fontSize={11}
                  fill={colors.faint}
                  textAnchor="middle"
                >
                  {dayLetter}
                </SvgText>
              </React.Fragment>
            );
          })}
        </Svg>
      )}
      <Text style={styles.footnote}>
        7-night average:{' '}
        {week.length
          ? Math.round(week.reduce((sum, n) => sum + n.score.total, 0) / week.length)
          : '—'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: '100%' },
  footnote: { color: colors.ghost, fontSize: 11, marginTop: 6, textAlign: 'center' },
});
