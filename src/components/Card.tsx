import React from 'react';
import { View, StyleSheet, Pressable, StyleProp, ViewStyle } from 'react-native';
import { colors, radius, spacing, shadow } from '../theme';

export interface CardProps {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  selected?: boolean;
  flat?: boolean;
  /** Stretch to fill its flex parent (equal width/height in a row or column). */
  fill?: boolean;
}

const Card: React.FC<CardProps> = ({ children, style, onPress, selected, flat, fill }) => {
  const content = (
    <View style={[styles.card, !flat && shadow.soft, selected && styles.selected, fill && !onPress && styles.fill, style]}>
      {children}
    </View>
  );
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [fill && styles.fill, pressed && styles.pressed]}
      >
        {content}
      </Pressable>
    );
  }
  return content;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selected: { backgroundColor: colors.violetTint, borderColor: colors.primary },
  fill: { flex: 1 },
  pressed: { opacity: 0.85 },
});

export default Card;
