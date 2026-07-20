// Design tokens measured/estimated from the Figma reference screens.
// See README "Assumptions" for how these values were derived.

export const colors = {
  primary: '#8B3DFF',
  primaryDark: '#6D28D9',
  primaryLight: '#A855F7',
  // Brand gradient stops (first -> second). Prefer the `gradient` helper below
  // when driving a LinearGradient / mask.
  gradientStart: '#8B5CF6',
  gradientEnd: '#BD2BF2',

  violetTint: '#F5EEFF',
  violetTintStrong: '#EADCFF',
  violetBorder: '#C9A9FF',

  bg: '#FFFFFF',
  surface: '#FFFFFF',
  surfaceAlt: '#F6F6F8',
  card: '#FFFFFF',
  border: '#ECECF0',
  borderStrong: '#E1E1E6',

  textPrimary: '#141218',
  textSecondary: '#6B6B73',
  textMuted: '#9A9AA2',
  textOnPrimary: '#FFFFFF',

  danger: '#F0436B',
  success: '#22C55E',
  warning: '#947005',

  chatUserBubble: '#F1F1F3',
  chatAiBubble: '#FBEEF2',
  avatarDark: '#141218',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
} as const;

export const typography = {
  display: 'Poppins-SemiBold',
  displayBold: 'Poppins-Bold',
  body: 'Poppins-Regular',
  medium: 'Poppins-Medium',
  logo: 'PlayfairDisplay-BoldItalic',

  sizes: {
    h1: 24,
    h2: 20,
    h3: 17,
    h4: 15,
    body: 15,
    small: 13,
    tiny: 11,
  },
} as const;

export const shadow = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  soft: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
} as const;

/**
 * The brand gradient — single source of truth for the violet shade across the
 * app. Horizontal (left -> right) by default.
 */
export const gradient = {
  colors: ['#8B5CF6', '#BD2BF2'] as [string, string],
  start: { x: 0, y: 0 },
  end: { x: 1, y: 0 },
};

export type ColorToken = keyof typeof colors;

export default { colors, spacing, radius, typography, shadow, gradient };
