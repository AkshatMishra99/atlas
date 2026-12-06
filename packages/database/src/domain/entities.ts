export type ProjectStatus = 'active' | 'completed' | 'archived';

export type EmploymentType =
  | 'full-time'
  | 'part-time'
  | 'contract'
  | 'freelance'
  | 'internship';

export type SettingValueType = 'string' | 'number' | 'boolean' | 'json';

export const SKILL_LEVELS = [
  'beginner',
  'intermediate',
  'advanced',
  'expert',
] as const;

export type SkillLevel = (typeof SKILL_LEVELS)[number];

export const SKILL_CATEGORIES = [
  'Frontend',
  'Backend',
  'Database',
  'Cloud',
  'Architecture',
  'DevOps',
  'Testing',
  'Tools',
  'Other',
] as const;

export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

export interface Profile {
  readonly id: string;
  readonly name: string;
  readonly title: string;
  readonly heroHeadline: string;
  readonly subtitle: string;
  readonly valueProposition: string;
  readonly summary: string;
  readonly yearsExperience: number;
  readonly location: string;
  readonly timezone: string;
  readonly availability: string;
  readonly currentCompany: string;
  readonly currentRole: string;
  readonly resumeUrl: string;
  readonly profileImage: string | null;
  readonly coverImage: string | null;
  /** Short first-person introduction shown at the top of About. */
  readonly introduction: string;
  readonly coreExpertise: readonly string[];
  readonly careerHighlights: readonly string[];
  readonly technologies: readonly string[];
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export interface Experience {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly location: string | null;
  readonly employmentType: EmploymentType;
  readonly companyLogo: string | null;
  readonly technologies: readonly string[];
  readonly startDate: Date;
  readonly endDate: Date | null;
  readonly current: boolean;
  readonly summary: string;
  readonly achievements: readonly string[];
  readonly displayOrder: number;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly slug: string;
  readonly description: string;
  readonly problem: string;
  readonly solution: string;
  readonly businessImpact: string;
  readonly architecture: string | null;
  readonly role: string | null;
  readonly teamSize: number | null;
  readonly duration: string | null;
  readonly repositoryUrl: string | null;
  readonly demoUrl: string | null;
  readonly thumbnail: string | null;
  readonly gallery: readonly string[];
  readonly techStack: readonly string[];
  /** Key contributions, one line each, shown on the project card. */
  readonly highlights: readonly string[];
  readonly status: ProjectStatus;
  readonly featured: boolean;
  readonly featuredOrder: number | null;
  readonly published: boolean;
  readonly displayOrder: number;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export interface Skill {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly category: SkillCategory;
  readonly description: string | null;
  readonly level: SkillLevel;
  readonly featured: boolean;
  readonly featuredOrder: number | null;
  readonly published: boolean;
  readonly displayOrder: number;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export interface Contact {
  readonly id: string;
  readonly email: string;
  readonly github: string;
  readonly linkedin: string;
  readonly website: string | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export interface Setting {
  readonly id: string;
  readonly key: string;
  readonly value: string;
  readonly type: SettingValueType;
  readonly group: string;
  readonly description: string | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export interface User {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly emailVerified: boolean;
  readonly image: string | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}
