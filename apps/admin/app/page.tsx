import type { ReactElement } from 'react';

export default function AdminPage(): ReactElement {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section
        aria-labelledby="admin-heading"
        className="w-full max-w-lg rounded-2xl border border-border-subtle bg-background-secondary p-10 text-center shadow-sm"
      >
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-text-secondary">
          Atlas Admin
        </p>
        <h1
          id="admin-heading"
          className="mt-4 text-3xl font-semibold tracking-tight text-text-primary"
        >
          Portfolio Platform
        </h1>
        <p className="mt-3 text-base text-text-secondary">Coming Soon</p>
      </section>
    </main>
  );
}
