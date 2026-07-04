import type { LayoutSpacing } from '../shared';
import { heightClasses, widthClasses } from '../shared';
import type { SpacerAxis } from './spacer.types';

export function spacerClassName(
  axis: SpacerAxis,
  size: LayoutSpacing,
): string {
  const sizeClass =
    axis === 'horizontal' ? widthClasses[size] : heightClasses[size];

  return `shrink-0 ${sizeClass}`;
}
