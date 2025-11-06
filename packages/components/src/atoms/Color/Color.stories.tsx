import { Spacing } from '@ds.p/foundation';
import React from 'react';

import Color from './Color';

import '@ds.p/scss/dist/atoms/Utilities.css';

export default {
  title: 'Atoms/Color',
  argTypes: {
    hexCode: { control: 'color' },
    width: {
      type: 'select',
      options: Object.values(Spacing),
    },
    height: {
      type: 'select',
      options: Object.values(Spacing),
    },
  },
};

export const Common = () => <Color hexCode={('HexCode', 'pink')} />;

export const CustomDimensions = (args) => <Color {...args} />;
CustomDimensions.args = {
  hexCode: 'pink',
  width: 'lg',
  height: 'lg',
};
