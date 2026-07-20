import React, { useEffect, useState, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import { AppText, ScreenHeader, Card, Spinner } from '../../components';
import { buildingSteps } from '../../data/mock';
import { colors, radius, spacing } from '../../theme';
import type { BuilderScreenProps } from '../../navigation/types';
import Star from '../../assets/star.svg';

/** Concentric halo rings (outermost first); the first one pulses its opacity. */
const RINGS: { size: number; opacity: number }[] = [
  { size: 210, opacity: 0.25 },
  { size: 160, opacity: 0.40 },
];

const BuildingScreen: React.FC<BuilderScreenProps<'Building'>> = ({ navigation }) => {
  const [revealed, setRevealed] = useState(0);
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ]),
    ).start();
  }, [pulse]);

  useEffect(() => {
    if (revealed < buildingSteps.length) {
      const t = setTimeout(() => setRevealed((r) => r + 1), 800);
      return () => clearTimeout(t);
    }
    const done = setTimeout(
      () => navigation.getParent()?.navigate('Main', { screen: 'Home', params: { active: true } }),
      900,
    );
    return () => clearTimeout(done);
  }, [revealed, navigation]);

  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.15] });
  const opacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.35, 0.15] });

  return (
    <View style={styles.container}>
      <ScreenHeader title="Smart Protocol Builder" onBack={() => navigation.goBack()} />

      <View style={styles.hero}>
        {RINGS.map((r, i) => (
          <Animated.View
            key={r.size}
            style={[
              styles.ring,
              {
                width: r.size,
                height: r.size,
                opacity: i === 0 ? opacity : r.opacity,
                transform: [{ scale }],
              },
            ]}
          />
        ))}
        <View style={styles.sparkle}><Star width={60} height={60} /></View>
      </View>

      <AppText variant="h3" style={styles.title}>Building Your Protocol</AppText>
      <AppText variant="bodyMuted" style={styles.subtitle}>
        Neuro pep is generating the protocol plan personalized to your goals.
      </AppText>

      <View style={styles.steps}>
        {buildingSteps.slice(0, revealed).map((s, i) => {
          const inProgress = i === revealed - 1;
          return (
            <Card key={i} flat selected={inProgress} style={inProgress ? undefined : styles.step}>
              <View style={styles.stepRow}>
                {inProgress ? <Spinner size={20} /> : null}
                <AppText variant="body">{s}</AppText>
              </View>
            </Card>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: spacing.lg },
  hero: { height: 300, alignItems: 'center', justifyContent: 'center' },
  ring: { position: 'absolute', borderRadius: radius.pill, backgroundColor: colors.violetTint },
  sparkle: {
    width: 120, height: 120, borderRadius: radius.pill,
    backgroundColor: colors.violetTintStrong,
    alignItems: 'center', justifyContent: 'center',
  },
  title: { textAlign: 'center', fontWeight: 700 },
  subtitle: { textAlign: 'center', paddingHorizontal: spacing.xl, marginTop: spacing.sm, fontSize: 15},
  steps: { marginTop: spacing.xl, gap: spacing.md },
  step: { backgroundColor: colors.violetTint },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
});

export default BuildingScreen;
