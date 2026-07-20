import React from 'react';
import { Text, StyleSheet, Pressable, View, StyleProp, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, radius, spacing, typography } from '../theme';

export interface GradientButtonProps {
  label: string;
  onPress?: () => void;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}

/** Primary CTA with the brand gradient (#BD2BF2 → #8B5CF6). */
const GradientButton: React.FC<GradientButtonProps> = ({
  label, onPress, icon, style, disabled,
}) => (
  <Pressable
    onPress={onPress}
    disabled={disabled}
    style={({ pressed }) => [styles.wrap, pressed && styles.pressed, style]}
    accessibilityRole="button"
    accessibilityLabel={label}
  >
    <LinearGradient
      colors={[colors.gradientStart, colors.gradientEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      locations={[0.5, 1]}
      style={[styles.gradient, disabled && styles.disabled]}
    >
      {icon ? <View style={styles.icon}>{icon}</View> : null}
      <Text style={styles.label}>{label}</Text>
    </LinearGradient>
  </Pressable>
);

const styles = StyleSheet.create({
  wrap: { borderRadius: radius.md, overflow: 'hidden' },
  pressed: { opacity: 0.9 },
  gradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.md,
  },
  disabled: { opacity: 0.5 },
  icon: { marginRight: spacing.sm },
  label: {
    color: colors.textOnPrimary,
    fontFamily: typography.display,
    fontSize: typography.sizes.h3,
    fontWeight: 600,
  },
});

export default GradientButton;
