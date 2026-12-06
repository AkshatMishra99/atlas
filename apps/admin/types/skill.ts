/**
 * Serializable Skill view for the admin UI.
 * Dates are ISO strings — Prisma/domain types never reach the client.
 */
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

export const SKILL_LEVEL_LABELS: Record<SkillLevel, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
  expert: 'Expert',
};

export interface SkillRecord {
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
  readonly createdAt: string;
  readonly updatedAt: string;
}
