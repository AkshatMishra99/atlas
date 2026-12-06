import type { ReactElement } from 'react';

import type { PortfolioProfile } from '@atlas/content';
import { Container, Section } from '@atlas/ui/layout';

import { SectionHeading } from '../section-heading';

interface AboutSectionProps {
  readonly profile: PortfolioProfile;
}

export function AboutSection({ profile }: AboutSectionProps): ReactElement {
  return (
    <Section
      aria-labelledby="about-heading"
      className="scroll-mt-20"
      id="about"
      space="section"
    >
      <Container padding={8} width="hero">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <SectionHeading id="about-heading" title="Engineering with intent" />
            <p className="max-w-[62ch] text-xl leading-relaxed text-text-primary">
              {profile.introduction}
            </p>
            <p className="max-w-[65ch] text-base leading-relaxed text-text-secondary">
              {profile.careerSummary}
            </p>

            <div className="mt-4 flex flex-col gap-3">
              <h3 className="text-sm font-medium text-text-muted">Core expertise</h3>
              <ul className="flex flex-wrap gap-2">
                {profile.coreExpertise.map((item) => (
                  <li
                    className="rounded-full border border-border-default bg-surface-primary/70 px-3 py-1 text-sm text-text-primary"
                    key={item}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="station rounded-lg border border-border-subtle bg-surface-primary/85 p-6 backdrop-blur-sm [--line:var(--line-amber)] md:p-8">
              <h3 className="flex items-center gap-3 font-heading text-lg font-semibold text-text-primary">
                <span aria-hidden="true" className="roundel" />
                Career highlights
              </h3>
              {/* Highlights as stops down a short line. */}
              <ol className="relative mt-6 flex flex-col gap-5 pl-7 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-[3px] before:rounded-full before:bg-[var(--line-rest)] before:content-['']">
                {profile.careerHighlights.map((highlight) => (
                  <li className="relative text-sm leading-relaxed text-text-secondary" key={highlight}>
                    <span
                      aria-hidden="true"
                      className="absolute -left-7 top-1 size-3.5 rounded-full border-[3px] border-[var(--line-rest)] bg-[var(--transit-station)]"
                    />
                    {highlight}
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-col gap-3 border-t border-border-subtle pt-6">
                <h4 className="text-sm font-medium text-text-muted">Technologies I work with</h4>
                <ul className="flex flex-wrap gap-2">
                  {profile.technologies.map((tech) => (
                    <li
                      className="rounded-sm border border-border-subtle bg-surface-secondary px-2 py-1 text-xs text-text-secondary"
                      key={tech}
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
