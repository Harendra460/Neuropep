import React from 'react';
import { View, StyleSheet } from 'react-native';
import ScreenHeader from './ScreenHeader';
import ProgressBar from './ProgressBar';
import GradientButton from './GradientButton';
import { colors, spacing } from '../theme';

const TOTAL_STEPS = 5;

export interface BuilderScaffoldProps {
  /** Zero-based step index, forwarded to the ProgressBar. */
  step: number;
  onBack: () => void;
  nextLabel: string;
  onNext: () => void;
  children: React.ReactNode;
}

/** Shared chrome for the Smart Protocol Builder steps: header, progress and the Next button. */
const BuilderScaffold: React.FC<BuilderScaffoldProps> = ({ step, onBack, nextLabel, onNext, children }) => (
  <View style={styles.container}>
    <ScreenHeader title="Smart Protocol Builder" onBack={onBack} />
    <ProgressBar total={TOTAL_STEPS} current={step} />
    {children}
    <View style={styles.footer}>
      <GradientButton label={nextLabel} onPress={onNext} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: spacing.lg },
  footer: { paddingVertical: spacing.lg },
});

export default BuilderScaffold;
