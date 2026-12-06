import type { ReactElement } from 'react';

import { portfolioContent } from '@atlas/content';

import { PortfolioNav } from '../components/portfolio/portfolio-nav';
import { AboutSection } from '../components/portfolio/sections/about-section';
import { ContactSection } from '../components/portfolio/sections/contact-section';
import { ExperienceSection } from '../components/portfolio/sections/experience-section';
import { FooterSection } from '../components/portfolio/sections/footer-section';
import { HeroSection } from '../components/portfolio/sections/hero-section';
import { ProjectsSection } from '../components/portfolio/sections/projects-section';
import { SkillsSection } from '../components/portfolio/sections/skills-section';
import { PointerLayer } from '../components/transit/pointer-layer';

export default function HomePage(): ReactElement {
  const { profile, experience, projects, skills, contact, navigation } =
    portfolioContent;

  return (
    <>
      <PointerLayer />
      <PortfolioNav items={navigation} name={profile.name} />
      <main>
        <HeroSection
          contact={contact}
          experience={experience}
          profile={profile}
          projects={projects}
        />
        <AboutSection profile={profile} />
        <ExperienceSection experience={experience} />
        <ProjectsSection projects={projects} />
        <SkillsSection skills={skills} />
        <ContactSection contact={contact} />
      </main>
      <FooterSection name={profile.name} />
    </>
  );
}
