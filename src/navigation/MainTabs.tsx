import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeActiveScreen from '../screens/HomeActiveScreen';
import HomeNewScreen from '../screens/HomeNewScreen';
import PlaceholderScreen from '../screens/PlaceholderScreen';
import BottomTabBar from '../components/BottomTabBar';
import type { MainTabParamList, MainTabScreenProps } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

/** Home shows the empty state until a stack is built (active), then the live dashboard. */
const HomeTab: React.FC<MainTabScreenProps<'Home'>> = (props) =>
  props.route.params?.active ? <HomeActiveScreen {...props} /> : <HomeNewScreen {...props} />;

// Defined once at module scope so React keeps a stable component identity across renders.
const renderTabBar = (props: React.ComponentProps<typeof BottomTabBar>) => <BottomTabBar {...props} />;

const MainTabs: React.FC = () => (
  <Tab.Navigator
    tabBar={renderTabBar}
    screenOptions={{ headerShown: false }}
  >
    <Tab.Screen name="Home" component={HomeTab} />
    <Tab.Screen name="Track" component={PlaceholderScreen} initialParams={{ title: 'Track' }} />
    <Tab.Screen name="Add" component={PlaceholderScreen} initialParams={{ title: 'Add' }} />
    <Tab.Screen name="Lifestyle" component={PlaceholderScreen} initialParams={{ title: 'Lifestyle' }} />
    <Tab.Screen name="Profile" component={PlaceholderScreen} initialParams={{ title: 'Profile' }} />
  </Tab.Navigator>
);

export default MainTabs;
