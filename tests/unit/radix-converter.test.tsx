import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import RadixConverter from '@/components/converters/number-base/RadixConverter';

describe('RadixConverter working', () => {
  it('shows the division table for decimal to binary', async () => {
    const user = userEvent.setup();

    render(<RadixConverter mode="decimal-to-binary" />);

    expect(screen.queryByText('Step-by-step working')).toBeNull();

    await user.type(screen.getByLabelText('Decimal number'), '156');

    expect(screen.getByText('Step-by-step working')).toBeDefined();
    expect(screen.getByText('156 ÷ 2')).toBeDefined();
    expect(screen.getAllByText('10011100').length).toBeGreaterThan(0);
  });

  it('shows place values for binary to decimal', async () => {
    const user = userEvent.setup();

    render(<RadixConverter mode="binary-to-decimal" />);

    await user.type(screen.getByLabelText('Binary number'), '11010110');

    expect(screen.getByText('Step-by-step working')).toBeDefined();
    expect(screen.getByText('128 + 64 + 16 + 4 + 2 = 214')).toBeDefined();
  });

  it('hides the working when the input is invalid', async () => {
    const user = userEvent.setup();

    render(<RadixConverter mode="decimal-to-octal" />);

    await user.type(screen.getByLabelText('Decimal number'), '12x');

    expect(screen.queryByText('Step-by-step working')).toBeNull();
  });
});
