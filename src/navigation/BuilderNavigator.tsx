import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import GoalScreen from '../screens/builder/GoalScreen';
import ExperienceScreen from '../screens/builder/ExperienceScreen';
import BaselineScreen from '../screens/builder/BaselineScreen';
import FrequencyScreen from '../screens/builder/FrequencyScreen';
import PrioritiesScreen from '../screens/builder/PrioritiesScreen';
import BuildingScreen from '../screens/builder/BuildingScreen';
import type { BuilderStackParamList } from './types';

const Stack = createNativeStackNavigator<BuilderStackParamList>();

/** Smart Protocol Builder — linear multi-step flow (screens 3–8). */
const BuilderNavigator: React.FC = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Goal" component={GoalScreen} />
    <Stack.Screen name="Experience" component={ExperienceScreen} />
    <Stack.Screen name="Baseline" component={BaselineScreen} />
    <Stack.Screen name="Frequency" component={FrequencyScreen} />
    <Stack.Screen name="Priorities" component={PrioritiesScreen} />
    <Stack.Screen name="Building" component={BuildingScreen} />
  </Stack.Navigator>
);

export default BuilderNavigator;
