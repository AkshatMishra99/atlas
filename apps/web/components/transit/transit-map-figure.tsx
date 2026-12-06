'use client';

import { useCallback, useState, type CSSProperties, type ReactElement } from 'react';

import { NetworkMapSvg } from './network-map-svg';
import { summariseLine, type LineId, type TransitNetwork } from './network-model';
import { NetworkScene } from './network-scene';

interface TransitMapFigureProps {
  readonly network: TransitNetwork;
}

function joinNames(names: readonly string[]): string {
  if (names.length <= 1) {
    return names[0] ?? '';
  }

  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

function plural(count: number, word: string): string {
  return `${count} ${word}${count === 1 ? '' : 's'}`;
}

/**
 * The hero map plus the key that explains it: what a line is, what a stop is,
 * and, for the lit line, which skills it stands for and where it stops.
 */
export function TransitMapFigure({ network }: TransitMapFigureProps): ReactElement {
  const [preview, setPreview] = useState<LineId | null>(null);
  const [selected, setSelected] = useState<LineId | null>(null);
  const [sceneLine, setSceneLine] = useState<LineId | null>(null);
  const onActiveLine = useCallback((id: LineId | null) => setSceneLine(id), []);

  const fallbackLine = preview ?? selected ?? network.lines[0]?.id ?? null;
  const activeLine = preview ?? sceneLine ?? fallbackLine;
  const summary = activeLine ? summariseLine(network, activeLine) : null;

  return (
    <figure className="relative m-0 flex flex-col gap-5 lg:col-span-7 lg:-mr-10">
      <div className="relative -mx-4 aspect-[10/6] lg:mx-0 lg:aspect-auto lg:h-[min(460px,52svh)]">
        <NetworkScene
          network={network}
          onActiveLine={onActiveLine}
          previewLine={preview}
          selectedLine={selected}
        >
          <NetworkMapSvg activeLine={fallbackLine} className="h-full w-full" network={network} />
        </NetworkScene>
      </div>

      <figcaption className="flex flex-col gap-3 lg:pl-6">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text-secondary">
          <span>Each line is a skill area. It stops at every role and project where I used it.</span>
          <span className="flex items-center gap-3 text-text-muted">
            <span className="flex items-center gap-1.5">
              <svg aria-hidden="true" className="size-3.5" viewBox="0 0 14 14">
                <circle cx="7" cy="7" fill="var(--transit-station)" r="5.5" stroke="var(--color-text-primary)" strokeWidth="2" />
                <circle cx="7" cy="7" fill="var(--color-text-primary)" r="2.2" />
              </svg>
              Role
            </span>
            <span className="flex items-center gap-1.5">
              <svg aria-hidden="true" className="size-3" viewBox="0 0 12 12">
                <circle cx="6" cy="6" fill="var(--transit-station)" r="4.5" stroke="var(--line-rest)" strokeWidth="2" />
              </svg>
              Project
            </span>
          </span>
        </p>

        <div aria-label="Light up a line" className="flex flex-wrap gap-2" role="group">
          {network.lines.map((line) => {
            const on = line.id === activeLine;

            return (
              <button
                aria-pressed={selected === line.id}
                className="map-key"
                data-on={on ? '' : undefined}
                key={line.id}
                onBlur={() => setPreview(null)}
                onClick={() => setSelected((current) => (current === line.id ? null : line.id))}
                onFocus={() => setPreview(line.id)}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') setPreview(line.id);
                }}
                onPointerLeave={() => setPreview(null)}
                style={{ '--line': `var(${line.cssVar})` } as CSSProperties}
                type="button"
              >
                <span aria-hidden="true" className="map-key-swatch" />
                {line.name}
              </button>
            );
          })}
        </div>

        <p className="min-h-[2.75rem] max-w-[62ch] text-sm leading-relaxed text-text-muted">
          {summary ? (
            <>
              <span className="font-medium text-text-primary">{summary.line.name}</span>
              {summary.stack.length > 0 ? <>: {summary.stack.slice(0, 4).join(', ')}.</> : '.'}{' '}
              Stops at{' '}
              {joinNames([
                ...summary.roles.map((station) => station.label),
                ...(summary.projects.length > 0 ? [plural(summary.projects.length, 'project')] : []),
              ])}
              .
            </>
          ) : null}
        </p>
      </figcaption>
    </figure>
  );
}
