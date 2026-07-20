import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import AppText from './AppText';
import { colors, radius, spacing } from '../theme';

export interface StepperProps {
  label: string;
  value: number;
  onChange: (next: number) => void;
  min?: number;
}

const Stepper: React.FC<StepperProps> = ({ label, value, onChange, min = 0 }) => (
  <View style={styles.row}>
    <AppText variant="body">{label}</AppText>
    <View style={styles.controls}>
      <Pressable
        style={styles.btn}
        onPress={() => onChange(Math.max(min, value - 1))}
        accessibilityLabel={`Decrease ${label}`}
      >
        <AppText variant="h1" style={styles.sign}>−</AppText>
      </Pressable>
      <AppText variant="h3" style={styles.value}>{String(value)}</AppText>
      <Pressable
        style={styles.btn}
        onPress={() => onChange(value + 1)}
        accessibilityLabel={`Increase ${label}`}
      >
        <AppText variant="h1" style={styles.sign}>+</AppText>
      </Pressable>
    </View>
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderWidth: 0.5,
    borderColor: colors.textMuted,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  controls: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  btn: {paddingHorizontal: spacing.sm, alignItems: 'center' },
  sign: { color: colors.textPrimary, fontWeight: 700, fontFamily: 'Poppins' },
  value: { textAlign: 'center', fontWeight: 700, fontFamily: 'Poppins'},
});

export default Stepper;
