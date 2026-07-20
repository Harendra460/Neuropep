import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { AppText, Card, GradientButton, HomeHeader, MorningBriefHeader } from '../components';
import { PlusIcon } from '../components/icons';
import { morningBrief } from '../data/mock';
import { colors, spacing } from '../theme';
import type { MainTabScreenProps } from '../navigation/types';
import Lock from '../assets/lock.svg';
import Star from '../assets/star.svg';

const HomeNewScreen: React.FC<MainTabScreenProps<'Home'>> = ({ navigation }) => (
  <View style={styles.container}>
    <ScrollView contentContainerStyle={styles.scroll}>
      <HomeHeader />

      <Card style={styles.brief} selected>
        <MorningBriefHeader />
        <View style={styles.lockBox}>
          <View style={styles.lockCircle}><Lock width={20} height={20} /></View>
          <AppText variant="bodyMuted" style={styles.lockText}>{morningBrief.short}</AppText>
        </View>
      </Card>

      <View style={styles.center}>
        <Star width={60} height={60} />
        <AppText variant="h3" style={styles.centerTitle}>
          Built Your Peptide Protocol With Our Smart Protocol Builder
        </AppText>
        <AppText variant="bodyMuted" style={styles.centerBody}>
          Set your goal, experience level, frequency preference and let our AI handle your stack
        </AppText>
      </View>

      <GradientButton
        label="Build your stack"
        icon={<PlusIcon size={18} color={colors.textOnPrimary} />}
        onPress={() => navigation.navigate('Builder')}
      />
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.lg, gap: spacing.sm },
  brief: { marginTop: spacing.sm, backgroundColor: colors.bg },
  lockBox: { alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm },
  lockCircle: {
    width: 45, height: 45, borderRadius: 15,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center', justifyContent: 'center',
  },
  lockText: { textAlign: 'center', fontSize: 16, color: colors.textSecondary, maxWidth: '70%' },
  center: { alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xxxl },
  centerTitle: { textAlign: 'center', paddingHorizontal: spacing.lg, fontWeight: 600, color: colors.textPrimary },
  centerBody: { textAlign: 'center', paddingHorizontal: spacing.xxl },
});

export default HomeNewScreen;
