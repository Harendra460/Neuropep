import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TextInput, Pressable } from 'react-native';
import Svg, { Path, Text as SvgText } from 'react-native-svg';
import { AppText, ScreenHeader, Card, GradientButton } from '../components';
import { RefreshIcon, ChevronDown } from '../components/icons';
import { colors, radius, spacing, typography } from '../theme';
import type { RootScreenProps } from '../navigation/types';

const JAR_COLOR = '#8B5CF6';
const SWATCHES = [JAR_COLOR, '#8A6D00', '#0E8A7D'];

const MED_OPTIONS = ['Thylosomin', 'Semaglutide', 'Tirzepatide', 'Retatrutide'];
const CYCLE_OPTIONS = [
  '21 May (on : 7 - Off : 7) - 1 June',
  '1 June (on : 5 - Off : 5) - 11 June',
  'Continuous',
];
const SYRINGE_OPTIONS = ['U - 199', 'U - 100', 'U - 50', 'U - 30'];

// Bottle outline (cap + shouldered body) as one path, in a 200×280 space.
const BODY =
  'M60 50 L140 50 Q146 50 146 56 L146 68 C146 82 180 88 180 116 ' +
  'L180 238 Q180 268 150 268 L50 268 Q20 268 20 238 L20 116 ' +
  'C20 88 54 82 54 68 L54 56 Q54 50 60 50 Z';
// Light label band that sits on the glass, flush with the inner walls.
const LABEL_BAND = 'M22 118 H178 V190 H22 Z';
// Liquid, inset to the inner glass wall, with a gentle meniscus on top.
const LIQUID =
  'M23 190 Q100 182 177 190 L177 238 Q177 265 150 265 L50 265 Q23 265 23 238 Z';

interface VialProps {
  fill: string;
  label?: string;
  dose?: string;
}
const Vial: React.FC<VialProps> = ({ fill, label = 'Half', dose = '5mcg' }) => (
  <Svg width={84} height={118} viewBox="0 0 200 280">
    {/* Cap */}
    <Path
      d="M48 6 h104 a18 18 0 0 1 18 18 v10 a18 18 0 0 1 -18 18 h-104 a18 18 0 0 1 -18 -18 v-10 a18 18 0 0 1 18 -18 z"
      fill={colors.surface}
      stroke={JAR_COLOR}
      strokeWidth={4}
    />
    {/* Glass body */}
    <Path d={BODY} fill={colors.surface} stroke={JAR_COLOR} strokeWidth={4} />
    {/* Label band */}
    <Path d={LABEL_BAND} fill={colors.border} />
    {/* Liquid */}
    <Path d={LIQUID} fill={fill} />
    {/* Meniscus highlight */}
    <Path d="M26 189 Q100 181 174 189" fill="none" stroke="#FFFFFF" strokeOpacity={0.3} strokeWidth={3} />
    {/* Label */}
    <SvgText
      x={100}
      y={152}
      textAnchor="middle"
      fontFamily={typography.displayBold}
      fontSize={44}
      fill={colors.textPrimary}
    >
      {label}
    </SvgText>
    <SvgText
      x={100}
      y={182}
      textAnchor="middle"
      fontFamily={typography.body}
      fontSize={28}
      fill={colors.textSecondary}
    >
      {dose}
    </SvgText>
  </Svg>
);

interface FieldProps {
  label: string;
  value: string;
  unit?: string;
  onChange?: (t: string) => void;
  dropdown?: boolean;
  options?: string[];
}
const Field: React.FC<FieldProps> = ({ label, value, unit, onChange, dropdown, options }) => {
  const [open, setOpen] = useState(false);

  if (dropdown) {
    return (
      <View style={styles.field}>
        <AppText variant="small">{label}</AppText>
        <Pressable style={styles.inputRow} onPress={() => setOpen(o => !o)}>
          {unit ? <AppText variant="body" style={styles.unit}>{unit}</AppText> : null}
          <AppText variant="body" style={styles.selectValue} numberOfLines={1}>{value}</AppText>
          <View style={open ? styles.chevronOpen : undefined}>
            <ChevronDown size={18} color={colors.textSecondary} />
          </View>
        </Pressable>
        {open && options ? (
          <View style={styles.options}>
            {options.map(opt => (
              <Pressable
                key={opt}
                style={styles.option}
                onPress={() => {
                  onChange?.(opt);
                  setOpen(false);
                }}
              >
                <AppText variant="body" style={opt === value ? styles.optionActive : undefined}>
                  {opt}
                </AppText>
              </Pressable>
            ))}
          </View>
        ) : null}
      </View>
    );
  }

  return (
    <View style={styles.field}>
      <AppText variant="small">{label}</AppText>
      <View style={styles.inputRow}>
        {unit ? <AppText variant="body" style={styles.unit}>{unit}</AppText> : null}
        <TextInput
          value={value}
          onChangeText={onChange}
          editable={!!onChange}
          style={styles.input}
          placeholderTextColor={colors.textMuted}
        />
      </View>
    </View>
  );
};

const MedicationFormScreen: React.FC<RootScreenProps<'MedicationForm'>> = ({ navigation }) => {
  const [selectedColor, setSelectedColor] = useState(0);
  const [name, setName] = useState('Thylosomin');
  const [cycle, setCycle] = useState('21 May (on : 7 - Off : 7) - 1 June');
  const [syringe, setSyringe] = useState('U - 199');
  const [dose, setDose] = useState('5');
  const [bac, setBac] = useState('5');
  const [conc, setConc] = useState('5');
  const [start, setStart] = useState('12.5.2026');
  const [unit, setUnit] = useState('10 units');
  const [total, setTotal] = useState('20 doses');

  return (
    <View style={styles.container}>
      <ScreenHeader title="Add Medication" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Card style={styles.summary} flat>
          <View style={styles.summaryTop}>
            <Vial fill={SWATCHES[selectedColor]} label="Half" dose="5mcg" />
            <View style={styles.summaryRight}>
              <View style={styles.summaryMeta}>
                <View style={styles.metaCol}>
                  <AppText variant="small">Dose</AppText>
                  <AppText variant="body">5 mcg</AppText>
                </View>
                <View style={[styles.metaCol, styles.metaColLast]}>
                  <AppText variant="small">Refill</AppText>
                  <RefreshIcon size={18} color={colors.textPrimary} />
                </View>
              </View>

              <View style={styles.colorBlock}>
                <AppText variant="small">Select Color</AppText>
                <View style={styles.colorRow}>
                  {SWATCHES.map((c, i) => (
                    <Pressable
                      key={c}
                      style={[styles.swatch, { backgroundColor: c }]}
                      onPress={() => setSelectedColor(i)}
                    >
                      {selectedColor === i ? <AppText style={styles.tick}>✓</AppText> : null}
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>
          </View>
        </Card>

        <Card style={styles.group} flat>
          <Field label="Medication name" value={name} onChange={setName} dropdown options={MED_OPTIONS} />
          <Field label="Cycle Period" value={cycle} onChange={setCycle} dropdown options={CYCLE_OPTIONS} />
        </Card>

        <Card style={styles.group} flat>
          <Field label="Dose Amount" value={dose} unit="mcg" onChange={setDose} />
          <Field label="BAC Water" value={bac} unit="ml" onChange={setBac} />
        </Card>

        <Card style={styles.group} flat>
          <Field label="Concentration" value={conc} unit="mg/ml" onChange={setConc} />
          <Field label="Start date" value={start} onChange={setStart} />
          <Field label="Unit per dose" value={unit} onChange={setUnit} />
          <Field label="Total dose in vial" value={total} onChange={setTotal} />
          <AppText variant="small">Vial Available upto</AppText>
        </Card>

        <Card style={styles.group} flat>
          <Field label="Recommended Syringe Type" value={syringe} onChange={setSyringe} dropdown options={SYRINGE_OPTIONS} />
        </Card>
      </ScrollView>

      <View style={styles.footer}>
        <GradientButton label="Save Medication" onPress={() => {}} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: spacing.lg },
  scroll: { paddingBottom: spacing.xxxl, gap: spacing.lg },
  summary: { backgroundColor: colors.surfaceAlt, gap: spacing.md },
  summaryTop: { flexDirection: 'row' },
  summaryRight: { flex: 1, gap: spacing.lg, paddingLeft: spacing.xl },
  summaryMeta: { flexDirection: 'row', gap: spacing.xxxl },
  metaCol: { gap: spacing.xs },
  metaColLast: { marginRight: spacing.xxl },
  colorBlock: { gap: spacing.sm },
  colorRow: { flexDirection: 'row', gap: spacing.md },
  swatch: {
    width: 34, height: 34, borderRadius: radius.sm,
    alignItems: 'center', justifyContent: 'center',
  },
  tick: { color: '#fff', fontSize: 16 },
  group: { backgroundColor: colors.surfaceAlt, gap: spacing.lg },
  field: { gap: spacing.sm },
  inputRow: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    borderWidth: 1, borderColor: colors.borderStrong, borderRadius: radius.md,
    backgroundColor: colors.surface, paddingHorizontal: spacing.lg,
  },
  unit: { color: colors.textSecondary },
  input: { flex: 1, fontFamily: 'Poppins-Regular', color: colors.textPrimary, paddingVertical: spacing.md },
  selectValue: { flex: 1, color: colors.textPrimary, paddingVertical: spacing.md },
  chevronOpen: { transform: [{ rotate: '180deg' }] },
  options: {
    borderWidth: 1, borderColor: colors.borderStrong, borderRadius: radius.md,
    backgroundColor: colors.surface, overflow: 'hidden',
  },
  option: {
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  optionActive: { color: colors.primary, fontFamily: 'Poppins-Medium' },
  footer: { paddingVertical: spacing.lg },
});

export default MedicationFormScreen;
