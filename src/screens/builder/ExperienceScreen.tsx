import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { AppText, AiBubble, BuilderScaffold, Card, GradientView } from '../../components';
import { experienceLevels } from '../../data/mock';
import { colors, radius, spacing } from '../../theme';
import type { BuilderScreenProps } from '../../navigation/types';

const ExperienceScreen: React.FC<BuilderScreenProps<'Experience'>> = ({ navigation }) => {
  const [selected, setSelected] = useState('beginner');

  return (
    <BuilderScaffold
      step={1}
      onBack={() => navigation.goBack()}
      nextLabel="Next : Fill out your basic details"
      onNext={() => navigation.navigate('Baseline')}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <AiBubble text="How experienced are you? I’ll calibrate dosing and detail level accordingly." />
        <AppText variant="h2">Your Experience</AppText>

        {experienceLevels.map((lvl) => {
          const active = selected === lvl.id;
          return (
            <Card key={lvl.id} selected={active} onPress={() => setSelected(lvl.id)} style={styles.row}>
              <View style={styles.rowText}>
                <AppText variant="h3" style={styles.rowTitle}>{lvl.title}</AppText>
                <AppText variant="small" style={styles.rowSub}>{lvl.subtitle}</AppText>
              </View>
              <View style={[styles.radio, active && styles.radioOn]}>
                {active ? <GradientView style={styles.dot} /> : null}
              </View>
            </Card>
          );
        })}
      </ScrollView>
    </BuilderScaffold>
  );
};

const styles = StyleSheet.create({
  scroll: { paddingBottom: spacing.lg, gap: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  rowText: { flex: 1, gap: 2 },
  rowTitle: { fontFamily: 'Poppins', fontWeight: 600, color: colors.textPrimary },
  rowSub: { fontFamily: 'Poppins', color: colors.textSecondary },
  radio: {
    width: 22, height: 22, borderRadius: radius.pill,
    borderWidth: 1.5, borderColor: colors.borderStrong,
    alignItems: 'center', justifyContent: 'center',
  },
  radioOn: { borderColor: colors.primary },
  dot: { width: 11, height: 11, borderRadius: radius.pill },
});

export default ExperienceScreen;
