import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { PortfolioNav } from '../components/portfolio/portfolio-nav';
import { AboutSection } from '../components/portfolio/sections/about-section';
import { ContactSection } from '../components/portfolio/sections/contact-section';
import { ExperienceSection } from '../components/portfolio/sections/experience-section';
import { FooterSection } from '../components/portfolio/sections/footer-section';
import { HeroSection } from '../components/portfolio/sections/hero-section';
import { ProjectsSection } from '../components/portfolio/sections/projects-section';
import { SkillsSection } from '../components/portfolio/sections/skills-section';
import { PointerLayer } from '../components/transit/pointer-layer';
import { getPortfolioContent } from '../lib/portfolio-content';

/** Rebuilt in the background at most hourly; admin saves refresh it immediately. */
export const revalidate = 3600;

/** Title and description come from admin Settings, falling back to the profile. */
export async function generateMetadata(): Promise<Metadata> {
  const { profile, settings } = await getPortfolioContent();
  const title = settings.siteTitle || `${profile.name} — Portfolio`;
  const description = settings.seoDescription || profile.valueProposition;

  return {
    title,
    description,
    alternates: { canonical: '/' },
    openGraph: { title, description, type: 'website', url: '/', siteName: profile.name },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function HomePage(): Promise<ReactElement> {
  const { profile, experience, projects, skills, contact, navigation, settings } =
    await getPortfolioContent();

  return (
    <>
      <PointerLayer />
      <PortfolioNav avatarUrl={profile.avatarUrl} items={navigation} name={profile.name} />
      <main>
        <HeroSection
          contact={contact}
          experience={experience}
          openToWork={settings.openToWork}
          profile={profile}
          projects={projects}
        />
        <AboutSection profile={profile} />
        <ExperienceSection experience={experience} />
        <ProjectsSection projects={projects} />
        <SkillsSection skills={skills} />
        <ContactSection availabilityNote={settings.availabilityNote} contact={contact} />
      </main>
      <FooterSection links={profile.socialLinks} name={profile.name} />
    </>
  );
}
