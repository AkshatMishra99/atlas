import type { ReactElement } from 'react';

export function AdminBrand(): ReactElement {
  return (
    <div className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="flex size-7 items-center justify-center rounded-md bg-accent-solid font-heading text-sm font-bold text-accent-contrast shadow-sm"
      >
        A
      </span>
      <span className="font-heading text-sm font-semibold text-text-primary">Atlas Admin</span>
    </div>
  );
}
