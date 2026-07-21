import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../theme';
import GradientView from './GradientView';

export interface ProgressBarProps {
  total?: number;
  current?: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ total = 5, current = 1 }) => (
  <View style={styles.row}>
    {Array.from({ length: total }).map((_, i) =>
      i < current ? (
        <GradientView key={i} style={styles.seg} />
      ) : (
        <View key={i} style={[styles.seg, styles.empty]} />
      ),
    )}
  </View>
);

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.sm, paddingVertical: spacing.md },
  seg: { flex: 1, height: 5, borderRadius: radius.pill },
  empty: { backgroundColor: colors.border },
});

export default React.memo(ProgressBar);
