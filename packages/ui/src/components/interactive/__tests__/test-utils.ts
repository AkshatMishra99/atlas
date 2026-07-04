import type { ReactElement } from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import { expect } from 'vitest';

export function renderInteractive(
  ui: ReactElement,
  options?: RenderOptions,
): ReturnType<typeof render> {
  return render(ui, options);
}

export function expectToHaveClasses(
  element: Element,
  classes: readonly string[],
): void {
  for (const className of classes) {
    expect(element).toHaveClass(className);
  }
}
