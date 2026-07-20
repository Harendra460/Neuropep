import React, { useState } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import type { SvgProps } from 'react-native-svg';
import AppText from './AppText';
import { colors, radius, spacing } from '../theme';
import { user } from '../data/mock';
import BulbArt from '../assets/bulb.svg';
import SirenArt from '../assets/siren.svg';

type TopIcon = 'bulb' | 'siren';

interface IconButtonProps {
  Art: React.FC<SvgProps>;
  label: string;
  selected: boolean;
  onPress: () => void;
}

const IconButton: React.FC<IconButtonProps> = ({ Art, label, selected, onPress }) => (
  <Pressable
    style={({ pressed }) => [styles.iconBtn, selected && styles.iconBtnActive, pressed && styles.iconBtnPressed]}
    hitSlop={8}
    accessibilityRole="button"
    accessibilityState={{ selected }}
    accessibilityLabel={label}
    onPress={onPress}
  >
    <Art width={20} height={20} color={selected ? colors.primary : colors.textSecondary} />
  </Pressable>
);

/** Shared Home top bar: brand mark, insight/alert selector, greeting and date. */
const HomeHeader: React.FC = () => {
  const [selected, setSelected] = useState<TopIcon>('bulb');

  return (
    <>
      <View style={styles.topRow}>
        <AppText variant="logo" style={styles.logo}>Neuropep</AppText>
        <View style={styles.topIcons}>
          <IconButton Art={BulbArt} label="Insights" selected={selected === 'bulb'} onPress={() => setSelected('bulb')} />
          <IconButton Art={SirenArt} label="Alerts" selected={selected === 'siren'} onPress={() => setSelected('siren')} />
        </View>
      </View>

      <AppText variant="h1" style={styles.greeting}>{user.greeting} ! {user.name}</AppText>
      <AppText variant="small" style={styles.date}>{user.date}</AppText>
    </>
  );
};

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  topIcons: { flexDirection: 'row', gap: spacing.sm },
  iconBtn: {
    width: 38, height: 38, borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  iconBtnActive: { borderColor: colors.primary },
  iconBtnPressed: { opacity: 0.6 },
  logo: { fontFamily: 'Racing Sans One', fontStyle: 'italic', fontSize: 15, fontWeight: 700 },
  greeting: { fontFamily: 'Poppins', fontSize: 20, fontWeight: 700 },
  date: { marginBottom: spacing.md, color: colors.textMuted },
});

export default HomeHeader;
