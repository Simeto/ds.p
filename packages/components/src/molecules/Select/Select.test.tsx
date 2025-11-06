import '@testing-library/jest-dom';
import { fireEvent, render } from '@testing-library/react';
import React from 'react';

import Select from './Select';

const options = [
  {
    label: 'Strict Black',
    value: 'strict-black',
  },
  {
    label: 'Heavenly Green',
    value: 'heavenly-green',
  },
  {
    label: 'Sweet Pink',
    value: 'pink',
  },
];

describe('Select', () => {
  it('renders all options passed to it', () => {
    const { getAllByRole, getByTestId } = render(<Select options={options} />);

    fireEvent.click(getByTestId('DspSelectButton'));

    expect(getAllByRole('menuitemradio')).toHaveLength(options.length);
  });

  it('renders options using custom renderOption method if passed as prop', () => {
    const { getAllByTestId, getByTestId } = render(
      <Select
        options={options}
        renderOption={({ option, getOptionRecommendedProps }) => {
          return (
            <li
              data-testid="CustomRenderOption"
              {...getOptionRecommendedProps()}
            >
              {option.label}
            </li>
          );
        }}
      />,
    );

    fireEvent.click(getByTestId('DspSelectButton'));

    expect(getAllByTestId('CustomRenderOption')).toHaveLength(options.length);
  });

  it('calls the onOptionSelected prop with the selected option and its index if passed', () => {
    const onOptionSelected = jest.fn();
    const { getAllByRole, getByTestId } = render(
      <Select options={options} onOptionSelected={onOptionSelected} />,
    );

    fireEvent.click(getByTestId('DspSelectButton'));

    fireEvent.click(getAllByRole('menuitemradio')[0]);

    expect(onOptionSelected).toHaveBeenCalledWith(options[0], 0);
  });

  it('the button label changes to the selected option label', () => {
    const { getAllByRole, getByTestId } = render(<Select options={options} />);

    fireEvent.click(getByTestId('DspSelectButton'));

    fireEvent.click(getAllByRole('menuitemradio')[0]);

    expect(getByTestId('DspSelectButton')).toHaveTextContent(options[0].label);
  });

  it('snapshot of the selected option state', () => {
    const { getAllByRole, getByTestId, asFragment } = render(
      <Select options={options} />,
    );

    fireEvent.click(getByTestId('DspSelectButton'));

    fireEvent.click(getAllByRole('menuitemradio')[0]);

    expect(asFragment()).toMatchSnapshot();
  });

  it('snapshot of the base state', () => {
    const { asFragment } = render(<Select options={options} />);

    expect(asFragment()).toMatchSnapshot();
  });

  it('snapshot of the options menu open state', () => {
    const { getByTestId, asFragment } = render(<Select options={options} />);

    fireEvent.click(getByTestId('DspSelectButton'));

    expect(asFragment()).toMatchSnapshot();
  });

  it('can customize select label', () => {
    const { getByText } = render(
      <Select options={options} label="THIS IS A CUSTOM LABEL" />,
    );

    expect(getByText(/THIS IS A CUSTOM LABEL/)).toBeInTheDocument();
  });
});
