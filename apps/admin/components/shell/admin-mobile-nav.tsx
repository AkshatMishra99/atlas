'use client';

import { useRef, type MouseEvent, type ReactElement } from 'react';

import { AdminBrand } from './admin-brand';
import { AdminSidebar } from './admin-sidebar';

const iconButtonClassName =
  'inline-flex size-9 items-center justify-center rounded-md text-text-secondary transition-colors duration-fast hover:bg-surface-hover hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary motion-reduce:transition-none';

/**
 * The sidebar as a slide-in drawer below the `lg` breakpoint. A native modal
 * <dialog> gives focus trapping, Escape to close and an inert page for free.
 */
export function AdminMobileNav(): ReactElement {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = (): void => dialogRef.current?.showModal();
  const close = (): void => dialogRef.current?.close();

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>): void {
    // Clicks on the ::backdrop land on the <dialog> element itself.
    if (event.target === event.currentTarget) {
      close();
    }
  }

  return (
    <div className="lg:hidden">
      <button
        aria-label="Open navigation"
        className={iconButtonClassName}
        type="button"
        onClick={open}
      >
        <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 20 20" width="20">
          <path d="M3 5.5h14M3 10h14M3 14.5h14" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
        </svg>
      </button>

      <dialog
        aria-label="Admin navigation"
        className="admin-drawer m-0 h-dvh max-h-none w-72 max-w-[85vw] border-r border-border-subtle bg-background-secondary p-0 text-text-primary shadow-lg backdrop:bg-background-primary/60 backdrop:backdrop-blur-sm"
        ref={dialogRef}
        onClick={handleBackdropClick}
      >
        <div className="flex h-full flex-col gap-6 px-3 py-4">
          <div className="flex items-center justify-between pl-3">
            <AdminBrand />
            <button
              aria-label="Close navigation"
              autoFocus
              className={iconButtonClassName}
              type="button"
              onClick={close}
            >
              <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 20 20" width="18">
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
              </svg>
            </button>
          </div>
          <AdminSidebar onNavigate={close} />
        </div>
      </dialog>
    </div>
  );
}
