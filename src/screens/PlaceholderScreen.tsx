import React from 'react';
import { View, StyleSheet } from 'react-native';
import { AppText } from '../components';
import { colors, spacing } from '../theme';
import type { MainTabScreenProps } from '../navigation/types';

type PlaceholderRoute = 'Track' | 'Add' | 'Lifestyle' | 'Profile';

// Shared by the Track / Add / Lifestyle / Profile tabs, which all pass an
// optional { title } param. Generic over the route names so it
// satisfies each Tab.Screen component type.
function PlaceholderScreen<T extends PlaceholderRoute>({ route }: MainTabScreenProps<T>) {
  const params = route.params as { title?: string } | undefined;
  const title = params?.title ?? route.name;
  return (
    <View style={styles.container}>
      <AppText variant="logo">Neuropep</AppText>
      <AppText variant="h2">{title}</AppText>
      <AppText variant="bodyMuted" style={styles.sub}>
        This section isn’t part of the provided design and is stubbed out.
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: colors.bg,
    alignItems: 'center', justifyContent: 'center',
    gap: spacing.md, padding: spacing.xl,
  },
  sub: { textAlign: 'center' },
});

export default PlaceholderScreen;
