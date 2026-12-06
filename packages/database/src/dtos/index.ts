import type {
  EmploymentType,
  ProjectStatus,
  SettingValueType,
  SkillCategory,
  SkillLevel,
} from '../domain/entities';

export interface CreateProfileInput {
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
  readonly profileImage?: string | null;
  readonly coverImage?: string | null;
  readonly introduction?: string;
  readonly coreExpertise?: readonly string[];
  readonly careerHighlights?: readonly string[];
  readonly technologies?: readonly string[];
}

export interface UpdateProfileInput {
  readonly name?: string;
  readonly title?: string;
  readonly heroHeadline?: string;
  readonly subtitle?: string;
  readonly valueProposition?: string;
  readonly summary?: string;
  readonly yearsExperience?: number;
  readonly location?: string;
  readonly timezone?: string;
  readonly availability?: string;
  readonly currentCompany?: string;
  readonly currentRole?: string;
  readonly resumeUrl?: string;
  readonly profileImage?: string | null;
  readonly coverImage?: string | null;
  readonly introduction?: string;
  readonly coreExpertise?: readonly string[];
  readonly careerHighlights?: readonly string[];
  readonly technologies?: readonly string[];
}

export interface CreateExperienceInput {
  readonly company: string;
  readonly role: string;
  readonly location?: string | null;
  readonly employmentType: EmploymentType;
  readonly companyLogo?: string | null;
  readonly technologies?: readonly string[];
  readonly startDate: Date;
  readonly endDate?: Date | null;
  readonly current?: boolean;
  readonly summary: string;
  readonly achievements?: readonly string[];
  readonly displayOrder?: number;
}

export interface UpdateExperienceInput {
  readonly company?: string;
  readonly role?: string;
  readonly location?: string | null;
  readonly employmentType?: EmploymentType;
  readonly companyLogo?: string | null;
  readonly technologies?: readonly string[];
  readonly startDate?: Date;
  readonly endDate?: Date | null;
  readonly current?: boolean;
  readonly summary?: string;
  readonly achievements?: readonly string[];
  readonly displayOrder?: number;
}

export interface CreateProjectInput {
  readonly title: string;
  readonly slug?: string;
  readonly description: string;
  readonly problem: string;
  readonly solution: string;
  readonly businessImpact: string;
  readonly architecture?: string | null;
  readonly role?: string | null;
  readonly teamSize?: number | null;
  readonly duration?: string | null;
  readonly repositoryUrl?: string | null;
  readonly demoUrl?: string | null;
  readonly thumbnail?: string | null;
  readonly gallery?: readonly string[];
  readonly techStack?: readonly string[];
  readonly highlights?: readonly string[];
  readonly status?: ProjectStatus;
  readonly featured?: boolean;
  readonly featuredOrder?: number | null;
  readonly published?: boolean;
  readonly displayOrder?: number;
}

export interface UpdateProjectInput {
  readonly title?: string;
  readonly slug?: string;
  readonly description?: string;
  readonly problem?: string;
  readonly solution?: string;
  readonly businessImpact?: string;
  readonly architecture?: string | null;
  readonly role?: string | null;
  readonly teamSize?: number | null;
  readonly duration?: string | null;
  readonly repositoryUrl?: string | null;
  readonly demoUrl?: string | null;
  readonly thumbnail?: string | null;
  readonly gallery?: readonly string[];
  readonly techStack?: readonly string[];
  readonly highlights?: readonly string[];
  readonly status?: ProjectStatus;
  readonly featured?: boolean;
  readonly featuredOrder?: number | null;
  readonly published?: boolean;
  readonly displayOrder?: number;
}

export interface CreateSkillInput {
  readonly name: string;
  readonly slug?: string;
  readonly category: SkillCategory;
  readonly description?: string | null;
  readonly level: SkillLevel;
  readonly featured?: boolean;
  readonly featuredOrder?: number | null;
  readonly published?: boolean;
  readonly displayOrder?: number;
}

export interface UpdateSkillInput {
  readonly name?: string;
  readonly slug?: string;
  readonly category?: SkillCategory;
  readonly description?: string | null;
  readonly level?: SkillLevel;
  readonly featured?: boolean;
  readonly featuredOrder?: number | null;
  readonly published?: boolean;
  readonly displayOrder?: number;
}

export interface CreateContactInput {
  readonly email: string;
  readonly github: string;
  readonly linkedin: string;
  readonly website?: string | null;
}

export interface UpdateContactInput {
  readonly email?: string;
  readonly github?: string;
  readonly linkedin?: string;
  readonly website?: string | null;
}

export interface CreateSettingInput {
  readonly key: string;
  readonly value: string;
  readonly type?: SettingValueType;
  readonly group?: string;
  readonly description?: string | null;
}

export interface UpdateSettingInput {
  readonly key?: string;
  readonly value?: string;
  readonly type?: SettingValueType;
  readonly group?: string;
  readonly description?: string | null;
}
