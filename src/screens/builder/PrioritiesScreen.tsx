import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import type { SvgProps } from 'react-native-svg';
import { AppText, AiBubble, BuilderScaffold, Card, GradientIcon } from '../../components';
import { XIcon, PlusIcon } from '../../components/icons';
import { trackingPriorities, priorityMetrics } from '../../data/mock';
import { colors, radius, spacing } from '../../theme';
import type { BuilderScreenProps } from '../../navigation/types';
import CheckBoxTick from '../../assets/check_box_tick.svg';
import WeightArt from '../../assets/weight.svg';
import SleepArt from '../../assets/sleep.svg';
import MoodArt from '../../assets/mood.svg';
import RecoveryArt from '../../assets/recovery.svg';
import DropArt from '../../assets/drop.svg';

/** Map each tracking priority (by id) to its SVG asset. */
const PRIORITY_ART: Record<string, React.FC<SvgProps>> = {
  weight: WeightArt,
  sleep: SleepArt,
  side_effects: WeightArt,
  mood: MoodArt,
  recovery: RecoveryArt,
  hydration: DropArt,
};

const PrioritiesScreen: React.FC<BuilderScreenProps<'Priorities'>> = ({ navigation }) => {
  const [selected, setSelected] = useState<string[]>(['weight']);

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <BuilderScaffold
      step={4}
      onBack={() => navigation.goBack()}
      nextLabel="Activate your stack"
      onNext={() => navigation.navigate('Building')}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <AiBubble text="What should I pay closer attention to? Pick any categories." />

        <View style={styles.headingRow}>
          <AppText variant="h2">Tracking priorities</AppText>
          <AppText variant="small"> (Select Multiple)</AppText>
        </View>

        <View style={styles.grid}>
          {trackingPriorities.map((p) => {
            const active = selected.includes(p.id);
            const Art = PRIORITY_ART[p.id];
            return (
              <Pressable
                key={p.id}
                onPress={() => toggle(p.id)}
                style={[styles.chip, active ? styles.chipOn : styles.chipOff]}
              >
                {Art ? (
                  active ? (
                    <GradientIcon size={18}>
                      <Art width={18} height={18} color="#000" />
                    </GradientIcon>
                  ) : (
                    <Art width={18} height={18} color={colors.textPrimary} />
                  )
                ) : null}
                <View style={styles.chipLabel}>
                  <AppText variant="small" style={styles.chipLabelText} gradient={active}>
                    {p.label}
                  </AppText>
                </View>
                {active
                  ? <XIcon size={16} gradient />
                  : <PlusIcon size={16} color={colors.textPrimary} />}
              </Pressable>
            );
          })}
        </View>

        <Card style={styles.preview} flat>
          <AppText variant="h3">Dashboard Preview</AppText>
          <View style={styles.metricHead}>
            <CheckBoxTick width={16} height={16} />
            <AppText variant="small" style={styles.primaryText}>Priority Metrices</AppText>
          </View>
          <View style={styles.metricRow}>
            {priorityMetrics.map((m) => (
              <Card key={m.label} style={styles.metricTile}>
                <AppText variant="h2" style={styles.metricValue}>{m.value}</AppText>
                <AppText variant="small">{m.label}</AppText>
              </Card>
            ))}
          </View>
        </Card>
      </ScrollView>
    </BuilderScaffold>
  );
};

const styles = StyleSheet.create({
  scroll: { paddingBottom: spacing.lg, gap: spacing.lg },
  headingRow: { flexDirection: 'row', alignItems: 'baseline' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    paddingVertical: spacing.md, paddingHorizontal: spacing.lg,
    borderRadius: radius.md, borderWidth: 1, width: '47.5%',
  },
  chipOff: { backgroundColor: colors.surface, borderColor: colors.textMuted, borderWidth: 0.5 },
  chipOn: { backgroundColor: colors.violetTint, borderColor: colors.primary },
  chipLabel: { flex: 1 },
  chipLabelText: { color: colors.textPrimary },
  primaryText: { color: colors.textPrimary },
  preview: { backgroundColor: colors.surfaceAlt, gap: spacing.md },
  metricHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  metricRow: { flexDirection: 'row', gap: spacing.md },
  metricTile: { flex: 1, gap: spacing.xs, alignItems: 'flex-start', backgroundColor: colors.bg },
  metricValue: { fontWeight: 'bold' },
});

export default PrioritiesScreen;
