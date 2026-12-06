/**
 * One-time import of the bundled portfolio content (content/portfolio) into
 * the CMS database. Only fills gaps: it never overwrites or deletes anything
 * already in the database, so it is safe to run more than once.
 *
 *   pnpm --filter @atlas/database db:import-content           # dry run: prints the plan
 *   pnpm --filter @atlas/database db:import-content --apply   # writes
 */
import { PrismaClient, type SkillCategory } from '@prisma/client';

import { portfolioContent } from '../../../content/portfolio/index';
import {
  getRepositoryRoot,
  loadEnvFiles,
  requireDatabaseUrl,
} from '../../config/env/scripts/load-env.mjs';

loadEnvFiles({ rootDirectory: getRepositoryRoot() });
requireDatabaseUrl();

const apply = process.argv.includes('--apply');
const prisma = new PrismaClient();
const plan: string[] = [];

/** "ReactJS", "React" and "react.js" are the same skill. */
function skillKey(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]/g, '').replace(/js$/, '');
}

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const CATEGORY: Record<string, SkillCategory> = {
  Frontend: 'Frontend',
  Backend: 'Backend',
  Cloud: 'Cloud',
  Databases: 'Database',
  DevOps: 'DevOps',
  Architecture: 'Architecture',
  Tools: 'Tools',
};

function asJsonArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

async function importProfile(): Promise<void> {
  const profile = await prisma.profile.findFirst();
  const source = portfolioContent.profile;

  if (!profile) {
    plan.push('Profile: none in the database. Skipped; create it in admin (the import only fills gaps).');
    return;
  }

  const data: Record<string, unknown> = {};
  if (!profile.introduction) data.introduction = source.introduction;
  if (asJsonArray(profile.coreExpertise).length === 0) data.coreExpertise = [...source.coreExpertise];
  if (asJsonArray(profile.careerHighlights).length === 0) data.careerHighlights = [...source.careerHighlights];
  if (asJsonArray(profile.technologies).length === 0) data.technologies = [...source.technologies];

  if (Object.keys(data).length === 0) {
    plan.push('Profile: new fields already filled. Nothing to do.');
    return;
  }

  plan.push(`Profile: fill ${Object.keys(data).join(', ')}.`);
  if (apply) await prisma.profile.update({ where: { id: profile.id }, data });
}

async function importContact(): Promise<void> {
  if ((await prisma.contact.count()) > 0) {
    plan.push('Contact: already set. Nothing to do.');
    return;
  }

  const { email, github, linkedin } = portfolioContent.contact;
  plan.push(`Contact: create (${email}, GitHub, LinkedIn).`);
  if (apply) await prisma.contact.create({ data: { email, github, linkedin } });
}

async function importExperience(): Promise<void> {
  if ((await prisma.experience.count()) > 0) {
    plan.push('Experience: already has entries. Nothing to do.');
    return;
  }

  for (const [index, entry] of portfolioContent.experience.entries()) {
    const years = entry.duration.match(/\d{4}/g)?.map(Number) ?? [];
    const current = /present/i.test(entry.duration);
    const start = years[0];

    if (start === undefined) {
      plan.push(`Experience: skip ${entry.company} (no start year in "${entry.duration}").`);
      continue;
    }

    const end = current ? null : (years[1] ?? start);
    plan.push(`Experience: create ${entry.position} at ${entry.company} (${entry.duration}).`);

    if (apply) {
      await prisma.experience.create({
        data: {
          company: entry.company,
          role: entry.position,
          // Only years are known; the dates mark the start and end of those years.
          startDate: new Date(`${start}-01-01T00:00:00.000Z`),
          endDate: end === null ? null : new Date(`${end}-12-31T00:00:00.000Z`),
          current,
          summary: entry.description,
          technologies: [...entry.techStack],
          achievements: [...entry.achievements],
          displayOrder: index,
        },
      });
    }
  }
}

async function importSkills(): Promise<void> {
  const existing = await prisma.skill.findMany({ select: { name: true, slug: true, displayOrder: true } });
  const known = new Set(existing.map((skill) => skillKey(skill.name)));
  const slugs = new Set(existing.map((skill) => skill.slug));
  let order = existing.reduce((max, skill) => Math.max(max, skill.displayOrder), -1) + 1;
  const added: string[] = [];

  for (const group of portfolioContent.skills) {
    const category = CATEGORY[group.name] ?? 'Other';

    for (const name of group.skills) {
      const key = skillKey(name);
      if (known.has(key)) continue;
      known.add(key);

      let slug = slugify(name);
      for (let n = 2; slugs.has(slug); n += 1) slug = `${slugify(name)}-${n}`;
      slugs.add(slug);

      added.push(`${name} (${category})`);
      if (apply) {
        await prisma.skill.create({
          data: { name, slug, category, level: 'advanced', published: true, displayOrder: order },
        });
      }
      order += 1;
    }
  }

  plan.push(
    added.length === 0
      ? 'Skills: all bundled skills already present. Nothing to do.'
      : `Skills: add ${added.length} at level "advanced" (adjust in admin): ${added.join(', ')}.`,
  );
}

/** Projects that exist only in the bundled content arrive as unpublished drafts to finish in admin. */
const DRAFT_PROJECTS = ['p2p-cart-profiling', 'atlas'];

async function importProjectDrafts(): Promise<void> {
  for (const id of DRAFT_PROJECTS) {
    const source = portfolioContent.projects.find((project) => project.id === id);
    if (!source) continue;

    const slug = slugify(source.name);
    const exists = await prisma.project.findFirst({
      where: { OR: [{ slug }, { title: { equals: source.name, mode: 'insensitive' } }] },
    });

    if (exists) {
      plan.push(`Project: ${source.name} already exists. Nothing to do.`);
      continue;
    }

    plan.push(`Project: create "${source.name}" as an unpublished draft (fill problem, solution and impact in admin, then publish).`);

    if (apply) {
      await prisma.project.create({
        data: {
          title: source.name,
          slug,
          description: source.description,
          problem: '',
          solution: '',
          businessImpact: '',
          techStack: [...source.technologies],
          highlights: [...source.contributions],
          status: source.status,
          repositoryUrl: source.githubUrl ?? null,
          demoUrl: source.demoUrl ?? null,
          published: false,
          displayOrder: 100,
        },
      });
    }
  }
}

try {
  await importProfile();
  await importContact();
  await importExperience();
  await importSkills();
  await importProjectDrafts();

  console.log(apply ? 'Applied:' : 'Dry run. Re-run with --apply to write:');
  for (const line of plan) console.log(`  - ${line}`);
} finally {
  await prisma.$disconnect();
}
