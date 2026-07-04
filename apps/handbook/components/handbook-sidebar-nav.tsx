'use client';

import Link from 'next/link';
import type { ReactElement } from 'react';

import { cn } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import {
  getHandbookSections,
  isHandbookNavEntryActive,
  isHandbookNavExactMatch,
  type HandbookNavEntry,
} from '../lib/handbook-content';

const navLinkBase =
  'block rounded-sm px-3 py-2 text-sm transition-colors duration-fast ease-standard motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary';

interface HandbookSidebarNavProps {
  readonly pathname: string;
  readonly onNavigate?: (() => void) | undefined;
}

interface HandbookSidebarNavItemProps {
  readonly entry: HandbookNavEntry;
  readonly pathname: string;
  readonly depth?: number;
  readonly onNavigate?: (() => void) | undefined;
}

function HandbookSidebarNavItem({
  entry,
  pathname,
  depth = 0,
  onNavigate,
}: HandbookSidebarNavItemProps): ReactElement {
  const isActive = isHandbookNavEntryActive(pathname, entry);
  const hasChildren = Boolean(entry.children?.length);

  return (
    <li>
      <Link
        aria-current={
          isHandbookNavExactMatch(pathname, entry.href) ? 'page' : undefined
        }
        className={cn(
          navLinkBase,
          isActive
            ? 'bg-surface-hover font-medium text-accent-primary'
            : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary',
        )}
        href={entry.href}
        {...(onNavigate ? { onClick: onNavigate } : {})}
      >
        {entry.title}
      </Link>

      {hasChildren ? (
        <Stack
          as="ul"
          className={cn(
            'mt-1',
            depth > 0 ? 'pl-4' : 'border-l border-border-subtle pl-4',
          )}
          gap={1}
        >
          {entry.children?.map((child) => (
            <HandbookSidebarNavItem
              key={child.id}
              depth={depth + 1}
              entry={child}
              pathname={pathname}
              {...(onNavigate ? { onNavigate } : {})}
            />
          ))}
        </Stack>
      ) : null}
    </li>
  );
}

export function HandbookSidebarNav({
  pathname,
  onNavigate,
}: HandbookSidebarNavProps): ReactElement {
  const sections = getHandbookSections();

  return (
    <Stack as="ul" gap={1}>
      {sections.map((entry) => (
        <HandbookSidebarNavItem
          key={entry.id}
          entry={entry}
          pathname={pathname}
          {...(onNavigate ? { onNavigate } : {})}
        />
      ))}
    </Stack>
  );
}
