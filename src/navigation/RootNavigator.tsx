import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import MainTabs from './MainTabs';
import BuilderNavigator from './BuilderNavigator';
import AddMedicationScreen from '../screens/AddMedicationScreen';
import MedicationFormScreen from '../screens/MedicationFormScreen';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Root flow:
 *   Login → Main tabs (Home empty state) → Builder (3–8) → Main tabs (Home active)
 *   Main → AddMedication (11/12) → MedicationForm (13)
 */
const RootNavigator: React.FC = () => (
  <NavigationContainer>
    <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Builder" component={BuilderNavigator} />
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen name="AddMedication" component={AddMedicationScreen} />
      <Stack.Screen name="MedicationForm" component={MedicationFormScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default RootNavigator;
