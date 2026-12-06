'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactElement } from 'react';

import { cn } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { adminNavItems } from '../../lib/navigation';

const navLinkBase =
  'flex h-9 items-center rounded-md px-3 text-sm transition-colors duration-fast ease-standard motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary';

interface AdminSidebarProps {
  readonly onNavigate?: (() => void) | undefined;
}

export function AdminSidebar({ onNavigate }: AdminSidebarProps): ReactElement {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin navigation">
      <Stack as="ul" gap={1}>
        {adminNavItems.map((item) => {
          const isActive =
            item.href === '/dashboard'
              ? pathname === '/dashboard'
              : pathname.startsWith(item.href);

          return (
            <li key={item.id}>
              <Link
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  navLinkBase,
                  isActive
                    ? 'bg-accent-subtle font-medium text-accent-primary'
                    : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary',
                )}
                href={item.href}
                {...(onNavigate ? { onClick: onNavigate } : {})}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </Stack>
    </nav>
  );
}
