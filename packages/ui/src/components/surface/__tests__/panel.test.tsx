import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Panel } from '../panel';
import { expectToHaveClasses, renderSurface } from './test-utils';

describe('Panel', () => {
  it('renders compound sub-components', () => {
    renderSurface(
      <Panel>
        <Panel.Header>
          <Panel.Title>Settings</Panel.Title>
          <Panel.Description>Manage your preferences.</Panel.Description>
        </Panel.Header>
        <Panel.Content>
          <p>Panel body</p>
        </Panel.Content>
        <Panel.Footer>
          <button type="button">Save</button>
        </Panel.Footer>
      </Panel>,
    );

    expect(screen.getByRole('heading', { name: 'Settings' })).toBeInTheDocument();
    expect(
      screen.getByText('Manage your preferences.'),
    ).toBeInTheDocument();
    expect(screen.getByText('Panel body')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
  });

  it('uses Card styling on the root element', () => {
    const { container } = renderSurface(
      <Panel>
        <Panel.Content>Content</Panel.Content>
      </Panel>,
    );

    expectToHaveClasses(container.firstElementChild as Element, [
      'rounded-lg',
      'border',
      'border-border-subtle',
      'bg-surface-primary',
    ]);
  });

  it('merges custom className on the root', () => {
    renderSurface(
      <Panel className="custom-panel">
        <Panel.Content>Content</Panel.Content>
      </Panel>,
    );

    expect(screen.getByText('Content').closest('.custom-panel')).toBeInTheDocument();
  });

  it('renders title as h3 for heading hierarchy', () => {
    renderSurface(
      <Panel>
        <Panel.Header>
          <Panel.Title>Section Title</Panel.Title>
        </Panel.Header>
      </Panel>,
    );

    const heading = screen.getByRole('heading', { level: 3, name: 'Section Title' });
    expect(heading.tagName).toBe('H3');
  });
});
