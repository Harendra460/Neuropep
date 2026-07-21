import React from 'react';
import {
  DropletIcon, MuscleIcon, HeartIcon, MoonIcon, BoltIcon, PlantIcon,
  SmileIcon, CalendarIcon, PlusIcon, ArrowUpRight, PillIcon, CalculatorIcon,
  IconProps,
} from './icons';
import type { IconName } from '../data/mock';

const MAP: Record<IconName, React.FC<IconProps>> = {
  droplet: DropletIcon,
  muscle: MuscleIcon,
  heart: HeartIcon,
  moon: MoonIcon,
  bolt: BoltIcon,
  plant: PlantIcon,
  smile: SmileIcon,
  calendar: CalendarIcon,
  plus: PlusIcon,
  arrowUpRight: ArrowUpRight,
  pill: PillIcon,
  calculator: CalculatorIcon,
};

export interface DynamicIconProps extends IconProps {
  name: IconName;
}

const DynamicIcon: React.FC<DynamicIconProps> = ({ name, size, color, gradient }) => {
  const Cmp = MAP[name] ?? DropletIcon;
  return <Cmp size={size} color={color} gradient={gradient} />;
};

// Memoized: props are all primitives, so mapped lists (e.g. quick links) skip
// re-rendering unaffected icons when the parent screen's state changes.
export default React.memo(DynamicIcon);
