import type { ReactElement } from 'react';

import type {
  ContactInfo,
  ExperienceEntry,
  PortfolioProfile,
  ProjectEntry,
} from '@atlas/content';
import { Container, Section } from '@atlas/ui/layout';

import { initials } from '../../../lib/initials';
import { CurrentStop } from '../../transit/current-stop';
import {
  buildTransitNetwork,
  stationInputsFromContent,
} from '../../transit/network-model';
import { TransitMapFigure } from '../../transit/transit-map-figure';

interface HeroSectionProps {
  readonly profile: PortfolioProfile;
  readonly contact: ContactInfo;
  readonly experience: readonly ExperienceEntry[];
  readonly projects: readonly ProjectEntry[];
  /** From admin Settings: adds an "Open to new roles" stop. */
  readonly openToWork: boolean;
}

/**
 * The traveller's pass photo: a round portrait in a station-roundel frame.
 * Before a photo is uploaded, the initials hold the same place.
 */
function Portrait({ name, src }: { readonly name: string; readonly src?: string | undefined }): ReactElement {
  return (
    <span className="inline-flex size-20 shrink-0 rounded-full border border-border-strong bg-surface-secondary p-1 sm:size-24">
      {src ? (
        // Plain <img>: the portrait comes from the CMS media store, not the Next image pipeline.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt={`Portrait of ${name}`}
          className="size-full rounded-full object-cover"
          decoding="async"
          height={96}
          src={src}
          width={96}
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex size-full items-center justify-center rounded-full bg-surface-primary font-heading text-2xl font-semibold tracking-tight text-text-secondary sm:text-3xl"
        >
          {initials(name)}
        </span>
      )}
    </span>
  );
}

export function HeroSection({
  profile,
  contact,
  experience,
  projects,
  openToWork,
}: HeroSectionProps): ReactElement {
  const network = buildTransitNetwork(stationInputsFromContent(experience, projects));
  const current = experience[0];

  const stopRows = [
    { label: 'Now', value: profile.title },
    ...(current ? [{ label: 'At', value: current.company, detail: current.duration }] : []),
    { label: 'Based in', value: profile.location },
    ...(openToWork ? [{ label: 'Status', value: 'Open to new roles', tone: 'go' as const }] : []),
  ];

  return (
    <Section
      aria-labelledby="hero-heading"
      className="relative scroll-mt-20"
      id="hero"
      space="component"
    >
      <Container padding={8} width="hero">
        <div className="grid min-h-[calc(100svh-5rem)] grid-cols-1 items-center gap-10 py-8 lg:grid-cols-12 lg:gap-6 lg:py-12">
          <div className="relative z-10 flex flex-col gap-8 lg:col-span-5">
            <div className="flex flex-col gap-5">
              <Portrait name={profile.name} src={profile.avatarUrl} />
              <h1
                className="font-heading text-[clamp(3rem,6.4vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-text-primary"
                id="hero-heading"
              >
                {profile.name}
              </h1>
              <p className="max-w-[46ch] text-lg leading-relaxed text-text-secondary">
                {profile.valueProposition}
              </p>
            </div>

            <CurrentStop rows={stopRows} />

            <div className="flex flex-wrap items-center gap-3">
              <a
                className="group inline-flex h-12 items-stretch overflow-hidden rounded-md bg-accent-solid text-accent-contrast shadow-[0_10px_30px_-12px_var(--color-accent-primary)] transition-[background-color,transform] duration-fast ease-standard hover:bg-accent-solid-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary active:translate-y-px motion-reduce:transition-none"
                download
                href={contact.resumeUrl}
                id="hero-resume"
              >
                <span className="flex items-center px-5 font-medium">Download resume</span>
                <span
                  aria-hidden="true"
                  className="flex items-center border-l border-dashed border-current/35 px-3 text-xs font-semibold tracking-wider opacity-80"
                >
                  PDF
                </span>
              </a>
              <a
                className="inline-flex h-12 items-center gap-2.5 rounded-md border border-border-default bg-surface-primary/60 px-5 font-medium text-text-primary backdrop-blur-sm transition-colors duration-fast hover:border-border-strong hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary motion-reduce:transition-none"
                href="#experience"
              >
                <span aria-hidden="true" className="roundel [--line:var(--line-cyan)]" data-lit="" />
                Ride the line
              </a>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {profile.socialLinks.map((link) => (
                <li key={link.id}>
                  <a
                    className="text-text-secondary underline-offset-4 transition-colors duration-fast hover:text-text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                    href={link.href}
                    {...(link.href.startsWith('http')
                      ? { target: '_blank', rel: 'noreferrer' }
                      : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <TransitMapFigure network={network} />
        </div>
      </Container>
    </Section>
  );
}
