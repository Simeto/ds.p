import { Spacing } from '@ds.p/foundation';
import React from 'react';

export type SpacingKey = keyof typeof Spacing;

export interface ColorProps {
  hexCode: string;
  width?: SpacingKey;
  height?: SpacingKey;
}

const Color: React.FC<ColorProps> = ({
  hexCode,
  width = Spacing.sm,
  height = Spacing.sm,
}) => {
  const className = `dsp-width-${width} dsp-height-${height}`;

  return <div className={className} style={{ backgroundColor: hexCode }}></div>;
};

export default Color;
