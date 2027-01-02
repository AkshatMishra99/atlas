import type { ReactElement } from 'react';

import type { SocialLink } from '@atlas/content';

import { getSiteUrl } from '../../lib/site-url';

/** Brand marks are the official glyphs; utility icons share a 1.75 stroke on the same 24px grid. */
function SocialIcon({ id }: { readonly id: string }): ReactElement {
  const common = { 'aria-hidden': true, className: 'size-[18px]', viewBox: '0 0 24 24' } as const;

  switch (id) {
    case 'github':
      return (
        <svg {...common} fill="currentColor">
          <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg {...common} fill="currentColor">
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
        </svg>
      );
    case 'email':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75">
          <rect height="16" rx="2.5" width="20" x="2" y="4" />
          <path d="m3 6.5 9 6.5 9-6.5" />
        </svg>
      );
    default:
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M2.5 12h19M12 2.5c2.6 2.6 3.9 5.77 3.9 9.5s-1.3 6.9-3.9 9.5c-2.6-2.6-3.9-5.77-3.9-9.5s1.3-6.9 3.9-9.5Z" />
        </svg>
      );
  }
}

const accessibleNames: Record<string, string> = {
  github: 'GitHub profile',
  linkedin: 'LinkedIn profile',
  email: 'Send an email',
  website: 'Personal website',
};

/** A "Website" link that points back at this portfolio is noise; every other link stays. */
function isSelfLink(link: SocialLink): boolean {
  if (link.id !== 'website') {
    return false;
  }

  try {
    return new URL(link.href).host === getSiteUrl().host;
  } catch {
    return false;
  }
}

interface SocialIconLinksProps {
  readonly links: readonly SocialLink[];
  /** Limit to these ids, in this order (e.g. the footer shows only GitHub and LinkedIn). */
  readonly only?: readonly string[];
  readonly size?: 'md' | 'sm';
  readonly className?: string;
}

/** Icon-only links: grey at rest, primary text on hover, the signal focus ring. */
export function SocialIconLinks({ links, only, size = 'md', className = '' }: SocialIconLinksProps): ReactElement {
  const visible = (only ? only.flatMap((id) => links.filter((link) => link.id === id)) : links).filter(
    (link) => !isSelfLink(link),
  );
  const box = size === 'md' ? 'size-10' : 'size-8';

  return (
    <ul className={`flex flex-wrap items-center gap-1 ${className}`}>
      {visible.map((link) => {
        const label = accessibleNames[link.id] ?? link.label;
        const external = link.href.startsWith('http');

        return (
          <li key={link.id}>
            <a
              aria-label={label}
              className={`inline-flex ${box} items-center justify-center rounded-md text-text-secondary transition-colors duration-fast hover:bg-surface-hover hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary motion-reduce:transition-none`}
              href={link.href}
              title={label}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              <SocialIcon id={link.id} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
