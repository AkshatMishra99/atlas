import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Link } from '../link';
import { expectToHaveClasses, renderInteractive } from './test-utils';

vi.mock('next/link', () => ({
  default: ({
    children,
    href,
    className,
    ...props
  }: {
    readonly children: React.ReactNode;
    readonly href: string;
    readonly className?: string;
  }) => (
    <a className={className} data-next-link="true" href={href} {...props}>
      {children}
    </a>
  ),
}));

describe('Link', () => {
  it('renders internal links with Next.js Link', () => {
    renderInteractive(<Link href="/projects">Projects</Link>);

    const link = screen.getByRole('link', { name: 'Projects' });
    expect(link).toHaveAttribute('href', '/projects');
    expect(link).toHaveAttribute('data-next-link', 'true');
  });

  it('applies variant classes', () => {
    renderInteractive(
      <Link href="/projects" variant="primary">
        Projects
      </Link>,
    );

    expectToHaveClasses(screen.getByRole('link', { name: 'Projects' }), [
      'text-accent-primary',
      'hover:underline',
    ]);
  });

  it('renders external links with security attributes', () => {
    renderInteractive(
      <Link external href="https://github.com">
        GitHub
      </Link>,
    );

    const link = screen.getByRole('link', { name: 'GitHub' });
    expect(link).toHaveAttribute('href', 'https://github.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link).not.toHaveAttribute('data-next-link');
  });

  it('hides external icon when showExternalIcon is false', () => {
    renderInteractive(
      <Link external href="https://github.com" showExternalIcon={false}>
        GitHub
      </Link>,
    );

    const link = screen.getByRole('link', { name: 'GitHub' });
    expect(link.querySelector('svg')).not.toBeInTheDocument();
  });
});
