import React from 'react';
import { View, StyleSheet } from 'react-native';
import { AppText, Card } from '../components';
import { GoogleIcon } from '../components/icons';
import { colors, radius, spacing } from '../theme';
import type { RootScreenProps } from '../navigation/types';
import LoginArt from '../assets/login.svg';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoginScreen: React.FC<RootScreenProps<'Login'>> = ({ navigation }) => (
  <SafeAreaView style={styles.safe}>
    <View style={styles.container}>
      <View style={styles.hero}>
        <LoginArt width="100%" height="100%" />
      </View>

      <View style={styles.bottom}>
        <AppText variant="h1" style={styles.tagline}>
          A smarter way to track peptides, recovery, and performance.
        </AppText>

        <Card style={styles.googleBtn} onPress={() => navigation.replace('Main')}>
          <GoogleIcon size={20} />
          <AppText variant="h3" style={styles.googleLabel}>Continue with Google</AppText>
        </Card>

        <AppText variant="tiny" style={styles.terms}>
          By Continuing, you agree to our{' '}
          <AppText variant="tiny" style={styles.link}>Terms of Services</AppText>
          {' '}and <AppText variant="tiny" style={styles.link}>Privacy Policy</AppText>
        </AppText>
      </View>
    </View>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { flex: 1, padding: spacing.lg },
  hero: { flex: 1, borderRadius: radius.lg, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  bottom: { paddingVertical: spacing.xl, gap: spacing.lg },
  tagline: { textAlign: 'center', lineHeight: 30, fontWeight: 600, color: colors.textPrimary },
  googleBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: spacing.md, paddingVertical: spacing.lg,
  },
  googleLabel: { color: colors.textPrimary, fontWeight: 600 },
  terms: { textAlign: 'center', lineHeight: 18 },
  link: { color: colors.primary },
});

export default LoginScreen;
