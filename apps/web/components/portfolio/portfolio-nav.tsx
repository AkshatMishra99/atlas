'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

import type { NavItem } from '@atlas/content';
import { IconButton, Link } from '@atlas/ui';
import { Cluster, Container, Inline } from '@atlas/ui/layout';

import { ThemeToggle } from './theme-toggle';

interface PortfolioNavProps {
  readonly name: string;
  readonly items: readonly NavItem[];
  /** Profile photo from admin; the cyan roundel stands in without one. */
  readonly avatarUrl?: string | undefined;
}

function MenuIcon(): React.ReactElement {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 6h16M4 12h16M4 18h16"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function CloseIcon(): React.ReactElement {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

interface NavLinkProps {
  readonly href: string;
  readonly label: string;
  readonly isActive: boolean;
  readonly onNavigate?: () => void;
}

function NavLink({
  href,
  label,
  isActive,
  onNavigate,
}: NavLinkProps): React.ReactElement {
  return (
    <Link
      aria-current={isActive ? 'true' : undefined}
      className={
        isActive
          ? 'font-medium text-accent-primary'
          : 'text-text-secondary hover:text-text-primary'
      }
      href={href}
      onClick={onNavigate}
      variant="muted"
    >
      {label}
    </Link>
  );
}

export function PortfolioNav({
  name,
  items,
  avatarUrl,
}: PortfolioNavProps): React.ReactElement {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  const sectionIds = useMemo(
    () => ['hero', ...items.map((item) => item.id)],
    [items],
  );

  const closeMobile = useCallback((): void => {
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const topEntry = visible[0];

        if (topEntry?.target.id) {
          setActiveSection(topEntry.target.id);
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0, 0.25, 0.5],
      },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => {
      observer.disconnect();
    };
  }, [sectionIds]);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    function handleEscape(event: KeyboardEvent): void {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    }

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-background-primary/70 backdrop-blur-md">
      <Container padding={6} width="hero">
        <nav aria-label="Primary">
          <Cluster align="center" justify="between">
            <Link
              className="inline-flex items-center gap-2.5 font-heading text-base font-semibold no-underline hover:no-underline"
              href="#hero"
              variant="inherit"
            >
              {avatarUrl ? (
                // Plain <img>: the photo comes from the CMS media store, not the Next image pipeline.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  alt=""
                  className="size-7 shrink-0 rounded-full border border-border-strong object-cover"
                  decoding="async"
                  height={28}
                  src={avatarUrl}
                  width={28}
                />
              ) : (
                <span aria-hidden="true" className="roundel [--line:var(--line-cyan)]" data-lit="" />
              )}
              {name}
            </Link>

            <Inline
              align="center"
              className="hidden md:inline-flex"
              gap={6}
            >
              {items.map((item) => (
                <NavLink
                  key={item.id}
                  href={item.href}
                  isActive={activeSection === item.id}
                  label={item.label}
                />
              ))}
              <ThemeToggle />
            </Inline>

            <Inline align="center" className="md:hidden" gap={2}>
              <ThemeToggle />
              <IconButton
                aria-controls="mobile-nav-menu"
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                onClick={() => {
                  setMobileOpen((open) => !open);
                }}
                size="sm"
                variant="ghost"
              >
                {mobileOpen ? <CloseIcon /> : <MenuIcon />}
              </IconButton>
            </Inline>
          </Cluster>

          {mobileOpen ? (
            <div
              className="border-t border-border-subtle py-4 md:hidden"
              id="mobile-nav-menu"
            >
              <Inline align="stretch" className="flex-col" gap={4}>
                {items.map((item) => (
                  <NavLink
                    key={item.id}
                    href={item.href}
                    isActive={activeSection === item.id}
                    label={item.label}
                    onNavigate={closeMobile}
                  />
                ))}
              </Inline>
            </div>
          ) : null}
        </nav>
      </Container>
    </header>
  );
}
