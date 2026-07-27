import type { ReactElement } from 'react';

import type { ContactInfo, PortfolioProfile } from '@atlas/content';
import { Button, Link } from '@atlas/ui';
import { Cluster, Container, Grid, Section, Stack } from '@atlas/ui/layout';

interface HeroSectionProps {
  readonly profile: PortfolioProfile;
  readonly contact: ContactInfo;
}

function ProfilePhotoPlaceholder({
  name,
}: {
  readonly name: string;
}): ReactElement {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      aria-label="Professional photo placeholder"
      className="mx-auto flex size-48 shrink-0 items-center justify-center rounded-2xl border border-border-default bg-surface-secondary md:mx-0 md:size-56 lg:size-64"
      role="img"
    >
      <span className="font-heading text-4xl font-bold text-text-muted md:text-5xl">
        {initials}
      </span>
    </div>
  );
}

export function HeroSection({
  profile,
  contact,
}: HeroSectionProps): ReactElement {
  return (
    <Section
      aria-labelledby="hero-heading"
      className="scroll-mt-20"
      id="hero"
      space="page"
    >
      <Container padding={8} width="hero">
        <Grid columns={2} gap={12}>
          <Stack className="order-2 md:order-1" gap={8}>
            <Stack gap={4}>
              <p className="font-body text-sm font-medium uppercase tracking-widest text-accent-primary">
                {profile.title}
              </p>
              <h1
                className="font-heading text-4xl font-bold leading-tight tracking-tight text-text-primary md:text-5xl lg:text-hero"
                id="hero-heading"
              >
                {profile.name}
              </h1>
              <p className="max-w-prose font-body text-lg leading-relaxed text-text-secondary md:text-xl">
                {profile.valueProposition}
              </p>
            </Stack>

            <Cluster gap={4}>
              <Button asChild size="lg" variant="primary">
                <a href="#projects">View Projects</a>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a href="#contact">Contact Me</a>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <a download href={contact.resumeUrl}>
                  Download Resume
                </a>
              </Button>
            </Cluster>

            <Cluster gap={4}>
              {profile.socialLinks.map((link) => (
                <Link
                  external
                  href={link.href}
                  key={link.id}
                  variant="primary"
                >
                  {link.label}
                </Link>
              ))}
            </Cluster>
          </Stack>

          <div className="order-1 flex items-center justify-center md:order-2 md:justify-end">
            <ProfilePhotoPlaceholder name={profile.name} />
          </div>
        </Grid>
      </Container>
    </Section>
  );
}
