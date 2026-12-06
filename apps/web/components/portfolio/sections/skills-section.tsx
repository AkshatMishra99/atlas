import type { CSSProperties, ReactElement } from 'react';

import type { SkillCategory } from '@atlas/content';
import { Container, Section } from '@atlas/ui/layout';

import { SectionHeading } from '../section-heading';

interface SkillsSectionProps {
  readonly skills: readonly SkillCategory[];
}

const INKS = ['--line-cyan', '--line-magenta', '--line-amber', '--line-lime', '--line-violet'];

/** Each domain is a line on the map; every skill is a stop on it. */
export function SkillsSection({ skills }: SkillsSectionProps): ReactElement {
  return (
    <Section
      aria-labelledby="skills-heading"
      className="scroll-mt-20"
      id="skills"
      space="section"
    >
      <Container padding={8} width="hero">
        <div className="flex flex-col gap-12">
          <SectionHeading
            description="The lines I run on, grouped by domain."
            id="skills-heading"
            title="Technical toolkit"
          />

          <ul className="flex flex-col divide-y divide-border-subtle rounded-lg border border-border-subtle bg-surface-primary/85 backdrop-blur-sm">
            {skills.map((category, index) => (
              <li
                className="station grid grid-cols-1 gap-4 p-6 transition-colors duration-normal hover:bg-surface-secondary/50 md:grid-cols-12 md:items-start md:gap-8 md:px-8"
                key={category.id}
                style={{ '--line': `var(${INKS[index % INKS.length] ?? '--line-cyan'})` } as CSSProperties}
              >
                <h3 className="flex items-center gap-3 font-heading text-lg font-semibold text-text-primary md:col-span-3">
                  <span aria-hidden="true" className="roundel" />
                  {category.name}
                </h3>
                <ol className="skill-line flex flex-wrap gap-x-0 gap-y-4 md:col-span-9">
                  {category.skills.map((skill) => (
                    <li className="relative flex flex-col items-start gap-2 pr-5" key={skill}>
                      <span
                        aria-hidden="true"
                        className="relative z-10 size-3.5 rounded-full border-[3px] border-[var(--line-live)] bg-[var(--transit-station)] ink-live"
                      />
                      <span className="text-xs text-text-secondary">{skill}</span>
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
