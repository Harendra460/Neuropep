import React from 'react';
import { Pressable, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import AppText from './AppText';
import { colors, radius, spacing } from '../theme';

export interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

const Chip: React.FC<ChipProps> = ({ label, selected, onPress, icon, style }) => (
  <Pressable
    onPress={onPress}
    style={[styles.chip, selected ? styles.selected : styles.unselected, style]}
  >
    {icon}
    <AppText variant="small" style={[styles.label, selected && styles.labelSelected]} gradient={selected}>
      {label}
    </AppText>
  </Pressable>

);

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  unselected: { backgroundColor: colors.surface, borderColor: colors.borderStrong },
  selected: { backgroundColor: colors.violetTint, borderColor: colors.primary },
  label: { color: colors.textPrimary },
  labelSelected: { color: colors.primary },
});

export default Chip;
