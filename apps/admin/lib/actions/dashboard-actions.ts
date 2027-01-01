'use server';

import { z } from 'zod';

import {
  contactApplicationService,
  experienceApplicationService,
  profileApplicationService,
  projectApplicationService,
  settingApplicationService,
  skillApplicationService,
} from '@atlas/database';

import type {
  DashboardActivityItem,
  DashboardAttentionItem,
  DashboardSummary,
} from '../../types/dashboard';
import { createAction } from './create-action';

const RECENT_LIMIT = 6;

const plural = (count: number, word: string): string =>
  `${count} ${word}${count === 1 ? '' : 's'}`;

/**
 * Live counts, recent edits and gaps worth fixing, for the dashboard.
 */
export const getDashboardSummary = createAction(
  z.object({}),
  async (): Promise<DashboardSummary> => {
    const [profiles, contacts, experience, projects, skills, settings] = await Promise.all([
      profileApplicationService.getAll(),
      contactApplicationService.getAll(),
      experienceApplicationService.getAll(),
      projectApplicationService.getAll(),
      skillApplicationService.getAll(),
      settingApplicationService.getAll(),
    ]);

    const published = projects.filter((project) => project.published);
    const drafts = projects.filter((project) => !project.published);
    const publishedSkills = skills.filter((skill) => skill.published);
    const categories = new Set(publishedSkills.map((skill) => skill.category));
    const current = experience.find((entry) => entry.current);

    const activity: DashboardActivityItem[] = [
      ...profiles.map((profile) => ({
        id: `profile-${profile.id}`,
        kind: 'Profile' as const,
        label: profile.name,
        href: '/dashboard/profile',
        updatedAt: profile.updatedAt.toISOString(),
      })),
      ...contacts.map((contact) => ({
        id: `contact-${contact.id}`,
        kind: 'Contact' as const,
        label: contact.email,
        href: '/dashboard/profile',
        updatedAt: contact.updatedAt.toISOString(),
      })),
      ...experience.map((entry) => ({
        id: `experience-${entry.id}`,
        kind: 'Experience' as const,
        label: `${entry.role}, ${entry.company}`,
        href: `/dashboard/experience/${entry.id}`,
        updatedAt: entry.updatedAt.toISOString(),
      })),
      ...projects.map((project) => ({
        id: `project-${project.id}`,
        kind: 'Project' as const,
        label: project.title,
        href: `/dashboard/projects/${project.id}`,
        updatedAt: project.updatedAt.toISOString(),
      })),
      ...skills.map((skill) => ({
        id: `skill-${skill.id}`,
        kind: 'Skill' as const,
        label: skill.name,
        href: `/dashboard/skills/${skill.id}`,
        updatedAt: skill.updatedAt.toISOString(),
      })),
    ];

    const latestSetting = [...settings].sort(
      (a, b) => b.updatedAt.getTime() - a.updatedAt.getTime(),
    )[0];
    if (latestSetting) {
      activity.push({
        id: 'settings',
        kind: 'Settings',
        label: 'Site settings',
        href: '/dashboard/settings',
        updatedAt: latestSetting.updatedAt.toISOString(),
      });
    }

    activity.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

    const attention: DashboardAttentionItem[] = [];
    const profile = profiles[0];

    if (!profile) {
      attention.push({ id: 'no-profile', message: 'No profile yet: the site is using bundled content.', href: '/dashboard/profile' });
    } else if (!profile.resumeUrl) {
      attention.push({ id: 'no-resume', message: 'Add a resume link so the download button works.', href: '/dashboard/profile' });
    }

    if (contacts.length === 0) {
      attention.push({ id: 'no-contact', message: 'Add contact details for the Contact section.', href: '/dashboard/profile' });
    }

    for (const project of drafts) {
      attention.push({
        id: `draft-${project.id}`,
        message: `${project.title} is a draft and hidden from the site.`,
        href: `/dashboard/projects/${project.id}`,
      });
    }

    for (const project of published) {
      if (project.highlights.length === 0) {
        attention.push({
          id: `highlights-${project.id}`,
          message: `${project.title} has no highlights; its card shows the business impact instead.`,
          href: `/dashboard/projects/${project.id}`,
        });
      }
    }

    return {
      projects: {
        total: projects.length,
        detail: `${published.length} published · ${plural(drafts.length, 'draft')}`,
      },
      experience: {
        total: experience.length,
        detail: current ? `Current: ${current.company}` : 'No current role set',
      },
      skills: {
        total: skills.length,
        detail: `${publishedSkills.length} shown across ${categories.size} ${categories.size === 1 ? 'category' : 'categories'}`,
      },
      lastUpdated: activity[0]?.updatedAt ?? null,
      recent: activity.slice(0, RECENT_LIMIT),
      attention,
    };
  },
);
