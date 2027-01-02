import type { ReactElement } from 'react';

import type { SocialLink } from '@atlas/content';
import { Container } from '@atlas/ui/layout';

import { SocialIconLinks } from '../social-icons';

interface FooterSectionProps {
  readonly name: string;
  readonly links: readonly SocialLink[];
}

/** One quiet line after the terminus: who, when, what it runs on, and the two profiles. */
export function FooterSection({ name, links }: FooterSectionProps): ReactElement {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle">
      <Container padding={8} width="hero">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-6 text-xs text-text-muted">
          <p className="m-0">
            © {year} {name}
            <span aria-hidden="true"> · </span>
            <span className="sr-only">. </span>
            Built with Atlas
          </p>
          <SocialIconLinks className="-mr-1.5" links={links} only={['github', 'linkedin']} size="sm" />
        </div>
      </Container>
    </footer>
  );
}
