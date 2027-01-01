import type { ReactElement } from 'react';

import type { ContactInfo } from '@atlas/content';
import { Container, Section } from '@atlas/ui/layout';

interface ContactSectionProps {
  readonly contact: ContactInfo;
  /** From admin Settings. */
  readonly availabilityNote: string;
}

/** "https://www.linkedin.com/in/name/" → "linkedin.com/in/name". */
function displayUrl(href: string): string {
  return href.replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/+$/, '');
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary';

/** The terminus: every line on the map ends here, at one clear action. */
export function ContactSection({ contact, availabilityNote }: ContactSectionProps): ReactElement {
  const channels = [
    { label: 'LinkedIn', value: displayUrl(contact.linkedin), href: contact.linkedin },
    { label: 'GitHub', value: displayUrl(contact.github), href: contact.github },
  ].filter((channel) => channel.href.length > 0);

  return (
    <Section
      aria-labelledby="contact-heading"
      className="scroll-mt-20"
      id="contact"
      space="section"
    >
      <Container padding={8} width="hero">
        <div className="relative overflow-hidden rounded-xl border border-border-default bg-surface-primary/85 p-8 backdrop-blur-sm md:p-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="flex flex-col gap-6 lg:col-span-7">
              <h2
                className="font-heading text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1] tracking-[-0.035em] text-text-primary"
                id="contact-heading"
              >
                Let&apos;s connect
              </h2>
              <p className="max-w-[52ch] text-lg leading-relaxed text-text-secondary">
                {availabilityNote}
              </p>
              <a
                className={`w-fit break-all font-heading text-[clamp(1.25rem,2.6vw,2rem)] font-medium text-accent-primary underline decoration-1 underline-offset-[6px] transition-colors hover:decoration-2 ${focusRing} rounded-sm`}
                href={`mailto:${contact.email}`}
              >
                {contact.email}
              </a>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="flex flex-wrap gap-3">
                <a
                  className={`inline-flex h-12 items-stretch overflow-hidden rounded-md bg-accent-solid text-accent-contrast transition-colors duration-fast hover:bg-accent-solid-hover ${focusRing}`}
                  download
                  href={contact.resumeUrl}
                >
                  <span className="flex items-center px-5 font-medium">Download resume</span>
                  <span
                    aria-hidden="true"
                    className="flex items-center border-l border-dashed border-current/35 px-3 text-xs font-semibold tracking-wider opacity-80"
                  >
                    PDF
                  </span>
                </a>
              </div>
              <dl className="flex flex-col divide-y divide-border-subtle border-y border-border-subtle">
                {channels.map((channel) => (
                  <div className="flex items-center justify-between gap-4 py-3" key={channel.label}>
                    <dt className="text-sm text-text-muted">
                      {channel.label}
                    </dt>
                    <dd className="m-0">
                      <a
                        className={`text-sm text-text-primary underline-offset-4 hover:underline ${focusRing} rounded-sm`}
                        href={channel.href}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {channel.value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
