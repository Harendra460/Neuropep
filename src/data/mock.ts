// Static mock data driving the screens. No backend integration.

export interface Goal {
  id: string;
  title: string;
  subtitle: string;
  icon: IconName;
}

// Consumed only within this module to type the exported data below.
interface ExperienceLevel {
  id: string;
  title: string;
  subtitle: string;
}

interface TrackingPriority {
  id: string;
  label: string;
  icon: IconName;
}

interface Stat {
  value: string;
  label: string;
}

export interface ChecklistItem {
  id: number;
  name: string;
  dose: string;
  time: string;
  done: boolean;
}

export interface QuickLink {
  id: string;
  label: string;
  icon: IconName;
  screen?: 'AddMedication';
}

export interface ChatMessage {
  id: string;
  role: 'ai' | 'user';
  text: string;
}

// Keep in sync with the DynamicIcon map.
export type IconName =
  | 'droplet' | 'muscle' | 'heart' | 'moon' | 'bolt' | 'plant'
  | 'smile' | 'calendar' | 'plus' | 'arrowUpRight' | 'pill' | 'calculator';

export const user = {
  name: 'Alex',
  greeting: 'Good Morning',
  date: 'Thursday , May 16',
};

export const morningBrief = {
  short: 'Create your peptide protocol to activate this brief',
  active: 'Recovery is up 8% after last night’s sleep. Your BPC-157 cycle enters week 3.',
};

export const goals: Goal[] = [
  { id: 'fat_loss', title: 'Fat Loss', subtitle: 'Lean down, preserve muscle', icon: 'droplet' },
  { id: 'muscle', title: 'Muscle Growth', subtitle: 'Hypertrophy and strength', icon: 'muscle' },
  { id: 'recovery', title: 'Recovery & Healing', subtitle: 'Tissue repair', icon: 'heart' },
  { id: 'sleep', title: 'Sleep Optimization', subtitle: 'Deep sleep', icon: 'moon' },
  { id: 'energy', title: 'Energy & Focus', subtitle: 'Daytime cognition & drive', icon: 'bolt' },
  { id: 'longevity', title: 'Longevity & Wellness', subtitle: 'Health span optimization', icon: 'plant' },
];

export const experienceLevels: ExperienceLevel[] = [
  { id: 'beginner', title: 'Beginner', subtitle: 'First Cycle. Need guidance on basics' },
  { id: 'intermediate', title: 'Intermediate', subtitle: 'A Few Cycles. Comfortable with dosing' },
  { id: 'advanced', title: 'Advanced', subtitle: 'Stacking, long term protocols' },
];

export const frequencies: string[] = ['Daily', 'Weekly', '8-12 Weeks'];
export const reminderTimes: string[] = ['7:00 PM', '8:00 PM', '9:00 PM'];
export const activityLevels: string[] = ['Beginner', 'Intermediate', 'Athlete'];
export const biologicalSex: string[] = ['Male', 'Female', 'Others'];

export const trackingPriorities: TrackingPriority[] = [
  { id: 'weight', label: 'Weight', icon: 'droplet' },
  { id: 'sleep', label: 'Sleep', icon: 'moon' },
  { id: 'side_effects', label: 'Side Effects', icon: 'bolt' },
  { id: 'mood', label: 'Mood', icon: 'smile' },
  { id: 'recovery', label: 'Recovery', icon: 'heart' },
  { id: 'hydration', label: 'Hydration', icon: 'droplet' },
];

export const buildingSteps: string[] = [
  'Analyzing your goals...',
  'Mapping baseline biomarkers..',
  'Optimizing dose schedule..',
  'Building personalized tracking system..',
];

export const stackStats: Stat[] = [
  { value: '76%', label: 'Adherence' },
  { value: '14', label: 'of 30 days' },
  { value: 'Peak', label: 'Phase' },
];

export const priorityMetrics: Stat[] = [
  { value: '72lbs', label: 'Weight' },
  { value: '8h', label: 'of Sleep' },
  { value: '78%', label: 'Recovery' },
];

export const todaysChecklist: ChecklistItem[] = [
  { id: 1, name: 'BPC - 124', dose: '25mcg', time: 'Morning', done: false },
  { id: 2, name: 'BPC - 124', dose: '25mcg', time: 'Morning', done: false },
];

export const quickLinks: QuickLink[] = [
  { id: 'add_med', label: 'Add Medication', icon: 'pill', screen: 'AddMedication' },
  { id: 'add_schedule', label: 'Add Schedule', icon: 'calendar' },
  { id: 'log_dose', label: 'Log Dose', icon: 'plus' },
  { id: 'log_weight', label: 'Log Weight', icon: 'arrowUpRight' },
  { id: 'daily_check', label: 'Daily Check In', icon: 'smile' },
  { id: 'calculator', label: 'Calculator', icon: 'calculator' },
];

export const chatSeed: ChatMessage[] = [
  {
    id: 'a1',
    role: 'ai',
    text: 'Hey! Just tell me what you’re adding — name, dose, cycle and how much BAC water. I’ll handle the rest',
  },
  {
    id: 'u1',
    role: 'user',
    text: 'Add 5mcg of BPC and 5 ml of BAC water with the cycle of 7 days on and 7 days off from today upto june 2026.',
  },
];

export const autoCalculated: Record<string, string> = {
  Concentration: '2.5mg/ml',
  'Unites per dose': '10 Units',
  'Total doses in vial': '20 doses',
  'Recommended Syringe Type': 'U 100',
};

export const suggestions: string[] = ['Add 5mcg , 5 ml of BPC', 'Add 5mcg , 5 ml'];
