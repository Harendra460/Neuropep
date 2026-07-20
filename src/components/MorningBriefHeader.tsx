import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppText from './AppText';
import { ArrowUpRight } from './icons';
import { colors, spacing } from '../theme';
import BulbArt2 from '../assets/bulb2.svg';

/** Card header shared by the Morning Brief cards on both Home states. */
const MorningBriefHeader: React.FC = () => (
  <View style={styles.head}>
    <View style={styles.title}>
      <BulbArt2 width={20} height={20} />
      <AppText variant="h3" style={styles.primaryText} gradient>Morning Brief</AppText>
    </View>
    <ArrowUpRight size={18} color={colors.textPrimary} />
  </View>
);

const styles = StyleSheet.create({
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  primaryText: { color: colors.primary },
});

export default MorningBriefHeader;
