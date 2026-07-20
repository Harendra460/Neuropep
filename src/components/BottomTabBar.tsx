import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import AppText from './AppText';
import { PlusIcon, IconProps } from './icons';
import { colors, radius, spacing, shadow } from '../theme';
import HomeArt from '../assets/home.svg';
import TrackArt from '../assets/track.svg';
import LifestyleArt from '../assets/lifestyle.svg';
import ProfileArt from '../assets/profile.svg';

/** Wrap an SVG asset in the IconProps shape so it tints like the other tabs and keeps its aspect ratio. */
const svgIcon = (
  Art: React.FC<{ width: number; height: number; color?: string }>,
  w: number,
  h: number,
): React.FC<IconProps> => ({ size = 24, color }) => (
  <Art width={size} height={(size * h) / w} color={color} />
);

const HomeIcon = svgIcon(HomeArt, 22, 20);
const TrackIcon = svgIcon(TrackArt, 22, 22);
const LifestyleIcon = svgIcon(LifestyleArt, 18, 23);
const ProfileIcon = svgIcon(ProfileArt, 18, 22);

interface TabDef {
  key: string;
  label: string | null;
  Icon: React.FC<IconProps>;
  center?: boolean;
}

const TABS: TabDef[] = [
  { key: 'Home', label: 'Home', Icon: HomeIcon },
  { key: 'Track', label: 'Track', Icon: TrackIcon },
  { key: 'Add', label: null, Icon: PlusIcon, center: true },
  { key: 'Lifestyle', label: 'Lifestyle', Icon: LifestyleIcon },
  { key: 'Profile', label: 'Profile', Icon: ProfileIcon },
];

const BottomTabBar: React.FC<BottomTabBarProps> = ({ state, navigation }) => (
  <View style={styles.bar}>
    {TABS.map((tab) => {
      const routeIndex = state.routes.findIndex((r) => r.name === tab.key);
      const focused = state.index === routeIndex;
      const color = focused ? colors.primary : colors.textSecondary;

      if (tab.center) {
        return (
          <Pressable
            key={tab.key}
            style={styles.centerWrap}
            onPress={() => navigation.navigate(tab.key)}
            accessibilityLabel="Add"
          >
            <View style={styles.centerBtn}>
              <PlusIcon size={26} color={colors.textPrimary} />
            </View>
          </Pressable>
        );
      }

      const { Icon } = tab;
      return (
        <Pressable key={tab.key} style={styles.tab} onPress={() => navigation.navigate(tab.key)}>
          {focused ? <View style={styles.indicator} /> : null}
          <Icon size={24} color={color} />
          <AppText variant="tiny" style={{ color }}>{tab.label}</AppText>
        </Pressable>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: spacing.xl,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  tab: { flex: 1, alignItems: 'center', gap: 2 },
  indicator: {
    position: 'absolute',
    top: -spacing.xl,
    left: '22%',
    right: '22%',
    height: 5,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
  },
  centerWrap: { flex: 1, alignItems: 'center' },
  centerBtn: {
    width: 54,
    height: 54,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.card,
  },
});

export default BottomTabBar;
