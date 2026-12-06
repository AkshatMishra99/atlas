import type { ReactElement } from 'react';
import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { IconButton } from '../icon-button';
import { expectToHaveClasses, renderInteractive } from './test-utils';

function SettingsIcon(): ReactElement {
  return <span data-testid="settings-icon">S</span>;
}

describe('IconButton', () => {
  it('renders with aria-label', () => {
    renderInteractive(
      <IconButton aria-label="Settings">
        <SettingsIcon />
      </IconButton>,
    );

    expect(
      screen.getByRole('button', { name: 'Settings' }),
    ).toBeInTheDocument();
    expect(screen.getByTestId('settings-icon')).toBeInTheDocument();
  });

  it('applies variant and square size classes', () => {
    renderInteractive(
      <IconButton aria-label="Settings" size="md" variant="outline">
        <SettingsIcon />
      </IconButton>,
    );

    const button = screen.getByRole('button', { name: 'Settings' });
    expectToHaveClasses(button, [
      'size-9',
      'border',
      'border-border-default',
      'text-text-primary',
    ]);
  });

  it('sets disabled and loading states', () => {
    renderInteractive(
      <IconButton aria-label="Saving" disabled>
        <SettingsIcon />
      </IconButton>,
    );

    const button = screen.getByRole('button', { name: 'Saving' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-disabled', 'true');
  });

  it('sets loading state', () => {
    renderInteractive(
      <IconButton aria-label="Saving" loading>
        <SettingsIcon />
      </IconButton>,
    );

    const button = screen.getByRole('button', { name: 'Saving' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
  });

  it('handles click events', () => {
    const handleClick = vi.fn();
    renderInteractive(
      <IconButton aria-label="Open settings" onClick={handleClick}>
        <SettingsIcon />
      </IconButton>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Open settings' }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not fire click when disabled', () => {
    const handleClick = vi.fn();
    renderInteractive(
      <IconButton aria-label="Disabled" disabled onClick={handleClick}>
        <SettingsIcon />
      </IconButton>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Disabled' }));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('renders with asChild', () => {
    renderInteractive(
      <IconButton aria-label="Documentation" asChild variant="ghost">
        <a href="/docs">
          <SettingsIcon />
        </a>
      </IconButton>,
    );

    const link = screen.getByRole('link', { name: 'Documentation' });
    expect(link).toHaveAttribute('href', '/docs');
    expect(link).toHaveClass('bg-transparent', 'text-text-secondary');
  });
});
