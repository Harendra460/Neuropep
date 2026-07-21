import React, { useMemo, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { AppText, AiBubble, BuilderScaffold, Chip, Card, GradientView } from '../../components';
import { frequencies, reminderTimes } from '../../data/mock';
import { colors, radius, spacing } from '../../theme';
import type { BuilderScreenProps } from '../../navigation/types';

interface Day { d: string; n: number; }
const WEEK: Day[] = [
  { d: 'M', n: 12 }, { d: 'T', n: 13 }, { d: 'W', n: 14 },
  { d: 'Th', n: 15 }, { d: 'F', n: 16 }, { d: 'Sa', n: 17 }, { d: 'Su', n: 18 }
];

const FrequencyScreen: React.FC<BuilderScreenProps<'Frequency'>> = ({ navigation }) => {
  const [freq, setFreq] = useState('Weekly');
  const [time, setTime] = useState('7:00 PM');
  const [activeDay] = useState(12);

  // Stable per-option handlers so memoized Chips only re-render on selection change.
  const selectFreq = useMemo(
    () => Object.fromEntries(frequencies.map((f) => [f, () => setFreq(f)])),
    [],
  );
  const selectTime = useMemo(
    () => Object.fromEntries(reminderTimes.map((t) => [t, () => setTime(t)])),
    [],
  );

  return (
    <BuilderScaffold
      step={3}
      onBack={() => navigation.goBack()}
      nextLabel="Next : Track priorities"
      onNext={() => navigation.navigate('Priorities')}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <AiBubble text="Let’s plan the rhythm. I’ll keep reminders quiet but reliable." />
        <AppText variant="h2">Dosage Frequency</AppText>

        <View style={styles.field}>
          <AppText variant="h3">Select frequency</AppText>
          <View style={styles.chipRow}>
            {frequencies.map((f) => (
              <Chip key={f} label={f} selected={freq === f} onPress={selectFreq[f]} style={styles.flexChip} />
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <View style={styles.rowBetween}>
            <AppText variant="h3">Reminder time</AppText>
            <AppText variant="h3" style={styles.link} gradient>Set Custom time</AppText>
          </View>
          <View style={styles.chipRow}>
            {reminderTimes.map((t) => (
              <Chip key={t} label={t} selected={time === t} onPress={selectTime[t]} style={styles.flexChip} />
            ))}
          </View>
        </View>

        <Card style={styles.preview} flat>
          <AppText variant="h3">Schedule preview</AppText>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.week}
          >
            {WEEK.map((w) => (
              <View key={w.n} style={styles.dayCol}>
                <AppText variant="small">{w.d}</AppText>
                {activeDay === w.n ? (
                  <GradientView
                    style={[styles.dayCell, styles.dayCellOn]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                  >
                    <AppText variant="body" style={styles.dayNumOn}>{String(w.n)}</AppText>
                  </GradientView>
                ) : (
                  <View style={styles.dayCell}>
                    <AppText variant="body" style={styles.dayNum}>{String(w.n)}</AppText>
                  </View>
                )}
              </View>
            ))}
          </ScrollView>
          <AppText variant="small">Reminder time : {time}</AppText>
        </Card>
      </ScrollView>
    </BuilderScaffold>
  );
};

const styles = StyleSheet.create({
  scroll: { paddingBottom: spacing.lg, gap: spacing.lg },
  field: { gap: spacing.sm },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  link: { color: colors.primary, textDecorationLine: 'underline' },
  chipRow: { flexDirection: 'row', gap: spacing.md },
  flexChip: { flex: 1, justifyContent: 'center' },
  preview: { backgroundColor: colors.surfaceAlt, gap: spacing.lg },
  week: { flexDirection: 'row', gap: spacing.xl, paddingVertical: spacing.xs },
  dayCol: { alignItems: 'center', gap: spacing.sm },
  dayCell: {
    width: 44, height: 44, borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: colors.border,
  },
  dayCellOn: { borderColor: 'transparent' },
  dayNum: { color: colors.textPrimary },
  dayNumOn: { color: colors.textOnPrimary },
});

export default FrequencyScreen;
