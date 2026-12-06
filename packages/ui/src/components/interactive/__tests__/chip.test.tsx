import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Chip } from '../chip';
import { expectToHaveClasses, renderInteractive } from './test-utils';

describe('Chip', () => {
  it('renders children', () => {
    renderInteractive(<Chip>React</Chip>);
    expect(screen.getByRole('button', { name: 'React' })).toBeInTheDocument();
  });

  it('applies selected state', () => {
    renderInteractive(<Chip selected>TypeScript</Chip>);
    const chip = screen.getByRole('button', { name: 'TypeScript' });

    expect(chip).toHaveAttribute('aria-pressed', 'true');
    expectToHaveClasses(chip, ['bg-accent-solid', 'text-accent-contrast']);
  });

  it('applies outlined variant', () => {
    renderInteractive(
      <Chip selected variant="outlined">
        TypeScript
      </Chip>,
    );

    expectToHaveClasses(screen.getByRole('button', { name: 'TypeScript' }), [
      'border',
      'border-accent-primary',
      'text-accent-primary',
    ]);
  });

  it('sets disabled state', () => {
    renderInteractive(<Chip disabled>React</Chip>);
    expect(screen.getByRole('button', { name: 'React' })).toBeDisabled();
  });

  it('handles click events', () => {
    const handleClick = vi.fn();
    renderInteractive(<Chip onClick={handleClick}>React</Chip>);

    fireEvent.click(screen.getByRole('button', { name: 'React' }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('renders left and right icons', () => {
    renderInteractive(
      <Chip
        leftIcon={<span data-testid="left-icon">L</span>}
        rightIcon={<span data-testid="right-icon">R</span>}
      >
        Filter
      </Chip>,
    );

    expect(screen.getByTestId('left-icon')).toBeInTheDocument();
    expect(screen.getByTestId('right-icon')).toBeInTheDocument();
  });
});
