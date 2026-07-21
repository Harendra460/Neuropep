import React from 'react';
import { View, StyleSheet } from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';
import { gradient } from '../theme';

export interface GradientIconProps {
  size: number;
  /** An SVG icon rendered in an opaque colour (e.g. color="#000"); its shape masks the gradient. */
  children: React.ReactNode;
  colors?: string[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
}

/**
 * Paints any icon with the brand gradient by using the icon's shape as a mask.
 * The child must render in an opaque colour so it forms a solid mask.
 */
const GradientIcon: React.FC<GradientIconProps> = ({
  size, children, colors = gradient.colors, start = gradient.start, end = gradient.end,
}) => (
  <MaskedView
    style={{ width: size, height: size }}
    maskElement={
      <View style={[styles.center, { width: size, height: size }]}>
        {children}
      </View>
    }
  >
    <LinearGradient colors={colors} start={start} end={end} style={{ width: size, height: size }} />
  </MaskedView>
);

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
});

export default GradientIcon;
