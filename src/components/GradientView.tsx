import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { gradient } from '../theme';

export interface GradientViewProps {
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
  /** Override the default brand stops. */
  colors?: string[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
}

/**
 * A solid fill painted with the brand gradient. Drop-in replacement anywhere a
 * `backgroundColor: colors.primary` view was used.
 */
const GradientView: React.FC<GradientViewProps> = ({
  style, children, colors = gradient.colors, start = gradient.start, end = gradient.end,
}) => (
  <LinearGradient colors={colors} start={start} end={end} style={style}>
    {children}
  </LinearGradient>
);

export default GradientView;
