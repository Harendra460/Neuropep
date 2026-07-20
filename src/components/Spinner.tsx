import React, { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import Svg, { Line } from 'react-native-svg';
import { colors } from '../theme';

export interface SpinnerProps {
  size?: number;
  /** Spoke colour. Defaults to the brand purple. */
  color?: string;
  /** Number of radiating spokes. */
  spokes?: number;
  /** Milliseconds per full rotation. */
  duration?: number;
}

/**
 * Custom segmented-spoke loader: radiating lines with a fading trail that
 * rotate continuously (the classic iOS-style spinner), painted in brand purple.
 */
const Spinner: React.FC<SpinnerProps> = ({
  size = 24, color = colors.primary, spokes = 8, duration = 900,
}) => {
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    anim.start();
    return () => anim.stop();
  }, [spin, duration]);

  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  const center = size / 2;
  const inner = size * 0.26;
  const outer = size * 0.46;
  const strokeWidth = Math.max(1.5, size * 0.09);

  const lines = Array.from({ length: spokes }).map((_, i) => {
    const angle = (i * 2 * Math.PI) / spokes - Math.PI / 2;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return (
      <Line
        key={i}
        x1={center + inner * cos}
        y1={center + inner * sin}
        x2={center + outer * cos}
        y2={center + outer * sin}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity={0.25 + 0.75 * (i / (spokes - 1))}
      />
    );
  });

  return (
    <Animated.View style={{ width: size, height: size, transform: [{ rotate }] }}>
      <Svg width={size} height={size}>
        {lines}
      </Svg>
    </Animated.View>
  );
};

export default Spinner;
