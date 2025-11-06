import { Spacing } from '@ds.p/foundation';
import React from 'react';

export type Side = 'left' | 'right' | 'top' | 'bottom';
export type SpacingKey = keyof typeof Spacing;

export interface MarginProps {
  children?: React.ReactNode;
  space?: SpacingKey;
  left?: boolean;
  right?: boolean;
  top?: boolean;
  bottom?: boolean;
}

const Margin: React.FC<MarginProps> = ({
  children,
  space = 'xxxs',
  left,
  right,
  top,
  bottom,
}) => {
  const sides: Record<Side, boolean | undefined> = { left, right, top, bottom };

  const className =
    (Object.keys(sides) as Side[])
      .filter((side) => sides[side])
      .map((side) => `dsp-margin-${side}-${space}`)
      .join(' ') || `dsp-margin-${space}`;

  return <div className={className}>{children}</div>;
};

export default Margin;
