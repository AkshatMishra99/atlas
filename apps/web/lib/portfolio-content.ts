import { unstable_cache } from 'next/cache';

import {
  navigation,
  type ContactInfo,
  type ExperienceEntry,
  type PortfolioContent,
  type PortfolioProfile,
  type ProjectEntry,
  type SkillCategory,
  type SocialLink,
} from '@atlas/content';
import {
  SKILL_CATEGORIES,
  toSiteSettings,
  type Contact,
  type Experience,
  type Profile,
  type Project,
  type SiteSettings,
  type Skill,
} from '@atlas/database';

import {
  portfolioServices,
  staticPortfolioServices,
  type PortfolioServices,
} from './services';

/** Admin saves clear this tag (see app/api/revalidate) so changes go live at once. */
export const PORTFOLIO_CACHE_TAG = 'portfolio';

/** Safety net if a revalidation call is ever missed. */
const REVALIDATE_SECONDS = 3600;

function yearOf(date: Date): number {
  return date.getUTCFullYear();
}

function toDuration(entry: Experience): string {
  const start = yearOf(entry.startDate);

  if (entry.current || entry.endDate === null) {
    return `${start} — Present`;
  }

  const end = yearOf(entry.endDate);
  return start === end ? String(start) : `${start} — ${end}`;
}

function toSocialLinks(contact: Contact): SocialLink[] {
  const links: SocialLink[] = [];

  if (contact.github) {
    links.push({ id: 'github', label: 'GitHub', href: contact.github });
  }

  if (contact.linkedin) {
    links.push({ id: 'linkedin', label: 'LinkedIn', href: contact.linkedin });
  }

  if (contact.website) {
    links.push({ id: 'website', label: 'Website', href: contact.website });
  }

  if (contact.email) {
    links.push({ id: 'email', label: 'Email', href: `mailto:${contact.email}` });
  }

  return links;
}

export function toPortfolioProfile(profile: Profile, contact: Contact): PortfolioProfile {
  return {
    name: profile.name,
    title: profile.title,
    valueProposition: profile.valueProposition,
    introduction: profile.introduction || profile.subtitle,
    careerSummary: profile.summary,
    yearsOfExperience: `${profile.yearsExperience}+`,
    location: profile.location,
    currentEmployer: profile.currentCompany,
    coreExpertise: profile.coreExpertise,
    careerHighlights: profile.careerHighlights,
    technologies: profile.technologies,
    socialLinks: toSocialLinks(contact),
    ...(profile.profileImage ? { avatarUrl: profile.profileImage } : {}),
  };
}

/** Newest first: the current role leads, then by display order, then by start date. */
export function toExperienceEntries(entries: readonly Experience[]): ExperienceEntry[] {
  return [...entries]
    .sort(
      (a, b) =>
        Number(b.current) - Number(a.current) ||
        a.displayOrder - b.displayOrder ||
        b.startDate.getTime() - a.startDate.getTime(),
    )
    .map((entry) => ({
      id: entry.id,
      company: entry.company,
      position: entry.role,
      duration: toDuration(entry),
      description: entry.summary,
      techStack: entry.technologies,
      achievements: entry.achievements,
      ...(entry.companyLogo ? { companyLogo: entry.companyLogo } : {}),
    }));
}

/** Published only; featured projects lead in their featured order, then display order. */
export function toProjectEntries(projects: readonly Project[]): ProjectEntry[] {
  return projects
    .filter((project) => project.published)
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) -
          (b.featuredOrder ?? Number.MAX_SAFE_INTEGER) ||
        a.displayOrder - b.displayOrder,
    )
    .map((project) => ({
      // The slug doubles as the station anchor (#station-<slug>).
      id: project.slug,
      name: project.title,
      description: project.description,
      technologies: project.techStack,
      contributions:
        project.highlights.length > 0
          ? project.highlights
          : [project.businessImpact].filter((line) => line.length > 0),
      status: project.status,
      ...(project.repositoryUrl ? { githubUrl: project.repositoryUrl } : {}),
      ...(project.demoUrl ? { demoUrl: project.demoUrl } : {}),
      ...(project.thumbnail ? { thumbnail: project.thumbnail } : {}),
    }));
}

/** Published skills grouped by category, in the CMS category order. */
export function toSkillCategories(skills: readonly Skill[]): SkillCategory[] {
  const published = [...skills]
    .filter((skill) => skill.published)
    .sort((a, b) => a.displayOrder - b.displayOrder || a.name.localeCompare(b.name));

  return SKILL_CATEGORIES.map((category) => ({
    id: category.toLowerCase(),
    name: category,
    skills: published.filter((skill) => skill.category === category).map((skill) => skill.name),
  })).filter((category) => category.skills.length > 0);
}

export function toContactInfo(contact: Contact, profile: Profile): ContactInfo {
  return {
    email: contact.email,
    linkedin: contact.linkedin,
    github: contact.github,
    resumeUrl: profile.resumeUrl,
  };
}

/**
 * Each part falls back to the bundled content on its own, so one missing
 * record (or a failed query) never blanks the whole page.
 */
async function withFallback<T>(
  label: string,
  load: (services: PortfolioServices) => Promise<T | null | undefined>,
): Promise<T> {
  if (portfolioServices !== staticPortfolioServices) {
    try {
      const value = await load(portfolioServices);

      if (value !== null && value !== undefined) {
        return value;
      }
    } catch (error) {
      console.error(`[portfolio] Failed to load ${label} from the database; using bundled content.`, error);
    }
  }

  const fallback = await load(staticPortfolioServices);

  if (fallback === null || fallback === undefined) {
    throw new Error(`[portfolio] No ${label} available in bundled content.`);
  }

  return fallback;
}

const nonEmpty = <T>(items: readonly T[]): readonly T[] | null =>
  items.length > 0 ? items : null;

/** The page's content plus the site settings edited in admin. */
export interface PortfolioPageContent extends PortfolioContent {
  readonly settings: SiteSettings;
}

async function loadPortfolioContent(): Promise<PortfolioPageContent> {
  const [profile, contact, experience, projects, skills, settings] = await Promise.all([
    withFallback('profile', async (services) => (await services.profile.getAll())[0]),
    withFallback('contact', async (services) => (await services.contact.getAll())[0]),
    withFallback('experience', async (services) => nonEmpty(await services.experience.getAll())),
    withFallback('projects', async (services) =>
      nonEmpty((await services.project.getAll()).filter((project) => project.published)),
    ),
    withFallback('skills', async (services) =>
      nonEmpty((await services.skill.getAll()).filter((skill) => skill.published)),
    ),
    // An empty table is valid here: every setting has a default.
    withFallback('settings', async (services) => toSiteSettings(await services.settings.getAll())),
  ]);

  return {
    profile: toPortfolioProfile(profile, contact),
    experience: toExperienceEntries(experience),
    projects: toProjectEntries(projects),
    skills: toSkillCategories(skills),
    contact: toContactInfo(contact, profile),
    navigation,
    settings,
  };
}

/**
 * The whole page's content as plain JSON (cached, so dates are already
 * formatted into strings before caching).
 */
export const getPortfolioContent = unstable_cache(loadPortfolioContent, ['portfolio-content'], {
  tags: [PORTFOLIO_CACHE_TAG],
  revalidate: REVALIDATE_SECONDS,
});
