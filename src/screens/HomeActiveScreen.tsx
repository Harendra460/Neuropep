import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Pressable, Modal, useWindowDimensions } from 'react-native';
import { AppText, Card, DynamicIcon, GradientView, GradientIcon, HomeHeader, MorningBriefHeader } from '../components';
import {
  stackStats, priorityMetrics, todaysChecklist, quickLinks,
  ChecklistItem,
} from '../data/mock';
import { colors, radius, spacing, shadow } from '../theme';
import type { MainTabScreenProps } from '../navigation/types';
import SirenArt from '../assets/siren.svg';
import FatLoss from '../assets/fat_loss.svg';
import CheckBoxTick from '../assets/check_box_tick.svg';
import StarSolid from '../assets/star_solid.svg';
import MedicationArt from '../assets/medication.svg';
import ScheduleArt from '../assets/schedule.svg';
import PlusArt from '../assets/plus.svg';
import WeightArt from '../assets/weight.svg';
import CheckInArt from '../assets/check_in.svg';
import CalculatorArt from '../assets/calculator.svg';

// Downloaded quick-link icons, keyed by QuickLink id. `w`/`h` are the SVG's
// intrinsic viewBox size so we can render at a fixed height without distortion.
const QUICK_ICONS: Record<string, { Art: React.FC<{ width: number; height: number }>; w: number; h: number }> = {
  add_med: { Art: MedicationArt, w: 12, h: 16 },
  add_schedule: { Art: ScheduleArt, w: 19, h: 19 },
  log_dose: { Art: PlusArt, w: 13, h: 13 },
  log_weight: { Art: WeightArt, w: 20, h: 20 },
  daily_check: { Art: CheckInArt, w: 19, h: 19 },
  calculator: { Art: CalculatorArt, w: 18, h: 20 },
};
const QUICK_ICON_SIZE = 20;

const HomeActiveScreen: React.FC<MainTabScreenProps<'Home'>> = ({ navigation }) => {
  const [quickOpen, setQuickOpen] = useState(false);
  const [checklist, setChecklist] = useState<ChecklistItem[]>(todaysChecklist);
  const { width } = useWindowDimensions();
  // Two columns inside the sheet: subtract the backdrop inset, the sheet's horizontal padding
  // and the inter-column gap, then split.
  const qTileWidth = (width - spacing.lg * 2 - spacing.xl * 2 - spacing.md) / 2;

  const markDone = (id: number) =>
    setChecklist((prev) => prev.map((c) => (c.id === id ? { ...c, done: !c.done } : c)));

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <HomeHeader />

        <Card style={styles.brief}>
          <MorningBriefHeader />
          <AppText variant="bodyMuted" style={styles.briefBody}>
            Recovery is up <AppText variant="bodyMuted" style={styles.briefBold}>8%</AppText> after last night’s sleep. Your <AppText variant="bodyMuted" style={styles.briefBold}>BPC-157</AppText> cycle enters <AppText variant="bodyMuted" style={styles.briefBold}>week 3</AppText>.
          </AppText>
        </Card>

        <Card style={styles.warn}>
          <View style={styles.warnRow}>
            <SirenArt width={20} height={20} />
            <View style={styles.warnText}>
              <AppText variant="h4">You haven’t logged weight in 3 days</AppText>
              <AppText variant="small">Kindly log your weight to maintain your streak.</AppText>
              <AppText variant="small" style={styles.dismiss}>Dismiss</AppText>
            </View>
          </View>
        </Card>

        <View style={styles.stackHead}>
          <GradientIcon size={18}>
            <FatLoss width={18} height={18} color="#000" />
          </GradientIcon>
          <AppText variant="h3">Fat loss stack</AppText>
        </View>
        <View style={styles.statsRow}>
          {stackStats.map((s) => (
            <Card key={s.label} style={styles.statTile}>
              <AppText variant="h2" style={styles.statValue}>{s.value}</AppText>
              <AppText variant="small">{s.label}</AppText>
            </Card>
          ))}
        </View>

        <Card style={styles.checklist} flat>
          <AppText variant="h3">Today’s Checklist</AppText>
          {checklist.map((c) => (
            <Card key={c.id} style={styles.checkItem}>
              <View style={styles.checkText}>
                <AppText variant="h3">{c.name}</AppText>
                <View style={styles.doseRow}>
                  <AppText variant="small">{c.dose}</AppText>
                  <AppText variant="small" style={[styles.warnTime, styles.bullet]}>•</AppText>
                  <AppText variant="small" style={styles.warnTime}>{c.time}</AppText>
                </View>
              </View>
              <Pressable onPress={() => markDone(c.id)}>
                {c.done ? (
                  <GradientView style={styles.markBtn}>
                    <AppText variant="small" style={styles.onPrimary}>Done</AppText>
                  </GradientView>
                ) : (
                  <View style={styles.markBtn}>
                    <AppText variant="small" gradient>Mark as done</AppText>
                  </View>
                )}
              </Pressable>
            </Card>
          ))}
        </Card>

        <View style={styles.metricHead}>
          <CheckBoxTick width={16} height={16} />
          <AppText variant="small" style={styles.metricLabel}>Priority Metrices</AppText>
        </View>
        <View style={styles.statsRow}>
          {priorityMetrics.map((m) => (
            <Card key={m.label} style={styles.statTile}>
              <AppText variant="h2" style={styles.statValue}>{m.value}</AppText>
              <AppText variant="small">{m.label}</AppText>
            </Card>
          ))}
        </View>

        <Pressable style={styles.aiBtnWrap} onPress={() => setQuickOpen(true)}>
          <GradientView style={styles.aiBtn}>
            <StarSolid width={18} height={18} color={colors.textOnPrimary} />
            <AppText variant="h3" style={styles.onPrimary}>Tell AI what to do</AppText>
          </GradientView>
        </Pressable>
      </ScrollView>

      <Modal visible={quickOpen} transparent animationType="fade" onRequestClose={() => setQuickOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setQuickOpen(false)}>
          <Pressable style={styles.sheet}>
            <AppText variant="h2" style={styles.sheetTitle}>
              Quick Links
            </AppText>
            <View style={styles.grid}>
              {quickLinks.map((q) => {
                const qi = QUICK_ICONS[q.id];
                const Art = qi?.Art;
                return (
                  <Card
                    key={q.id}
                    style={[styles.qTile, { width: qTileWidth }]}
                    onPress={() => {
                      setQuickOpen(false);
                      if (q.screen) navigation.navigate(q.screen);
                    }}
                  >
                    {Art ? (
                      <Art width={(QUICK_ICON_SIZE * qi.w) / qi.h} height={QUICK_ICON_SIZE} />
                    ) : (
                      <DynamicIcon name={q.icon} size={QUICK_ICON_SIZE} color={colors.textPrimary} />
                    )}
                    <AppText variant="small" style={styles.qLabel}>{q.label}</AppText>
                  </Card>
                );
              })}
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.lg, gap: spacing.md },
  onPrimary: { color: colors.textOnPrimary },
  brief: { backgroundColor: colors.bg },
  briefBody: { marginTop: spacing.md },
  briefBold: { color: colors.textPrimary, fontWeight: '700' },
  warn: { backgroundColor: colors.violetTint, borderColor: colors.violetTint, gap: spacing.xs, paddingBottom: -spacing.sm },
  warnRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  warnText: { flex: 1, gap: spacing.xs },
  warnTime: { color: colors.warning },
  doseRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  bullet: { fontSize: 24 },
  dismiss: { color: colors.danger, textAlign: 'right', fontSize: 15, marginVertical: spacing.sm },
  stackHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.sm },
  statsRow: { flexDirection: 'row', gap: spacing.md },
  statTile: { flex: 1, gap: spacing.xs, alignItems: 'flex-start' },
  metricLabel: { color: colors.textPrimary },
  statValue: { fontWeight: '700' },
  sheetTitle: { color: colors.textSecondary },
  checklist: { backgroundColor: colors.surfaceAlt, gap: spacing.md },
  checkItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  checkText: { flex: 1, gap: 2 },
  markBtn: {
    borderWidth: 1, borderColor: colors.primary, borderRadius: radius.lg,
    paddingVertical: spacing.sm, paddingHorizontal: spacing.md,
    alignItems: 'center', justifyContent: 'center',
  },
  metricHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.sm },
  aiBtnWrap: { alignSelf: 'flex-end', marginTop: spacing.sm },
  aiBtn: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    borderRadius: radius.pill,
    paddingVertical: spacing.md, paddingHorizontal: spacing.lg,
    ...shadow.card,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  sheet: {
    alignSelf: 'stretch',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl, gap: spacing.lg,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  qTile: {
    height: 110,
    gap: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qLabel: { color: colors.textPrimary, textAlign: 'center' },
});

export default HomeActiveScreen;
