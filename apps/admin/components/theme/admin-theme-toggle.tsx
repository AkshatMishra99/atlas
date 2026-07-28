'use client';

import { useEffect, useState, type ReactElement } from 'react';

import { cn, IconButton } from '@atlas/ui';
import { Inline } from '@atlas/ui/layout';

import {
  useThemePreference,
  type ThemePreference,
} from './theme-provider';

const themeOptions: readonly {
  readonly value: ThemePreference;
  readonly label: string;
}[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
];

function SunIcon(): ReactElement {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function MoonIcon(): ReactElement {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function MonitorIcon(): ReactElement {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
        width="20"
        x="2"
        y="3"
      />
      <path
        d="M8 21h8M12 17v4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function ThemeOptionIcon({
  preference,
}: {
  readonly preference: ThemePreference;
}): ReactElement {
  if (preference === 'light') {
    return <SunIcon />;
  }

  if (preference === 'dark') {
    return <MoonIcon />;
  }

  return <MonitorIcon />;
}

export function AdminThemeToggle(): ReactElement {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <IconButton
        aria-label="Theme preference"
        disabled
        size="sm"
        variant="ghost"
      >
        <MoonIcon />
      </IconButton>
    );
  }

  return <AdminThemeToggleControls />;
}

function AdminThemeToggleControls(): ReactElement {
  const { preference, setPreference } = useThemePreference();

  return (
    <Inline aria-label="Theme preference" gap={1} role="group">
      {themeOptions.map((option) => {
        const isActive = preference === option.value;

        return (
          <button
            key={option.value}
            aria-label={`${option.label} theme`}
            aria-pressed={isActive}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 text-xs font-medium transition-colors duration-fast ease-standard motion-reduce:transition-none',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary',
              isActive
                ? 'border-border-default bg-surface-hover text-text-primary'
                : 'border-transparent text-text-secondary hover:bg-surface-hover hover:text-text-primary',
            )}
            type="button"
            onClick={() => {
              setPreference(option.value);
            }}
          >
            <ThemeOptionIcon preference={option.value} />
            <span>{option.label}</span>
          </button>
        );
      })}
    </Inline>
  );
}
