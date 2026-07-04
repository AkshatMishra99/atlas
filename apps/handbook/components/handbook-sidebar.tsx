'use client';

import { usePathname } from 'next/navigation';
import { useState, type ReactElement } from 'react';

import { cn } from '@atlas/ui';

import { HandbookSidebarNav } from './handbook-sidebar-nav';

export function HandbookSidebar(): ReactElement {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  function closeNavigation(): void {
    setIsOpen(false);
  }

  return (
    <aside className="border-b border-border-subtle bg-surface-primary lg:sticky lg:top-0 lg:h-dvh lg:w-60 lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r">
      <div className="p-4 lg:p-6">
        <button
          type="button"
          aria-controls="handbook-sidebar-nav"
          aria-expanded={isOpen}
          className="flex w-full items-center justify-between rounded-sm border border-border-default bg-surface-primary px-4 py-3 text-sm font-medium text-text-primary lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary"
          onClick={() => {
            setIsOpen((open) => !open);
          }}
        >
          <span>Navigation</span>
          <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
        </button>

        <nav
          id="handbook-sidebar-nav"
          aria-label="Handbook navigation"
          className={cn(
            'mt-4 lg:mt-0',
            isOpen ? 'block' : 'hidden lg:block',
          )}
        >
          <HandbookSidebarNav
            pathname={pathname}
            onNavigate={closeNavigation}
          />
        </nav>
      </div>
    </aside>
  );
}
