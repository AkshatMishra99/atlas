import type { ReactElement } from 'react';

import { lineCssVar, type LineId, type TransitNetwork } from './network-model';

interface NetworkMapSvgProps {
  readonly network: TransitNetwork;
  readonly className?: string;
  /** The line drawn in ink; every other line rests in grey. */
  readonly activeLine?: LineId | null;
}

/** Long station names break onto two lines at the space nearest the middle. */
export function splitLabel(label: string): string[] {
  if (label.length <= 16) {
    return [label];
  }

  const middle = label.length / 2;
  let best = -1;

  for (let index = 0; index < label.length; index += 1) {
    if (label[index] === ' ' && (best < 0 || Math.abs(index - middle) < Math.abs(best - middle))) {
      best = index;
    }
  }

  return best < 0 ? [label] : [label.slice(0, best), label.slice(best + 1)];
}

/** Layout units are y-up; SVG is y-down. */
function toSvg(point: readonly [number, number]): string {
  return `${point[0].toFixed(3)},${(-point[1]).toFixed(3)}`;
}

/**
 * Static rendition of the network: the no-JS, touch and reduced-motion view,
 * and the frame the WebGL scene fades in over.
 */
export function NetworkMapSvg({
  network,
  className,
  activeLine,
}: NetworkMapSvgProps): ReactElement {
  const litLine = activeLine === undefined ? network.lines[0]?.id : activeLine ?? undefined;

  return (
    <svg
      aria-label="Career network map"
      className={className}
      preserveAspectRatio="xMidYMid meet"
      role="group"
      viewBox="-4.5 -2.8 10.4 5.6"
    >
      {network.lines.map((line) => (
        <polyline
          aria-hidden="true"
          fill="none"
          key={line.id}
          points={line.points.map(toSvg).join(' ')}
          stroke={line.id === litLine ? `var(${line.cssVar})` : 'var(--line-rest)'}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={line.id === litLine ? 0.075 : 0.05}
          style={{ transition: 'stroke 240ms ease-out' }}
        />
      ))}
      {network.stations.map((station) => {
        const isRole = station.kind === 'role';
        const lit = litLine !== undefined && station.lines.includes(litLine);
        const ink = lit
          ? `var(${lineCssVar(litLine ?? 'frontend')})`
          : isRole
            ? 'var(--color-text-primary)'
            : 'var(--line-rest)';
        const flip = station.x > 3.6;
        const textX = flip ? -0.26 : 0.26;

        return (
          <a
            aria-label={`Go to ${station.label}`}
            className="transit-map-station"
            href={`#station-${station.id}`}
            key={station.id}
          >
            <g transform={`translate(${toSvg([station.x, station.y])})`}>
              <circle
                fill="var(--transit-station)"
                r={isRole ? 0.17 : 0.11}
                stroke={ink}
                strokeWidth={0.045}
              />
              {/* Roles are the big stops: a filled core inside the ring. */}
              {isRole ? <circle fill={ink} r={0.065} /> : null}
              <text
                fill="var(--color-text-secondary)"
                fontFamily="var(--font-family-mono)"
                fontSize={0.2}
                letterSpacing={0.01}
                textAnchor={flip ? 'end' : 'start'}
                x={textX}
                y={station.y >= 0 ? -0.16 : 0.34}
              >
                {splitLabel(station.label).map((part, index) => (
                  <tspan dy={index === 0 ? 0 : 0.25} key={part} x={textX}>
                    {part}
                  </tspan>
                ))}
              </text>
            </g>
          </a>
        );
      })}
    </svg>
  );
}