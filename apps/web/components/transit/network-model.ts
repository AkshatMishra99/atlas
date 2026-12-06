import type { ExperienceEntry, ProjectEntry } from '@atlas/content';

/**
 * The career drawn as a transit network. Stations are real roles and
 * projects; lines are the stacks that connect them. Pure data + 2D layout,
 * shared by the WebGL scene and the static SVG fallback.
 */

export type LineId = 'frontend' | 'api' | 'data' | 'cloud' | 'identity';

export interface TransitLineDef {
  readonly id: LineId;
  readonly name: string;
  /** CSS custom property holding the line's ink, resolved per theme. */
  readonly cssVar: string;
  readonly match: RegExp;
}

export const TRANSIT_LINES: readonly TransitLineDef[] = [
  {
    id: 'frontend',
    name: 'Frontend line',
    cssVar: '--line-cyan',
    match: /react|next|typescript|redux|material|tailwind|html|css/i,
  },
  {
    id: 'api',
    name: 'API line',
    cssVar: '--line-magenta',
    match: /graphql|node|rest|express/i,
  },
  {
    id: 'data',
    name: 'Database line',
    cssVar: '--line-violet',
    match: /postgres|mongo|mysql|dynamo|redis|sql/i,
  },
  {
    id: 'cloud',
    name: 'Cloud line',
    cssVar: '--line-amber',
    match: /aws|amplify|lambda|s3|cloud|docker|terraform|turborepo/i,
  },
  {
    id: 'identity',
    name: 'Identity line',
    cssVar: '--line-lime',
    match: /fusionauth|auth|cognito|security|identity/i,
  },
];

export interface StationInput {
  readonly id: string;
  readonly label: string;
  readonly code: string;
  readonly kind: 'role' | 'project';
  readonly tags: readonly string[];
}

export interface Station extends StationInput {
  readonly x: number;
  readonly y: number;
  readonly lines: readonly LineId[];
}

export interface RoutedLine {
  readonly id: LineId;
  readonly name: string;
  readonly cssVar: string;
  readonly stationIds: readonly string[];
  /** Polyline in layout units, metro-style: 45° diagonals then straights. */
  readonly points: readonly (readonly [number, number])[];
}

export interface TransitNetwork {
  readonly stations: readonly Station[];
  readonly lines: readonly RoutedLine[];
}

/** Authored slots in layout units (x right, y up), roughly a 9 x 4 field. */
const SLOTS: readonly (readonly [number, number])[] = [
  [-3.9, 1.3],
  [-2.4, -1.4],
  [-0.9, 1.9],
  [0.1, -0.7],
  [1.5, 1.2],
  [2.4, -2.0],
  [3.2, 0.6],
  [-1.6, -2.2],
  [1.0, 2.3],
];

function toCode(label: string): string {
  const letters = label
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

  return (letters.length >= 2 ? letters : label.slice(0, 3)).slice(0, 3).toUpperCase();
}

export function stationInputsFromContent(
  experience: readonly ExperienceEntry[],
  projects: readonly ProjectEntry[],
): StationInput[] {
  const roles: StationInput[] = [...experience].reverse().map((entry) => ({
    id: entry.id,
    label: entry.company,
    code: toCode(entry.company),
    kind: 'role',
    tags: entry.techStack,
  }));

  const work: StationInput[] = projects.map((project) => ({
    id: project.id,
    label: project.name,
    code: toCode(project.name),
    kind: 'project',
    tags: project.technologies,
  }));

  return [...roles, ...work];
}

export function linesForTags(tags: readonly string[]): LineId[] {
  return TRANSIT_LINES.filter((line) =>
    tags.some((tag) => line.match.test(tag)),
  ).map((line) => line.id);
}

function route(
  a: readonly [number, number],
  b: readonly [number, number],
): (readonly [number, number])[] {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const diagonal = Math.min(Math.abs(dx), Math.abs(dy));
  const corner: [number, number] = [
    a[0] + Math.sign(dx) * diagonal,
    a[1] + Math.sign(dy) * diagonal,
  ];

  return diagonal > 0.01 ? [corner, b] : [b];
}

export function buildTransitNetwork(
  inputs: readonly StationInput[],
): TransitNetwork {
  const stations: Station[] = inputs.slice(0, SLOTS.length).map((input, index) => {
    const slot = SLOTS[index] ?? [0, 0];

    return {
      ...input,
      x: slot[0],
      y: slot[1],
      lines: linesForTags(input.tags),
    };
  });

  const lines: RoutedLine[] = [];

  TRANSIT_LINES.forEach((def, lineIndex) => {
    const served = stations
      .filter((station) => station.lines.includes(def.id))
      .sort((a, b) => a.x - b.x);

    if (served.length < 2) {
      return;
    }

    // Parallel lines sharing a corridor sit side by side, like a real map.
    const offset = (lineIndex - (TRANSIT_LINES.length - 1) / 2) * 0.09;
    const first = served[0];

    if (!first) {
      return;
    }

    const points: (readonly [number, number])[] = [[first.x, first.y + offset]];

    for (let index = 1; index < served.length; index += 1) {
      const previous = points[points.length - 1] ?? [first.x, first.y + offset];
      const next = served[index];

      if (next) {
        points.push(...route(previous, [next.x, next.y + offset]));
      }
    }

    lines.push({
      id: def.id,
      name: def.name,
      cssVar: def.cssVar,
      stationIds: served.map((station) => station.id),
      points,
    });
  });

  return { stations, lines };
}

export function lineCssVar(id: LineId): string {
  return TRANSIT_LINES.find((line) => line.id === id)?.cssVar ?? '--line-cyan';
}

export interface LineSummary {
  readonly line: RoutedLine;
  /** The real stack items that put stations on this line, most used first. */
  readonly stack: readonly string[];
  readonly roles: readonly Station[];
  readonly projects: readonly Station[];
}

/** What a line means, in the visitor's terms: which skills, which stops. */
export function summariseLine(network: TransitNetwork, id: LineId): LineSummary | null {
  const line = network.lines.find((candidate) => candidate.id === id);
  const def = TRANSIT_LINES.find((candidate) => candidate.id === id);

  if (!line || !def) {
    return null;
  }

  const stops = network.stations.filter((station) => line.stationIds.includes(station.id));
  const counts = new Map<string, number>();

  for (const station of stops) {
    for (const tag of station.tags) {
      if (def.match.test(tag)) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
  }

  return {
    line,
    stack: [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([tag]) => tag),
    roles: stops.filter((station) => station.kind === 'role'),
    projects: stops.filter((station) => station.kind === 'project'),
  };
}
