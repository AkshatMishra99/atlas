import type { CSSProperties, ReactElement } from 'react';

import type { ProjectEntry, ProjectLink, ProjectStatus } from '@atlas/content';
import { Container, Section } from '@atlas/ui/layout';

import { lineCssVar, linesForTags, TRANSIT_LINES } from '../../transit/network-model';
import { SectionHeading } from '../section-heading';

interface ProjectsSectionProps {
  readonly projects: readonly ProjectEntry[];
}

const statusLabels: Record<ProjectStatus, string> = {
  active: 'In service',
  completed: 'Shipped',
  archived: 'Retired',
};

/** Only links that exist are shown; an empty GitHub/Demo field is not news to a visitor. */
function collectLinks(project: ProjectEntry): readonly ProjectLink[] {
  const links: ProjectLink[] = [];

  if (project.githubUrl) {
    links.push({ label: 'Source', href: project.githubUrl });
  }

  if (project.demoUrl) {
    links.push({ label: 'Live demo', href: project.demoUrl });
  }

  const seen = new Set<string>();

  return [...links, ...(project.links ?? [])].filter((link) => {
    const key = link.href.replace(/\/+$/, '');

    if (seen.has(key) || seen.has(link.label)) {
      return false;
    }

    seen.add(key);
    seen.add(link.label);
    return true;
  });
}

function lineName(id: string): string {
  return TRANSIT_LINES.find((line) => line.id === id)?.name ?? id;
}

export function ProjectsSection({
  projects,
}: ProjectsSectionProps): ReactElement {
  return (
    <Section
      aria-labelledby="projects-heading"
      className="scroll-mt-20"
      id="projects"
      space="section"
    >
      <Container padding={8} width="hero">
        <div className="flex flex-col gap-12">
          <SectionHeading
            description="Interchanges on the network: production systems where the lines meet, from a national ID platform to multi-tenant SaaS."
            id="projects-heading"
            title="Things I've built"
          />

          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {projects.map((project, index) => {
              const links = collectLinks(project);
              const lines = linesForTags(project.technologies);
              const ink = lineCssVar(lines[0] ?? 'frontend');
              const featured = index === 0;

              return (
                <li
                  className={`station scroll-mt-28 ${featured ? 'md:col-span-2' : ''}`}
                  id={`station-${project.id}`}
                  key={project.id}
                  style={{ '--line': `var(${ink})` } as CSSProperties}
                >
                  <article
                    className={`station-sign relative flex h-full flex-col overflow-hidden rounded-lg border border-border-subtle bg-surface-primary/85 backdrop-blur-sm ${featured ? 'md:grid md:grid-cols-12' : ''}`}
                  >
                    <div className={`flex flex-col gap-4 p-6 md:p-8 ${featured ? 'md:col-span-7' : 'flex-1'}`}>
                      {project.thumbnail ? (
                        // Plain <img>: thumbnails come from the CMS media store, not the Next image pipeline.
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          alt={`${project.name} screenshot`}
                          className="mb-2 aspect-video w-full rounded-md border border-border-subtle bg-surface-secondary object-cover"
                          decoding="async"
                          height={360}
                          loading="lazy"
                          src={project.thumbnail}
                          width={640}
                        />
                      ) : null}
                      <h3
                        className={`font-heading font-semibold tracking-tight text-text-primary ${featured ? 'text-3xl md:text-4xl' : 'text-2xl'}`}
                      >
                        {project.name}
                      </h3>
                      <div className="flex items-center justify-between gap-3 text-xs text-text-muted">
                        <span className="flex items-center gap-1.5">
                          {lines.map((line) => (
                            <span
                              aria-hidden="true"
                              className="roundel"
                              key={line}
                              style={{ '--line': `var(${lineCssVar(line)})` } as CSSProperties}
                              title={lineName(line)}
                            />
                          ))}
                          <span className="sr-only">
                            On the {lines.map(lineName).join(', ')}
                          </span>
                        </span>
                        <span className="rounded-full border border-border-subtle px-2.5 py-0.5 font-medium">
                          {statusLabels[project.status]}
                        </span>
                      </div>

                      <p className="max-w-[60ch] text-base leading-relaxed text-text-secondary">
                        {project.description}
                      </p>

                      {links.length > 0 ? (
                        <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-2">
                          {links.map((link) => (
                            <a
                              className="text-sm font-medium text-accent-primary underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                              href={link.href}
                              key={`${link.label}-${link.href}`}
                              rel="noreferrer"
                              target="_blank"
                            >
                              {link.label}<svg aria-hidden="true" className="ml-1 inline size-3" fill="none" viewBox="0 0 12 12"><path d="M3.5 8.5l5-5M4.5 3.5h4v4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></svg>
                            </a>
                          ))}
                        </div>
                      ) : null}
                    </div>

                    <div
                      className={`flex flex-col gap-5 border-t border-border-subtle bg-surface-secondary/50 p-6 md:p-8 ${featured ? 'md:col-span-5 md:border-l md:border-t-0' : ''}`}
                    >
                      <ul className="flex flex-col gap-2.5">
                        {project.contributions.map((contribution) => (
                          <li className="flex gap-3 text-sm leading-relaxed text-text-secondary" key={contribution}>
                            <span aria-hidden="true" className="ink-live mt-2 size-1.5 shrink-0 rounded-full bg-[var(--line-live)]" />
                            <span>{contribution}</span>
                          </li>
                        ))}
                      </ul>
                      <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <li
                            className="rounded-sm border border-border-subtle bg-surface-primary px-2 py-1 text-xs text-text-secondary"
                            key={tech}
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
