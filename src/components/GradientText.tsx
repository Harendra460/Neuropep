import React from 'react';
import { Text, StyleProp, TextStyle, TextProps } from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';
import { gradient } from '../theme';

export interface GradientTextProps extends TextProps {
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
  /** Override the default brand stops. */
  colors?: string[];
}

/**
 * Text painted with the brand gradient. The text itself masks a LinearGradient,
 * so it supports the full RN Text layout (wrapping, ellipsis, multi-line). A
 * transparent copy of the text inside the gradient gives the mask its size.
 *
 * Note: this is a View under the hood, so it cannot be nested inline inside
 * another <Text> — use it as a standalone text element.
 */
const GradientText: React.FC<GradientTextProps> = ({
  children, style, colors = gradient.colors, ...rest
}) => (
  <MaskedView
    maskElement={
      <Text style={style} {...rest}>
        {children}
      </Text>
    }
  >
    <LinearGradient colors={colors} start={gradient.start} end={gradient.end}>
      <Text style={[style, { opacity: 0 }]} {...rest}>
        {children}
      </Text>
    </LinearGradient>
  </MaskedView>
);

export default GradientText;
