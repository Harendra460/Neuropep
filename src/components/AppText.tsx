import React from 'react';
import { Text, TextStyle, StyleProp, TextProps } from 'react-native';
import { colors, typography } from '../theme';
import GradientText from './GradientText';

export type TextVariant =
  | 'h1' | 'h2' | 'h3' | 'h4'
  | 'body' | 'bodyMuted'
  | 'small' | 'tiny' | 'logo';

const variantStyle: Record<TextVariant, TextStyle> = {
  h1: { fontFamily: typography.displayBold, fontSize: typography.sizes.h1, color: colors.textPrimary },
  h2: { fontFamily: typography.display, fontSize: typography.sizes.h2, color: colors.textPrimary },
  h3: { fontFamily: typography.display, fontSize: typography.sizes.h3, color: colors.textPrimary },
  h4: { fontFamily: typography.display, fontSize: typography.sizes.h4, color: colors.textPrimary },
  body: { fontFamily: typography.body, fontSize: typography.sizes.body, color: colors.textPrimary },
  bodyMuted: { fontFamily: typography.body, fontSize: typography.sizes.body, color: colors.textSecondary },
  small: { fontFamily: typography.body, fontSize: typography.sizes.small, color: colors.textSecondary },
  tiny: { fontFamily: typography.body, fontSize: typography.sizes.tiny, color: colors.textMuted },
  logo: { fontFamily: typography.logo, fontSize: 22, color: colors.primary },
};

export interface AppTextProps extends TextProps {
  variant?: TextVariant;
  style?: StyleProp<TextStyle>;
  children?: React.ReactNode;
  /**
   * Paint the text with the brand gradient. The `logo` variant is gradient by
   * default. Cannot be used for text nested inline inside another <AppText>.
   */
  gradient?: boolean;
}

const AppText: React.FC<AppTextProps> = ({ variant = 'body', style, children, gradient, ...rest }) => {
  const useGradient = gradient ?? variant === 'logo';

  if (useGradient) {
    return (
      <GradientText style={[variantStyle[variant], style]} {...rest}>
        {children}
      </GradientText>
    );
  }

  return (
    <Text style={[variantStyle[variant], style]} {...rest}>
      {children}
    </Text>
  );
};

// Memoized: rendered heavily across every screen, almost always with a plain
// string child and a stable style ref, so it skips re-render when siblings change.
export default React.memo(AppText);
