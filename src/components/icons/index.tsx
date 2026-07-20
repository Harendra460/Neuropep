import React, { useId } from 'react';
import Svg, { Path, Circle, Rect, Line, Polyline, Defs, LinearGradient, Stop } from 'react-native-svg';
import { colors, gradient as brandGradient } from '../../theme';

export interface IconProps {
  size?: number;
  color?: string;
  /** Paint the icon with the brand gradient. */
  gradient?: boolean;
}

interface StrokeProps {
  stroke: string;
  strokeWidth: number;
  fill: 'none';
  strokeLinecap: 'round';
  strokeLinejoin: 'round';
}
const stroke = (paint: string, w = 1.8): StrokeProps => ({
  stroke: paint,
  strokeWidth: w,
  fill: 'none',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
});

/**
 * Shared 24x24 icon shell. When `useGradient` is set it renders a brand-gradient
 * <Defs> and hands the child a `url(#id)` paint reference; otherwise it passes
 * the solid `color` through. Children receive the resolved paint string.
 */
const IconBase: React.FC<{
  size?: number;
  color: string;
  useGradient?: boolean;
  children: (paint: string) => React.ReactNode;
}> = ({ size = 24, color, useGradient, children }) => {
  const id = useId();
  const paint = useGradient ? `url(#${id})` : color;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {useGradient && (
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor={brandGradient.colors[0]} />
            <Stop offset="1" stopColor={brandGradient.colors[1]} />
          </LinearGradient>
        </Defs>
      )}
      {children(paint)}
    </Svg>
  );
};

export const HomeIcon: React.FC<IconProps> = ({ size, color = colors.textSecondary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => (<>
      <Path d="M3 10.5L12 3l9 7.5" {...stroke(p)} />
      <Path d="M5 9.5V20h14V9.5" {...stroke(p)} />
    </>)}
  </IconBase>
);

export const TrackIcon: React.FC<IconProps> = ({ size, color = colors.textSecondary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => (<>
      <Rect x="3" y="4" width="18" height="16" rx="3" {...stroke(p)} />
      <Polyline points="7,14 10,10 13,13 17,8" {...stroke(p)} />
    </>)}
  </IconBase>
);

export const LifestyleIcon: React.FC<IconProps> = ({ size, color = colors.textSecondary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => <Path d="M12 20s-7-4.35-7-9a4 4 0 017-2.65A4 4 0 0119 11c0 4.65-7 9-7 9z" {...stroke(p)} />}
  </IconBase>
);

export const ProfileIcon: React.FC<IconProps> = ({ size, color = colors.textSecondary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => (<>
      <Circle cx="12" cy="8" r="3.5" {...stroke(p)} />
      <Path d="M5 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5" {...stroke(p)} />
    </>)}
  </IconBase>
);

export const PlusIcon: React.FC<IconProps> = ({ size, color = colors.textPrimary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => (<>
      <Line x1="12" y1="5" x2="12" y2="19" {...stroke(p, 2)} />
      <Line x1="5" y1="12" x2="19" y2="12" {...stroke(p, 2)} />
    </>)}
  </IconBase>
);

export const BackIcon: React.FC<IconProps> = ({ size, color = colors.textPrimary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => <Polyline points="15,5 8,12 15,19" {...stroke(p, 2)} />}
  </IconBase>
);

export const BellIcon: React.FC<IconProps> = ({ size, color = colors.textPrimary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => (<>
      <Path d="M6 9a6 6 0 1112 0c0 5 2 6 2 6H4s2-1 2-6z" {...stroke(p)} />
      <Path d="M10 20a2 2 0 004 0" {...stroke(p)} />
    </>)}
  </IconBase>
);

export const BulbIcon: React.FC<IconProps> = ({ size, color = colors.primary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => (<>
      <Path d="M9 18h6M10 21h4" {...stroke(p)} />
      <Path d="M12 3a6 6 0 00-4 10.5c.7.8 1 1.5 1 2.5h6c0-1 .3-1.7 1-2.5A6 6 0 0012 3z" {...stroke(p)} />
    </>)}
  </IconBase>
);

export const SparkleIcon: React.FC<IconProps> = ({ size, color = colors.primary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => <Path d="M12 3l1.8 5.4L19 10.2l-5.2 1.8L12 17l-1.8-5L5 10.2l5.2-1.8L12 3z" fill={p} />}
  </IconBase>
);

export const ArrowUpRight: React.FC<IconProps> = ({ size, color = colors.textPrimary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => (<>
      <Line x1="7" y1="17" x2="17" y2="7" {...stroke(p)} />
      <Polyline points="8,7 17,7 17,16" {...stroke(p)} />
    </>)}
  </IconBase>
);

export const LockIcon: React.FC<IconProps> = ({ size, color = colors.textMuted, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => (<>
      <Rect x="5" y="10" width="14" height="10" rx="2" {...stroke(p)} />
      <Path d="M8 10V8a4 4 0 018 0v2" {...stroke(p)} />
    </>)}
  </IconBase>
);

export const DropletIcon: React.FC<IconProps> = ({ size, color = colors.textPrimary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => <Path d="M12 3s6 6.5 6 10.5a6 6 0 01-12 0C6 9.5 12 3 12 3z" {...stroke(p)} />}
  </IconBase>
);

export const MuscleIcon: React.FC<IconProps> = ({ size, color = colors.textPrimary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => <Path d="M6 8l4 4M8 6l4 4M14 12l4 4M12 14l4 4" {...stroke(p)} />}
  </IconBase>
);

export const HeartIcon: React.FC<IconProps> = ({ size, color = colors.textPrimary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => <Path d="M12 20s-7-4.35-7-9a4 4 0 017-2.65A4 4 0 0119 11c0 4.65-7 9-7 9z" {...stroke(p)} />}
  </IconBase>
);

export const MoonIcon: React.FC<IconProps> = ({ size, color = colors.textPrimary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => <Path d="M20 14A8 8 0 019 3a7 7 0 1011 11z" {...stroke(p)} />}
  </IconBase>
);

export const BoltIcon: React.FC<IconProps> = ({ size, color = colors.textPrimary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => <Polyline points="13,3 5,13 11,13 10,21 19,10 13,10 13,3" {...stroke(p)} />}
  </IconBase>
);

export const PlantIcon: React.FC<IconProps> = ({ size, color = colors.textPrimary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => (<>
      <Path d="M12 20v-7" {...stroke(p)} />
      <Path d="M12 13c-3 0-5-2-5-5 3 0 5 2 5 5z" {...stroke(p)} />
      <Path d="M12 11c0-3 2-5 5-5 0 3-2 5-5 5z" {...stroke(p)} />
    </>)}
  </IconBase>
);

export const CheckCircle: React.FC<IconProps> = ({ size, color = colors.primary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => (<>
      <Circle cx="12" cy="12" r="9" {...stroke(p)} />
      <Polyline points="8,12 11,15 16,9" {...stroke(p)} />
    </>)}
  </IconBase>
);

export const XIcon: React.FC<IconProps> = ({ size, color = colors.primary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => (<>
      <Line x1="6" y1="6" x2="18" y2="18" {...stroke(p, 2)} />
      <Line x1="18" y1="6" x2="6" y2="18" {...stroke(p, 2)} />
    </>)}
  </IconBase>
);

export const CalendarIcon: React.FC<IconProps> = ({ size, color = colors.textPrimary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => (<>
      <Rect x="4" y="5" width="16" height="16" rx="2" {...stroke(p)} />
      <Line x1="4" y1="9" x2="20" y2="9" {...stroke(p)} />
      <Line x1="9" y1="3" x2="9" y2="6" {...stroke(p)} />
      <Line x1="15" y1="3" x2="15" y2="6" {...stroke(p)} />
    </>)}
  </IconBase>
);

export const PillIcon: React.FC<IconProps> = ({ size, color = colors.textPrimary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => (<>
      <Rect x="4" y="9" width="16" height="6" rx="3" transform="rotate(45 12 12)" {...stroke(p)} />
      <Line x1="9" y1="9" x2="15" y2="15" {...stroke(p)} />
    </>)}
  </IconBase>
);

export const CalculatorIcon: React.FC<IconProps> = ({ size, color = colors.textPrimary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => (<>
      <Rect x="6" y="3" width="12" height="18" rx="2" {...stroke(p)} />
      <Line x1="9" y1="7" x2="15" y2="7" {...stroke(p)} />
      <Circle cx="9" cy="12" r="0.6" fill={p} />
      <Circle cx="12" cy="12" r="0.6" fill={p} />
      <Circle cx="15" cy="12" r="0.6" fill={p} />
      <Circle cx="9" cy="16" r="0.6" fill={p} />
      <Circle cx="12" cy="16" r="0.6" fill={p} />
    </>)}
  </IconBase>
);

export const SmileIcon: React.FC<IconProps> = ({ size, color = colors.textPrimary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => (<>
      <Circle cx="12" cy="12" r="9" {...stroke(p)} />
      <Path d="M8 14s1.5 2 4 2 4-2 4-2" {...stroke(p)} />
      <Circle cx="9" cy="10" r="0.7" fill={p} />
      <Circle cx="15" cy="10" r="0.7" fill={p} />
    </>)}
  </IconBase>
);

export const RefreshIcon: React.FC<IconProps> = ({ size, color = colors.textPrimary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => (<>
      <Path d="M4 12a8 8 0 0114-5" {...stroke(p)} />
      <Polyline points="18,3 18,7 14,7" {...stroke(p)} />
      <Path d="M20 12a8 8 0 01-14 5" {...stroke(p)} />
      <Polyline points="6,21 6,17 10,17" {...stroke(p)} />
    </>)}
  </IconBase>
);

export const ChevronDown: React.FC<IconProps> = ({ size, color = colors.textSecondary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => <Polyline points="6,9 12,15 18,9" {...stroke(p)} />}
  </IconBase>
);

export const ChevronUp: React.FC<IconProps> = ({ size, color = colors.textSecondary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => <Polyline points="6,15 12,9 18,15" {...stroke(p)} />}
  </IconBase>
);

export const SendIcon: React.FC<IconProps> = ({ size, color = colors.textOnPrimary, gradient }) => (
  <IconBase size={size} color={color} useGradient={gradient}>
    {(p) => (<>
      <Line x1="12" y1="19" x2="12" y2="5" {...stroke(p, 2)} />
      <Polyline points="6,11 12,5 18,11" {...stroke(p, 2)} />
    </>)}
  </IconBase>
);

export const GoogleIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <Svg width={size} height={size} viewBox="0 0 48 48">
    <Path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.3 6.1 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z" />
    <Path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.3 6.1 29.4 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <Path fill="#4CAF50" d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.2 34.9 26.7 36 24 36c-5.3 0-9.7-3.1-11.3-7.5l-6.5 5C9.6 39.6 16.2 44 24 44z" />
    <Path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4 5.5l6.3 5.3C41.4 34.9 44 30 44 24c0-1.3-.1-2.3-.4-3.5z" />
  </Svg>
);
