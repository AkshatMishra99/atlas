import {
  SKILL_CATEGORIES,
  type Contact,
  type CreateContactInput,
  type CreateExperienceInput,
  type CreateProfileInput,
  type CreateProjectInput,
  type CreateSkillInput,
  type Experience,
  type Profile,
  type Project,
  type ProjectStatus,
  type Skill,
  type SkillCategory,
  type UpdateContactInput,
  type UpdateExperienceInput,
  type UpdateProfileInput,
  type UpdateProjectInput,
  type UpdateSkillInput,
} from '@atlas/database';
import {
  contact as staticContact,
  experience as staticExperience,
  profile as staticProfile,
  projects as staticProjects,
  skills as staticSkills,
} from '@atlas/content';

const STATIC_TIMESTAMP = new Date('2026-01-01T00:00:00.000Z');

function notSupported(operation: string): never {
  throw new Error(
    `Static content services are read-only. ${operation} is not supported until database migration is complete.`,
  );
}

function mapProjectStatus(status: string): ProjectStatus {
  if (status === 'active' || status === 'completed' || status === 'archived') {
    return status;
  }

  return 'active';
}

function parseYearsExperience(value: string): number {
  const match = value.match(/\d+/);
  return match ? Number.parseInt(match[0], 10) : 0;
}

function parseExperienceDates(duration: string): {
  startDate: Date;
  endDate: Date | null;
  current: boolean;
} {
  const isCurrent = duration.toLowerCase().includes('present');
  const years = duration.match(/\d{4}/g)?.map(Number) ?? [2020];

  return {
    startDate: new Date(`${years[0]}-01-01T00:00:00.000Z`),
    endDate: isCurrent ? null : new Date(`${years[1] ?? years[0]}-12-31T00:00:00.000Z`),
    current: isCurrent,
  };
}

export function mapStaticProfile(): Profile {
  return {
    id: 'static-profile',
    name: staticProfile.name,
    title: staticProfile.title,
    heroHeadline: staticProfile.valueProposition,
    subtitle: staticProfile.title,
    valueProposition: staticProfile.valueProposition,
    summary: staticProfile.careerSummary,
    yearsExperience: parseYearsExperience(staticProfile.yearsOfExperience),
    location: staticProfile.location,
    timezone: 'Asia/Kolkata',
    availability: 'available',
    currentCompany: staticProfile.currentEmployer,
    currentRole: staticProfile.title,
    resumeUrl: staticContact.resumeUrl,
    profileImage: null,
    coverImage: null,
    introduction: staticProfile.introduction,
    coreExpertise: staticProfile.coreExpertise,
    careerHighlights: staticProfile.careerHighlights,
    technologies: staticProfile.technologies,
    createdAt: STATIC_TIMESTAMP,
    updatedAt: STATIC_TIMESTAMP,
  };
}

export function mapStaticExperience(): readonly Experience[] {
  return staticExperience.map((entry, index) => {
    const dates = parseExperienceDates(entry.duration);

    return {
      id: entry.id,
      company: entry.company,
      role: entry.position,
      location: null,
      employmentType: 'full-time',
      companyLogo: null,
      technologies: entry.techStack,
      startDate: dates.startDate,
      endDate: dates.endDate,
      current: dates.current,
      summary: entry.description,
      achievements: entry.achievements,
      displayOrder: index,
      createdAt: STATIC_TIMESTAMP,
      updatedAt: STATIC_TIMESTAMP,
    };
  });
}

export function mapStaticProjects(): readonly Project[] {
  return staticProjects.map((entry, index) => ({
    id: entry.id,
    title: entry.name,
    slug: entry.id,
    description: entry.description,
    problem: entry.contributions[0] ?? entry.description,
    solution: entry.contributions[1] ?? entry.description,
    businessImpact: entry.contributions[2] ?? entry.description,
    architecture: null,
    role: null,
    teamSize: null,
    duration: null,
    repositoryUrl: entry.githubUrl ?? null,
    demoUrl: entry.demoUrl ?? null,
    thumbnail: null,
    gallery: [],
    techStack: entry.technologies,
    highlights: entry.contributions,
    status: mapProjectStatus(entry.status),
    featured: index === 0,
    featuredOrder: index === 0 ? 0 : null,
    published: true,
    displayOrder: index,
    createdAt: STATIC_TIMESTAMP,
    updatedAt: STATIC_TIMESTAMP,
  }));
}

export function mapStaticSkills(): readonly Skill[] {
  return staticSkills.flatMap((category, categoryIndex) =>
    category.skills.map((skill, skillIndex) => ({
      id: `${category.id}-${skill.toLowerCase().replace(/\s+/g, '-')}`,
      name: skill,
      slug: skill
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, ''),
      category: toStaticSkillCategory(category.name),
      description: null,
      level: 'intermediate',
      featured: false,
      featuredOrder: null,
      published: true,
      displayOrder: categoryIndex * 100 + skillIndex,
      createdAt: STATIC_TIMESTAMP,
      updatedAt: STATIC_TIMESTAMP,
    })),
  );
}

function toStaticSkillCategory(name: string): SkillCategory {
  if (name === 'Databases') {
    return 'Database';
  }

  if (SKILL_CATEGORIES.some((category) => category === name)) {
    return name as SkillCategory;
  }

  return 'Other';
}

export function mapStaticContact(): Contact {
  return {
    id: 'static-contact',
    email: staticContact.email,
    github: staticContact.github,
    linkedin: staticContact.linkedin,
    website: null,
    createdAt: STATIC_TIMESTAMP,
    updatedAt: STATIC_TIMESTAMP,
  };
}

export class StaticProfileService {
  async getAll(): Promise<readonly Profile[]> {
    return [mapStaticProfile()];
  }

  async getById(id: string): Promise<Profile | null> {
    const profile = mapStaticProfile();
    return profile.id === id ? profile : null;
  }

  async create(_data: CreateProfileInput): Promise<Profile> {
    notSupported('Profile creation');
  }

  async update(_id: string, _data: UpdateProfileInput): Promise<Profile> {
    notSupported('Profile updates');
  }

  async delete(_id: string): Promise<void> {
    notSupported('Profile deletion');
  }
}

export class StaticExperienceService {
  async getAll(): Promise<readonly Experience[]> {
    return mapStaticExperience();
  }

  async getById(id: string): Promise<Experience | null> {
    return mapStaticExperience().find((entry) => entry.id === id) ?? null;
  }

  async create(_data: CreateExperienceInput): Promise<Experience> {
    notSupported('Experience creation');
  }

  async update(
    _id: string,
    _data: UpdateExperienceInput,
  ): Promise<Experience> {
    notSupported('Experience updates');
  }

  async delete(_id: string): Promise<void> {
    notSupported('Experience deletion');
  }
}

export class StaticProjectService {
  async getAll(): Promise<readonly Project[]> {
    return mapStaticProjects();
  }

  async getById(id: string): Promise<Project | null> {
    return mapStaticProjects().find((entry) => entry.id === id) ?? null;
  }

  async getBySlug(slug: string): Promise<Project | null> {
    return mapStaticProjects().find((entry) => entry.slug === slug) ?? null;
  }

  async create(_data: CreateProjectInput): Promise<Project> {
    notSupported('Project creation');
  }

  async update(_id: string, _data: UpdateProjectInput): Promise<Project> {
    notSupported('Project updates');
  }

  async delete(_id: string): Promise<void> {
    notSupported('Project deletion');
  }
}

export class StaticSkillService {
  async getAll(): Promise<readonly Skill[]> {
    return mapStaticSkills();
  }

  async getById(id: string): Promise<Skill | null> {
    return mapStaticSkills().find((entry) => entry.id === id) ?? null;
  }

  async getBySlug(slug: string): Promise<Skill | null> {
    return mapStaticSkills().find((entry) => entry.slug === slug) ?? null;
  }

  async create(_data: CreateSkillInput): Promise<Skill> {
    notSupported('Skill creation');
  }

  async update(_id: string, _data: UpdateSkillInput): Promise<Skill> {
    notSupported('Skill updates');
  }

  async reorder(_id: string, _displayOrder: number): Promise<Skill> {
    notSupported('Skill reordering');
  }

  async delete(_id: string): Promise<void> {
    notSupported('Skill deletion');
  }
}

export class StaticContactService {
  async getAll(): Promise<readonly Contact[]> {
    return [mapStaticContact()];
  }

  async getById(id: string): Promise<Contact | null> {
    const contact = mapStaticContact();
    return contact.id === id ? contact : null;
  }

  async create(_data: CreateContactInput): Promise<Contact> {
    notSupported('Contact creation');
  }

  async update(_id: string, _data: UpdateContactInput): Promise<Contact> {
    notSupported('Contact updates');
  }

  async delete(_id: string): Promise<void> {
    notSupported('Contact deletion');
  }
}

export const staticProfileService = new StaticProfileService();
export const staticExperienceService = new StaticExperienceService();
export const staticProjectService = new StaticProjectService();
export const staticSkillService = new StaticSkillService();
export const staticContactService = new StaticContactService();
