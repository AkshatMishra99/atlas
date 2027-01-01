import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { MetricCard } from '@atlas/ui';

import { PageError } from '../../../components/feedback/errors';
import { getDashboardSummary, isActionSuccess } from '../../../lib/actions';
import { formatRelativeTime } from '../../../lib/format-relative-time';

export const metadata: Metadata = {
  title: 'Dashboard — Atlas Admin',
  description: 'Atlas administration platform overview.',
};

const panelClassName = 'rounded-lg border border-border-subtle bg-surface-primary p-6 shadow-sm';
const rowLinkClassName =
  'flex items-center justify-between gap-4 rounded-md px-3 py-2.5 text-sm transition-colors duration-fast hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary motion-reduce:transition-none';

export default async function DashboardPage(): Promise<ReactElement> {
  const result = await getDashboardSummary({});

  if (!isActionSuccess(result)) {
    return <PageError message={result.error.message} title="Unable to load the dashboard" />;
  }

  const summary = result.data;
  const portfolioUrl = process.env.PORTFOLIO_URL;

  return (
    <section aria-labelledby="dashboard-heading" className="flex flex-col gap-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-text-secondary">
            Overview
          </p>
          <h1
            className="mt-2 text-3xl font-semibold tracking-tight text-text-primary"
            id="dashboard-heading"
          >
            Dashboard
          </h1>
          <p className="mt-2 max-w-2xl text-base text-text-secondary">
            {summary.lastUpdated
              ? `Last change ${formatRelativeTime(summary.lastUpdated)}. Saves go live on the portfolio straight away.`
              : 'No content yet. Start with your profile.'}
          </p>
        </div>
        {portfolioUrl ? (
          <a
            className="inline-flex h-9 w-fit items-center rounded-md border border-border-default px-3 text-sm font-medium text-text-primary transition-colors duration-fast hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary motion-reduce:transition-none"
            href={portfolioUrl}
            rel="noreferrer"
            target="_blank"
          >
            View live site ↗
          </a>
        ) : null}
      </header>

      <div aria-label="Content totals" className="grid grid-cols-1 gap-4 md:grid-cols-3" role="group">
        <MetricCard description={summary.projects.detail} label="Projects" value={String(summary.projects.total)} />
        <MetricCard description={summary.experience.detail} label="Experience" value={String(summary.experience.total)} />
        <MetricCard description={summary.skills.detail} label="Skills" value={String(summary.skills.total)} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section aria-labelledby="attention-heading" className={panelClassName}>
          <h2 className="text-base font-semibold text-text-primary" id="attention-heading">
            Needs attention
          </h2>
          {summary.attention.length === 0 ? (
            <p className="mt-3 text-sm text-text-secondary">Nothing to fix. Everything on the site is complete.</p>
          ) : (
            <ul className="-mx-3 mt-3 flex flex-col">
              {summary.attention.map((item) => (
                <li key={item.id}>
                  <Link className={rowLinkClassName} href={item.href}>
                    <span className="flex items-start gap-2.5 text-text-primary">
                      <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-warning" />
                      {item.message}
                    </span>
                    <span aria-hidden="true" className="text-text-muted">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="recent-heading" className={panelClassName}>
          <h2 className="text-base font-semibold text-text-primary" id="recent-heading">
            Recent changes
          </h2>
          {summary.recent.length === 0 ? (
            <p className="mt-3 text-sm text-text-secondary">No edits yet.</p>
          ) : (
            <ul className="-mx-3 mt-3 flex flex-col">
              {summary.recent.map((item) => (
                <li key={item.id}>
                  <Link className={rowLinkClassName} href={item.href}>
                    <span className="flex min-w-0 items-baseline gap-2.5">
                      <span className="w-20 shrink-0 text-xs font-medium uppercase tracking-wider text-text-muted">
                        {item.kind}
                      </span>
                      <span className="truncate text-text-primary">{item.label}</span>
                    </span>
                    <time className="shrink-0 text-xs text-text-secondary" dateTime={item.updatedAt}>
                      {formatRelativeTime(item.updatedAt)}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </section>
  );
}
