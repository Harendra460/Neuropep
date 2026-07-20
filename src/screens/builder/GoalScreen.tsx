import React, { useState } from 'react';
import { View, StyleSheet, FlatList, useWindowDimensions, type ListRenderItem } from 'react-native';
import type { SvgProps } from 'react-native-svg';
import { AppText, AiBubble, BuilderScaffold, Card } from '../../components';
import { goals, type Goal } from '../../data/mock';
import { colors, spacing } from '../../theme';
import type { BuilderScreenProps } from '../../navigation/types';
import FatLossArt from '../../assets/fat_loss.svg';
import MuscleArt from '../../assets/muscle.svg';
import RecoveryArt from '../../assets/recovery.svg';
import OptimizationArt from '../../assets/optimization.svg';
import EnergyArt from '../../assets/energy.svg';
import WellnessArt from '../../assets/wellness.svg';

/** Map each goal to its Figma icon asset (keyed by goal id). */
const GOAL_ART: Record<string, React.FC<SvgProps>> = {
  fat_loss: FatLossArt,
  muscle: MuscleArt,
  recovery: RecoveryArt,
  sleep: OptimizationArt,
  energy: EnergyArt,
  longevity: WellnessArt,
};

const GoalScreen: React.FC<BuilderScreenProps<'Goal'>> = ({ navigation }) => {
  const [selected, setSelected] = useState('fat_loss');
  const { width } = useWindowDimensions();
  // Two columns: subtract the container padding (both sides) and the inter-column gap, then split.
  const tileWidth = (width - spacing.lg * 2 - spacing.md) / 2;

  const renderGoal: ListRenderItem<Goal> = ({ item: g }) => {
    const active = selected === g.id;
    const Art = GOAL_ART[g.id];
    return (
      <Card style={[styles.tile, { width: tileWidth }]} selected={active} onPress={() => setSelected(g.id)}>
        {Art ? (
          <Art width={20} height={20} color={active ? colors.primary : colors.textPrimary} />
        ) : null}
        <AppText variant="h3" style={styles.tileTitle}>{g.title}</AppText>
        <AppText variant="small" style={styles.tileSub}>{g.subtitle}</AppText>
      </Card>
    );
  };

  return (
    <BuilderScaffold
      step={0}
      onBack={() => navigation.goBack()}
      nextLabel="Next : Choose your experience"
      onNext={() => navigation.navigate('Experience')}
    >
      <FlatList
        data={goals}
        keyExtractor={(g) => g.id}
        renderItem={renderGoal}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <AiBubble text="What’s your primary goal? I’ll shape your protocol and tracking around it." />
            <AppText variant="h2" style={styles.heading}>Choose your Goal</AppText>
          </View>
        }
      />
    </BuilderScaffold>
  );
};

const styles = StyleSheet.create({
  scroll: { paddingBottom: spacing.lg, gap: spacing.md },
  header: { gap: spacing.lg, marginBottom: spacing.md },
  heading: { marginTop: spacing.sm },
  row: { gap: spacing.md },
  tile: {
    height: 150,
    paddingVertical: spacing.xl,
    gap: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileTitle: { textAlign: 'center' },
  tileSub: { textAlign: 'center' },
});

export default GoalScreen;
