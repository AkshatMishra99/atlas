import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Callout } from '../callout';
import { expectToHaveClasses, renderSurface } from './test-utils';

describe('Callout', () => {
  it('renders compound sub-components', () => {
    renderSurface(
      <Callout>
        <Callout.Title>Important</Callout.Title>
        <Callout.Description>Please review before continuing.</Callout.Description>
      </Callout>,
    );

    expect(screen.getByText('Important')).toBeInTheDocument();
    expect(
      screen.getByText('Please review before continuing.'),
    ).toBeInTheDocument();
  });

  it('renders with default info variant classes', () => {
    const { container } = renderSurface(
      <Callout>
        <Callout.Description>Info message</Callout.Description>
      </Callout>,
    );

    expectToHaveClasses(container.firstElementChild as Element, [
      'border-l-accent-primary',
    ]);
  });

  it('applies variant classes', () => {
    const { container } = renderSurface(
      <Callout variant="danger">
        <Callout.Description>Error message</Callout.Description>
      </Callout>,
    );

    expectToHaveClasses(container.firstElementChild as Element, [
      'border-l-danger',
    ]);
  });

  it('renders optional icon as decorative', () => {
    renderSurface(
      <Callout icon={<span data-testid="callout-icon">!</span>}>
        <Callout.Description>With icon</Callout.Description>
      </Callout>,
    );

    const icon = screen.getByTestId('callout-icon');
    expect(icon.parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it('uses accessible note semantics', () => {
    renderSurface(
      <Callout>
        <Callout.Description>Accessible note</Callout.Description>
      </Callout>,
    );

    expect(screen.getByRole('note')).toBeInTheDocument();
  });

  it('merges custom className', () => {
    renderSurface(
      <Callout className="custom-callout">
        <Callout.Description>Custom</Callout.Description>
      </Callout>,
    );

    expect(screen.getByRole('note')).toHaveClass('custom-callout');
  });
});
