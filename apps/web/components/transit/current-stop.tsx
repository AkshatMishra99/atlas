import type { CSSProperties, ReactElement } from 'react';

interface StopRow {
  readonly label: string;
  readonly value: string;
  readonly detail?: string;
}

interface CurrentStopProps {
  readonly rows: readonly StopRow[];
}

/**
 * The visitor's "you are here": the current role and where it is, drawn as
 * three stops on a short line, in the same sign language as the rest of the page.
 */
export function CurrentStop({ rows }: CurrentStopProps): ReactElement {
  return (
    <dl className="current-stop">
      {rows.map((row, index) => (
        <div
          className="current-stop-row"
          data-first={index === 0 ? '' : undefined}
          key={row.label}
          style={{ '--i': index } as CSSProperties}
        >
          <span aria-hidden="true" className="current-stop-dot" />
          <dt className="current-stop-label">{row.label}</dt>
          <dd className="current-stop-value">
            {row.value}
            {row.detail ? (
              <span className="current-stop-detail"> · {row.detail}</span>
            ) : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}
