import { createElement, type ReactElement } from 'react';

import type { HeadingLevel, HeadingProps } from './heading.types';

const HEADING_TAG = {
  1: 'h1',
  2: 'h2',
  3: 'h3',
  4: 'h4',
  5: 'h5',
  6: 'h6',
} as const satisfies Record<HeadingLevel, `h${HeadingLevel}`>;

export function Heading({
  level,
  variant,
  children,
}: HeadingProps): ReactElement {
  return createElement(
    HEADING_TAG[level],
    { 'data-variant': variant },
    children,
  );
}
