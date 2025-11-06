import { FontSize } from './FontSize';

describe('FontSize', () => {
  it('snapshot of fontSizes', () => {
    expect(FontSize).toMatchSnapshot();
  });
});
