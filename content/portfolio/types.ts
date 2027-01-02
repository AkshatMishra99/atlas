export interface SocialLink {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

export interface PortfolioProfile {
  readonly name: string;
  readonly title: string;
  readonly valueProposition: string;
  readonly introduction: string;
  readonly careerSummary: string;
  readonly yearsOfExperience: string;
  readonly location: string;
  readonly currentEmployer: string;
  readonly coreExpertise: readonly string[];
  readonly careerHighlights: readonly string[];
  readonly technologies: readonly string[];
  readonly socialLinks: readonly SocialLink[];
  /** Portrait shown in the hero; initials stand in when absent. */
  readonly avatarUrl?: string;
}

export interface ExperienceEntry {
  readonly id: string;
  readonly company: string;
  readonly position: string;
  readonly duration: string;
  readonly description: string;
  readonly techStack: readonly string[];
  readonly achievements: readonly string[];
  /** Company logo; the company's initials stand in when absent. */
  readonly companyLogo?: string;
}

export type ProjectStatus = 'active' | 'completed' | 'archived';

export interface ProjectLink {
  readonly label: string;
  readonly href: string;
}

export interface ProjectEntry {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly contributions: readonly string[];
  /** Screenshot or cover image from admin, shown at the top of the project card. */
  readonly thumbnail?: string;
  readonly status: ProjectStatus;
  readonly githubUrl?: string;
  readonly demoUrl?: string;
  readonly links?: readonly ProjectLink[];
}

export interface SkillCategory {
  readonly id: string;
  readonly name: string;
  readonly skills: readonly string[];
}

export interface ContactInfo {
  readonly email: string;
  readonly linkedin: string;
  readonly github: string;
  readonly resumeUrl: string;
}

export interface NavItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

export interface PortfolioContent {
  readonly profile: PortfolioProfile;
  readonly experience: readonly ExperienceEntry[];
  readonly projects: readonly ProjectEntry[];
  readonly skills: readonly SkillCategory[];
  readonly contact: ContactInfo;
  readonly navigation: readonly NavItem[];
}
