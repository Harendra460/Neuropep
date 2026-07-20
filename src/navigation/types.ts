import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';

// ---- Root stack ----
export type RootStackParamList = {
  Login: undefined;
  Builder: undefined;
  Main: { screen?: keyof MainTabParamList; params?: { active?: boolean } } | undefined;
  AddMedication: undefined;
  MedicationForm: undefined;
};

// ---- Smart Protocol Builder stack ----
export type BuilderStackParamList = {
  Goal: undefined;
  Experience: undefined;
  Baseline: undefined;
  Frequency: undefined;
  Priorities: undefined;
  Building: undefined;
};

// ---- Bottom tabs ----
export type MainTabParamList = {
  Home: { active?: boolean } | undefined;
  Track: { title?: string } | undefined;
  Add: { title?: string } | undefined;
  Lifestyle: { title?: string } | undefined;
  Profile: { title?: string } | undefined;
};

// ---- Per-screen prop helpers ----
export type RootScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type BuilderScreenProps<T extends keyof BuilderStackParamList> =
  NativeStackScreenProps<BuilderStackParamList, T>;

// Tab screens can also reach the root stack (e.g. open AddMedication).
export type MainTabScreenProps<T extends keyof MainTabParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, T>,
    NativeStackScreenProps<RootStackParamList>
  >;
