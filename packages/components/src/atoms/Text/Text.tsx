import React from 'react';
import { FontSize } from '@ds.p/foundation';

export type FontSizeKey = keyof typeof FontSize;

export interface TextProps {
  children?: React.ReactNode;
  size?: keyof typeof FontSize;
}

const Text: React.FC<TextProps> = ({ size = FontSize.md, children }) => {
  const className = `dsp-text dsp-text-${size}`;

  return <p className={className}>{children}</p>;
};

export default Text;
