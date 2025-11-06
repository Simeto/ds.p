import { Spacing } from './Spacing';

describe('Spacing', () => {
  it('snapshot of fontSizes', () => {
    expect(Spacing).toMatchSnapshot();
  });
});
