'use client';

import { useState } from 'react';

type ThemeName = 'dark' | 'light';

function applyTheme(theme: ThemeName): void {
  document.documentElement.dataset.theme = theme;
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeName>('dark');

  function selectTheme(nextTheme: ThemeName): void {
    setTheme(nextTheme);
    applyTheme(nextTheme);
  }

  return (
    <div
      className="flex gap-2"
      role="group"
      aria-label="Color theme"
    >
      <button
        type="button"
        aria-pressed={theme === 'dark'}
        className="rounded-sm border border-border-default bg-surface-primary px-3 py-1 text-sm text-text-primary"
        onClick={() => {
          selectTheme('dark');
        }}
      >
        Dark
      </button>
      <button
        type="button"
        aria-pressed={theme === 'light'}
        className="rounded-sm border border-border-default bg-surface-primary px-3 py-1 text-sm text-text-primary"
        onClick={() => {
          selectTheme('light');
        }}
      >
        Light
      </button>
    </div>
  );
}
