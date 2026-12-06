import type {
  Contact as PrismaContact,
  EmploymentType as PrismaEmploymentType,
  Experience as PrismaExperience,
  Profile as PrismaProfile,
  Project as PrismaProject,
  ProjectStatus as PrismaProjectStatus,
  Setting as PrismaSetting,
  SettingValueType as PrismaSettingValueType,
  Skill as PrismaSkill,
  SkillCategory as PrismaSkillCategory,
  SkillLevel as PrismaSkillLevel,
} from '@prisma/client';

import type {
  Contact,
  EmploymentType,
  Experience,
  Profile,
  Project,
  ProjectStatus,
  Setting,
  SettingValueType,
  Skill,
  SkillCategory,
  SkillLevel,
} from '../domain/entities';
import type {
  CreateContactInput,
  CreateExperienceInput,
  CreateProfileInput,
  CreateProjectInput,
  CreateSettingInput,
  CreateSkillInput,
  UpdateContactInput,
  UpdateExperienceInput,
  UpdateProfileInput,
  UpdateProjectInput,
  UpdateSettingInput,
  UpdateSkillInput,
} from '../dtos';

function parseStringArray(value: unknown): readonly string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === 'string');
}

const EMPLOYMENT_TYPE_TO_DOMAIN: Record<
  PrismaEmploymentType,
  EmploymentType
> = {
  full_time: 'full-time',
  part_time: 'part-time',
  contract: 'contract',
  freelance: 'freelance',
  internship: 'internship',
};

const EMPLOYMENT_TYPE_TO_PRISMA: Record<
  EmploymentType,
  PrismaEmploymentType
> = {
  'full-time': 'full_time',
  'part-time': 'part_time',
  contract: 'contract',
  freelance: 'freelance',
  internship: 'internship',
};

const SETTING_TYPE_TO_DOMAIN: Record<
  PrismaSettingValueType,
  SettingValueType
> = {
  string: 'string',
  number: 'number',
  boolean: 'boolean',
  json: 'json',
};

const SETTING_TYPE_TO_PRISMA: Record<
  SettingValueType,
  PrismaSettingValueType
> = {
  string: 'string',
  number: 'number',
  boolean: 'boolean',
  json: 'json',
};

export function toDomainProfile(record: PrismaProfile): Profile {
  return {
    id: record.id,
    name: record.name,
    title: record.title,
    heroHeadline: record.heroHeadline,
    subtitle: record.subtitle,
    valueProposition: record.valueProposition,
    summary: record.summary,
    yearsExperience: record.yearsExperience,
    location: record.location,
    timezone: record.timezone,
    availability: record.availability,
    currentCompany: record.currentCompany,
    currentRole: record.currentRole,
    resumeUrl: record.resumeUrl,
    profileImage: record.profileImage,
    coverImage: record.coverImage,
    introduction: record.introduction,
    coreExpertise: parseStringArray(record.coreExpertise),
    careerHighlights: parseStringArray(record.careerHighlights),
    technologies: parseStringArray(record.technologies),
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };
}

export function toPrismaProfileCreate(input: CreateProfileInput) {
  return {
    name: input.name,
    title: input.title,
    heroHeadline: input.heroHeadline,
    subtitle: input.subtitle,
    valueProposition: input.valueProposition,
    summary: input.summary,
    yearsExperience: input.yearsExperience,
    location: input.location,
    timezone: input.timezone,
    availability: input.availability,
    currentCompany: input.currentCompany,
    currentRole: input.currentRole,
    resumeUrl: input.resumeUrl,
    profileImage: input.profileImage ?? null,
    coverImage: input.coverImage ?? null,
    introduction: input.introduction ?? '',
    coreExpertise: [...(input.coreExpertise ?? [])],
    careerHighlights: [...(input.careerHighlights ?? [])],
    technologies: [...(input.technologies ?? [])],
  };
}

export function toPrismaProfileUpdate(input: UpdateProfileInput) {
  return {
    ...(input.name !== undefined ? { name: input.name } : {}),
    ...(input.title !== undefined ? { title: input.title } : {}),
    ...(input.heroHeadline !== undefined
      ? { heroHeadline: input.heroHeadline }
      : {}),
    ...(input.subtitle !== undefined ? { subtitle: input.subtitle } : {}),
    ...(input.valueProposition !== undefined
      ? { valueProposition: input.valueProposition }
      : {}),
    ...(input.summary !== undefined ? { summary: input.summary } : {}),
    ...(input.yearsExperience !== undefined
      ? { yearsExperience: input.yearsExperience }
      : {}),
    ...(input.location !== undefined ? { location: input.location } : {}),
    ...(input.timezone !== undefined ? { timezone: input.timezone } : {}),
    ...(input.availability !== undefined
      ? { availability: input.availability }
      : {}),
    ...(input.currentCompany !== undefined
      ? { currentCompany: input.currentCompany }
      : {}),
    ...(input.currentRole !== undefined
      ? { currentRole: input.currentRole }
      : {}),
    ...(input.resumeUrl !== undefined ? { resumeUrl: input.resumeUrl } : {}),
    ...(input.profileImage !== undefined
      ? { profileImage: input.profileImage }
      : {}),
    ...(input.coverImage !== undefined ? { coverImage: input.coverImage } : {}),
    ...(input.introduction !== undefined
      ? { introduction: input.introduction }
      : {}),
    ...(input.coreExpertise !== undefined
      ? { coreExpertise: [...input.coreExpertise] }
      : {}),
    ...(input.careerHighlights !== undefined
      ? { careerHighlights: [...input.careerHighlights] }
      : {}),
    ...(input.technologies !== undefined
      ? { technologies: [...input.technologies] }
      : {}),
  };
}

export function toDomainExperience(record: PrismaExperience): Experience {
  return {
    id: record.id,
    company: record.company,
    role: record.role,
    location: record.location,
    employmentType: EMPLOYMENT_TYPE_TO_DOMAIN[record.employmentType],
    companyLogo: record.companyLogo,
    technologies: parseStringArray(record.technologies),
    startDate: record.startDate,
    endDate: record.endDate,
    current: record.current,
    summary: record.summary,
    achievements: parseStringArray(record.achievements),
    displayOrder: record.displayOrder,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };
}

export function toPrismaExperienceCreate(input: CreateExperienceInput) {
  return {
    company: input.company,
    role: input.role,
    location: input.location ?? null,
    employmentType: EMPLOYMENT_TYPE_TO_PRISMA[input.employmentType],
    companyLogo: input.companyLogo ?? null,
    technologies: [...(input.technologies ?? [])],
    startDate: input.startDate,
    endDate: input.endDate ?? null,
    current: input.current ?? false,
    summary: input.summary,
    achievements: [...(input.achievements ?? [])],
    displayOrder: input.displayOrder ?? 0,
  };
}

export function toPrismaExperienceUpdate(input: UpdateExperienceInput) {
  return {
    ...(input.company !== undefined ? { company: input.company } : {}),
    ...(input.role !== undefined ? { role: input.role } : {}),
    ...(input.location !== undefined ? { location: input.location } : {}),
    ...(input.employmentType !== undefined
      ? { employmentType: EMPLOYMENT_TYPE_TO_PRISMA[input.employmentType] }
      : {}),
    ...(input.companyLogo !== undefined
      ? { companyLogo: input.companyLogo }
      : {}),
    ...(input.technologies !== undefined
      ? { technologies: [...input.technologies] }
      : {}),
    ...(input.startDate !== undefined ? { startDate: input.startDate } : {}),
    ...(input.endDate !== undefined ? { endDate: input.endDate } : {}),
    ...(input.current !== undefined ? { current: input.current } : {}),
    ...(input.summary !== undefined ? { summary: input.summary } : {}),
    ...(input.achievements !== undefined
      ? { achievements: [...input.achievements] }
      : {}),
    ...(input.displayOrder !== undefined
      ? { displayOrder: input.displayOrder }
      : {}),
  };
}

export function toDomainProject(record: PrismaProject): Project {
  return {
    id: record.id,
    title: record.title,
    slug: record.slug,
    description: record.description,
    problem: record.problem,
    solution: record.solution,
    businessImpact: record.businessImpact,
    architecture: record.architecture,
    role: record.role,
    teamSize: record.teamSize,
    duration: record.duration,
    repositoryUrl: record.repositoryUrl,
    demoUrl: record.demoUrl,
    thumbnail: record.thumbnail,
    gallery: parseStringArray(record.gallery),
    techStack: parseStringArray(record.techStack),
    highlights: parseStringArray(record.highlights),
    status: record.status as ProjectStatus,
    featured: record.featured,
    featuredOrder: record.featuredOrder,
    published: record.published,
    displayOrder: record.displayOrder,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };
}

export function toPrismaProjectCreate(
  input: CreateProjectInput & { readonly slug: string },
) {
  return {
    title: input.title,
    slug: input.slug,
    description: input.description,
    problem: input.problem,
    solution: input.solution,
    businessImpact: input.businessImpact,
    architecture: input.architecture ?? null,
    role: input.role ?? null,
    teamSize: input.teamSize ?? null,
    duration: input.duration ?? null,
    repositoryUrl: input.repositoryUrl ?? null,
    demoUrl: input.demoUrl ?? null,
    thumbnail: input.thumbnail ?? null,
    gallery: [...(input.gallery ?? [])],
    techStack: [...(input.techStack ?? [])],
    highlights: [...(input.highlights ?? [])],
    status: (input.status ?? 'active') as PrismaProjectStatus,
    featured: input.featured ?? false,
    featuredOrder: input.featuredOrder ?? null,
    published: input.published ?? false,
    displayOrder: input.displayOrder ?? 0,
  };
}

export function toPrismaProjectUpdate(input: UpdateProjectInput) {
  return {
    ...(input.title !== undefined ? { title: input.title } : {}),
    ...(input.slug !== undefined ? { slug: input.slug } : {}),
    ...(input.description !== undefined
      ? { description: input.description }
      : {}),
    ...(input.problem !== undefined ? { problem: input.problem } : {}),
    ...(input.solution !== undefined ? { solution: input.solution } : {}),
    ...(input.businessImpact !== undefined
      ? { businessImpact: input.businessImpact }
      : {}),
    ...(input.architecture !== undefined
      ? { architecture: input.architecture }
      : {}),
    ...(input.role !== undefined ? { role: input.role } : {}),
    ...(input.teamSize !== undefined ? { teamSize: input.teamSize } : {}),
    ...(input.duration !== undefined ? { duration: input.duration } : {}),
    ...(input.repositoryUrl !== undefined
      ? { repositoryUrl: input.repositoryUrl }
      : {}),
    ...(input.demoUrl !== undefined ? { demoUrl: input.demoUrl } : {}),
    ...(input.thumbnail !== undefined ? { thumbnail: input.thumbnail } : {}),
    ...(input.gallery !== undefined ? { gallery: [...input.gallery] } : {}),
    ...(input.techStack !== undefined
      ? { techStack: [...input.techStack] }
      : {}),
    ...(input.highlights !== undefined
      ? { highlights: [...input.highlights] }
      : {}),
    ...(input.status !== undefined
      ? { status: input.status as PrismaProjectStatus }
      : {}),
    ...(input.featured !== undefined ? { featured: input.featured } : {}),
    ...(input.featuredOrder !== undefined
      ? { featuredOrder: input.featuredOrder }
      : {}),
    ...(input.published !== undefined ? { published: input.published } : {}),
    ...(input.displayOrder !== undefined
      ? { displayOrder: input.displayOrder }
      : {}),
  };
}

export function toDomainSkill(record: PrismaSkill): Skill {
  return {
    id: record.id,
    name: record.name,
    slug: record.slug,
    category: record.category as SkillCategory,
    description: record.description,
    level: record.level as SkillLevel,
    featured: record.featured,
    featuredOrder: record.featuredOrder,
    published: record.published,
    displayOrder: record.displayOrder,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };
}

export function toPrismaSkillCreate(
  input: CreateSkillInput & { readonly slug: string },
) {
  return {
    name: input.name,
    slug: input.slug,
    category: input.category as PrismaSkillCategory,
    description: input.description ?? null,
    level: input.level as PrismaSkillLevel,
    featured: input.featured ?? false,
    featuredOrder: input.featuredOrder ?? null,
    published: input.published ?? true,
    displayOrder: input.displayOrder ?? 0,
  };
}

export function toPrismaSkillUpdate(input: UpdateSkillInput) {
  return {
    ...(input.name !== undefined ? { name: input.name } : {}),
    ...(input.slug !== undefined ? { slug: input.slug } : {}),
    ...(input.category !== undefined
      ? { category: input.category as PrismaSkillCategory }
      : {}),
    ...(input.description !== undefined
      ? { description: input.description }
      : {}),
    ...(input.level !== undefined
      ? { level: input.level as PrismaSkillLevel }
      : {}),
    ...(input.featured !== undefined ? { featured: input.featured } : {}),
    ...(input.featuredOrder !== undefined
      ? { featuredOrder: input.featuredOrder }
      : {}),
    ...(input.published !== undefined ? { published: input.published } : {}),
    ...(input.displayOrder !== undefined
      ? { displayOrder: input.displayOrder }
      : {}),
  };
}

export function toDomainContact(record: PrismaContact): Contact {
  return {
    id: record.id,
    email: record.email,
    github: record.github,
    linkedin: record.linkedin,
    website: record.website,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };
}

export function toPrismaContactCreate(input: CreateContactInput) {
  return {
    email: input.email,
    github: input.github,
    linkedin: input.linkedin,
    website: input.website ?? null,
  };
}

export function toPrismaContactUpdate(input: UpdateContactInput) {
  return {
    ...(input.email !== undefined ? { email: input.email } : {}),
    ...(input.github !== undefined ? { github: input.github } : {}),
    ...(input.linkedin !== undefined ? { linkedin: input.linkedin } : {}),
    ...(input.website !== undefined ? { website: input.website } : {}),
  };
}

export function toDomainSetting(record: PrismaSetting): Setting {
  return {
    id: record.id,
    key: record.key,
    value: record.value,
    type: SETTING_TYPE_TO_DOMAIN[record.type],
    group: record.group,
    description: record.description,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };
}

export function toPrismaSettingCreate(input: CreateSettingInput) {
  return {
    key: input.key,
    value: input.value,
    type: SETTING_TYPE_TO_PRISMA[input.type ?? 'string'],
    group: input.group ?? 'general',
    description: input.description ?? null,
  };
}

export function toPrismaSettingUpdate(input: UpdateSettingInput) {
  return {
    ...(input.key !== undefined ? { key: input.key } : {}),
    ...(input.value !== undefined ? { value: input.value } : {}),
    ...(input.type !== undefined
      ? { type: SETTING_TYPE_TO_PRISMA[input.type] }
      : {}),
    ...(input.group !== undefined ? { group: input.group } : {}),
    ...(input.description !== undefined
      ? { description: input.description }
      : {}),
  };
}
