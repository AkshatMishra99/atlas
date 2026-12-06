import type { CSSProperties, ReactElement } from 'react';

import type { ExperienceEntry } from '@atlas/content';
import { Container, Section } from '@atlas/ui/layout';

import { linesForTags, lineCssVar, TRANSIT_LINES } from '../../transit/network-model';
import { RouteProgress } from '../../transit/route-progress';
import { SectionHeading } from '../section-heading';

interface ExperienceSectionProps {
  readonly experience: readonly ExperienceEntry[];
}

const ROLE_INKS = ['--line-cyan', '--line-magenta', '--line-amber', '--line-lime', '--line-violet'];

function lineName(id: string): string {
  return TRANSIT_LINES.find((line) => line.id === id)?.name ?? id;
}

export function ExperienceSection({
  experience,
}: ExperienceSectionProps): ReactElement {
  return (
    <Section
      aria-labelledby="experience-heading"
      className="scroll-mt-20"
      id="experience"
      space="section"
    >
      <Container padding={8} width="hero">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                description="Each stop is a role. The line keeps running: the marker shows where you are on it."
                id="experience-heading"
                title="Where I've worked"
              />
            </div>
          </div>

          <RouteProgress className="route lg:col-span-8">
            <span aria-hidden="true" className="route-rail" />
            <span aria-hidden="true" className="route-marker" />
            <ol className="relative flex flex-col gap-10">
              {experience.map((entry, index) => {
                const ink = ROLE_INKS[index % ROLE_INKS.length] ?? '--line-cyan';
                const lines = linesForTags(entry.techStack);

                return (
                  <li
                    className="station relative pl-12 scroll-mt-28"
                    data-current={index === 0 ? true : undefined}
                    id={`station-${entry.id}`}
                    key={entry.id}
                    style={{ '--line': `var(${ink})` } as CSSProperties}
                  >
                    <span
                      aria-hidden="true"
                      className="ink-live absolute left-[3px] top-5 size-5 rounded-full border-[4px] border-[var(--line-live)] bg-[var(--transit-station)]"
                    />
                    <article className="station-sign rounded-lg border border-border-subtle bg-surface-primary/85 p-6 backdrop-blur-sm md:p-8">
                      <header className="flex flex-col gap-3 border-b border-border-subtle pb-5">
                        <h3 className="font-heading text-2xl font-semibold tracking-tight text-text-primary">
                          {entry.position}
                          <span className="text-text-muted"> · </span>
                          {entry.company}
                        </h3>
                        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-text-muted">
                          <span className="tabular-nums">
                            {entry.duration}
                            {index === 0 ? (
                              <span className="ml-3 rounded-full bg-accent-subtle px-2 py-0.5 text-xs font-medium text-accent-primary">
                                Current stop
                              </span>
                            ) : null}
                          </span>
                          <span className="flex items-center gap-1.5">
                            {lines.map((line) => (
                              <span
                                aria-hidden="true"
                                className="roundel"
                                key={line}
                                style={{ '--line': `var(${lineCssVar(line)})` } as CSSProperties}
                              />
                            ))}
                            <span className="sr-only">Lines: {lines.map(lineName).join(', ')}</span>
                          </span>
                        </div>
                        <p className="max-w-[65ch] text-base leading-relaxed text-text-secondary">
                          {entry.description}
                        </p>
                      </header>

                      <ul className="mt-5 flex flex-col gap-3">
                        {entry.achievements.map((achievement) => (
                          <li className="flex gap-3 text-sm leading-relaxed text-text-secondary" key={achievement}>
                            <span aria-hidden="true" className="ink-live mt-2 size-1.5 shrink-0 rounded-full bg-[var(--line-live)]" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>

                      <ul aria-label="Tech stack" className="mt-6 flex flex-wrap gap-2">
                        {entry.techStack.map((tech) => (
                          <li
                            className="rounded-sm border border-border-subtle bg-surface-secondary px-2 py-1 text-xs text-text-secondary"
                            key={tech}
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </li>
                );
              })}
            </ol>
          </RouteProgress>
        </div>
      </Container>
    </Section>
  );
}
