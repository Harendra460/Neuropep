import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppText from './AppText';
import { colors, radius, spacing } from '../theme';
import Message from '../assets/message.svg';

export interface AiBubbleProps {
  text?: string;
  children?: React.ReactNode;
}

/** AI assistant message: sparkle avatar + soft pink bubble. */
const AiBubble: React.FC<AiBubbleProps> = ({ text, children }) => (
  <View style={styles.row}>
    <View style={styles.avatar}>
      <Message width={16} height={16} />
    </View>
    <View style={styles.bubble}>
      {text ? <AppText variant="small" style={styles.text}>{text}</AppText> : children}
    </View>
  </View>
);

const styles = StyleSheet.create({
  text: { fontFamily: 'Poppins', color: colors.textPrimary },
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.violetBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubble: {
    flexShrink: 1,
    maxWidth: '65%',
    backgroundColor: colors.chatAiBubble,
    borderRadius: radius.lg,
    borderBottomLeftRadius: 0,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
});

export default React.memo(AiBubble);
