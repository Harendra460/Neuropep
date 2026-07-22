import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import RootNavigator from './src/navigation/RootNavigator';
import { colors } from './src/theme';

const App: React.FC = () => (
  <SafeAreaProvider>
    <StatusBar barStyle="dark-content" backgroundColor={colors.bg} />
    <SafeAreaView style={styles.root}>
      <RootNavigator />
    </SafeAreaView>
  </SafeAreaProvider>
);

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
});

export default App;
