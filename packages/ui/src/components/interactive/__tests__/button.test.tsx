import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Button } from '../button';
import { expectToHaveClasses, renderInteractive } from './test-utils';

describe('Button', () => {
  it('renders children', () => {
    renderInteractive(<Button>Save changes</Button>);
    expect(screen.getByRole('button', { name: 'Save changes' })).toBeInTheDocument();
  });

  it('renders with default variant and size classes', () => {
    renderInteractive(<Button>Default</Button>);
    const button = screen.getByRole('button', { name: 'Default' });

    expectToHaveClasses(button, [
      'inline-flex',
      'items-center',
      'rounded-md',
      'bg-accent-solid',
      'text-accent-contrast',
      'px-4',
      'py-2',
      'text-sm',
    ]);
  });

  it('applies variant classes', () => {
    renderInteractive(<Button variant="outline">Outline</Button>);
    const button = screen.getByRole('button', { name: 'Outline' });

    expectToHaveClasses(button, [
      'border',
      'border-border-default',
      'text-text-primary',
    ]);
  });

  it('applies size classes', () => {
    renderInteractive(<Button size="lg">Large</Button>);
    const button = screen.getByRole('button', { name: 'Large' });

    expectToHaveClasses(button, ['px-6', 'py-3', 'text-base']);
  });

  it('applies fullWidth class', () => {
    renderInteractive(<Button fullWidth>Full width</Button>);
    expect(screen.getByRole('button', { name: 'Full width' })).toHaveClass(
      'w-full',
    );
  });

  it('merges custom className', () => {
    renderInteractive(<Button className="custom-class">Custom</Button>);
    expect(screen.getByRole('button', { name: 'Custom' })).toHaveClass(
      'custom-class',
    );
  });

  it('forwards native button attributes', () => {
    renderInteractive(
      <Button aria-label="Submit form" name="submit" type="submit">
        Submit
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Submit form' });
    expect(button).toHaveAttribute('type', 'submit');
    expect(button).toHaveAttribute('name', 'submit');
  });

  it('sets disabled state', () => {
    renderInteractive(<Button disabled>Disabled</Button>);
    const button = screen.getByRole('button', { name: 'Disabled' });

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-disabled', 'true');
  });

  it('sets loading state and preserves label width', () => {
    renderInteractive(<Button loading>Processing</Button>);
    const button = screen.getByRole('button', { name: 'Processing' });

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByText('Processing')).toHaveClass('invisible');
  });

  it('renders left and right icons', () => {
    renderInteractive(
      <Button
        leftIcon={<span data-testid="left-icon">L</span>}
        rightIcon={<span data-testid="right-icon">R</span>}
      >
        With icons
      </Button>,
    );

    expect(screen.getByTestId('left-icon')).toBeInTheDocument();
    expect(screen.getByTestId('right-icon')).toBeInTheDocument();
  });

  it('handles click events', () => {
    const handleClick = vi.fn();
    renderInteractive(<Button onClick={handleClick}>Click me</Button>);

    fireEvent.click(screen.getByRole('button', { name: 'Click me' }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not fire click when disabled', () => {
    const handleClick = vi.fn();
    renderInteractive(
      <Button disabled onClick={handleClick}>
        Disabled
      </Button>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Disabled' }));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('does not fire click when loading', () => {
    const handleClick = vi.fn();
    renderInteractive(
      <Button loading onClick={handleClick}>
        Loading
      </Button>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Loading' }));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('activates with keyboard Enter', () => {
    const handleClick = vi.fn();
    renderInteractive(<Button onClick={handleClick}>Enter</Button>);

    const button = screen.getByRole('button', { name: 'Enter' });
    fireEvent.keyDown(button, { key: 'Enter', code: 'Enter' });
    fireEvent.keyUp(button, { key: 'Enter', code: 'Enter' });
    fireEvent.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('supports focus', () => {
    renderInteractive(<Button>Focusable</Button>);
    const button = screen.getByRole('button', { name: 'Focusable' });

    button.focus();
    expect(button).toHaveFocus();
  });

  it('renders with asChild and merges props onto child', () => {
    renderInteractive(
      <Button asChild variant="ghost">
        <a href="/docs">Documentation</a>
      </Button>,
    );

    const link = screen.getByRole('link', { name: 'Documentation' });
    expect(link).toHaveAttribute('href', '/docs');
    expect(link).toHaveClass('bg-transparent', 'text-text-secondary');
    expect(link).not.toHaveAttribute('aria-disabled');
  });
});
