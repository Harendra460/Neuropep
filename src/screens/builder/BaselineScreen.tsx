import React, { useMemo, useState } from 'react';
import { View, StyleSheet, ScrollView, TextInput } from 'react-native';
import {
  AppText, AiBubble, BuilderScaffold, Chip, Stepper,
} from '../../components';
import { biologicalSex, activityLevels } from '../../data/mock';
import { colors, radius, spacing } from '../../theme';
import type { BuilderScreenProps } from '../../navigation/types';

const BaselineScreen: React.FC<BuilderScreenProps<'Baseline'>> = ({ navigation }) => {
  const [name, setName] = useState('');
  const [sex, setSex] = useState('Male');
  const [age, setAge] = useState(32);
  const [weight, setWeight] = useState(32);
  const [height, setHeight] = useState(32);
  const [activity, setActivity] = useState('Beginner');

  // Stable per-option handlers so memoized Chips only re-render on selection change.
  const selectSex = useMemo(
    () => Object.fromEntries(biologicalSex.map((s) => [s, () => setSex(s)])),
    [],
  );
  const selectActivity = useMemo(
    () => Object.fromEntries(activityLevels.map((a) => [a, () => setActivity(a)])),
    [],
  );

  return (
    <BuilderScaffold
      step={2}
      onBack={() => navigation.goBack()}
      nextLabel="Next : Set dosage frequency"
      onNext={() => navigation.navigate('Frequency')}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <AiBubble text="A few baseline numbers help me personalize doses and trend analysis." />
        <AppText variant="h2">A little Bit Baseline Profile</AppText>

        <View style={styles.field}>
          <AppText variant="h3">Your Full Name</AppText>
          <TextInput
            placeholder="eg: jamesanderson"
            placeholderTextColor={colors.textMuted}
            value={name}
            onChangeText={setName}
            style={styles.input}
          />
        </View>

        <View style={styles.field}>
          <AppText variant="h3">Your Biological Sex</AppText>
          <View style={styles.chipRow}>
            {biologicalSex.map((s) => (
              <Chip key={s} label={s} selected={sex === s} onPress={selectSex[s]} style={styles.flexChip} />
            ))}
          </View>
        </View>

        <Stepper label="Age" value={age} onChange={setAge} />
        <Stepper label="Weight (lbs)" value={weight} onChange={setWeight} />
        <Stepper label="Height (cm)" value={height} onChange={setHeight} />

        <View style={styles.field}>
          <AppText variant="h3">Activity Level</AppText>
          <View style={styles.chipRow}>
            {activityLevels.map((a) => (
              <Chip key={a} label={a} selected={activity === a} onPress={selectActivity[a]} style={styles.flexChip} />
            ))}
          </View>
        </View>
      </ScrollView>
    </BuilderScaffold>
  );
};

const styles = StyleSheet.create({
  scroll: { paddingBottom: spacing.lg, gap: spacing.lg },
  field: { gap: spacing.sm, marginTop: spacing.sm },
  input: {
    borderWidth: 0.5, borderColor: colors.textMuted, borderRadius: radius.md,
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
    fontFamily: 'Poppins-Regular', color: colors.textPrimary,
  },
  chipRow: { flexDirection: 'row', gap: spacing.sm, borderColor: colors.textMuted },
  flexChip: { flex: 1, justifyContent: 'center' },
});

export default BaselineScreen;
