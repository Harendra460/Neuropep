import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AppText from './AppText';
import { colors, spacing } from '../theme';

export interface ScreenHeaderProps {
  title: string;
  onBack?: () => void;
  right?: React.ReactNode;
  /** Override the default Ionicons `arrow-back` glyph. */
  backIcon?: React.ReactNode;
}

const ScreenHeader: React.FC<ScreenHeaderProps> = ({ title, onBack, right, backIcon }) => (
  <View style={styles.row}>
    <Pressable onPress={onBack} hitSlop={10} accessibilityLabel="Go back">
      {backIcon ?? <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />}
    </Pressable>
    <AppText variant="h3" style={styles.title}>{title}</AppText>
    <View style={styles.right}>{right}</View>
  </View>
);

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.md, gap: spacing.md },
  title: { flex: 1, color: colors.textPrimary, fontWeight: 700 },
  right: { minWidth: 22, alignItems: 'flex-end' },
});

export default ScreenHeader;
