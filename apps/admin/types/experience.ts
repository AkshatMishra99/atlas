/**
 * Serializable Experience view for the admin UI.
 * Dates are ISO strings — Prisma/domain types never reach the client.
 */
export const EXPERIENCE_EMPLOYMENT_TYPES = [
  'full-time',
  'part-time',
  'contract',
  'freelance',
  'internship',
] as const;

export type ExperienceEmploymentType =
  (typeof EXPERIENCE_EMPLOYMENT_TYPES)[number];

export interface ExperienceRecord {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly location: string | null;
  readonly employmentType: ExperienceEmploymentType;
  readonly companyLogo: string | null;
  readonly technologies: readonly string[];
  readonly startDate: string;
  readonly endDate: string | null;
  readonly current: boolean;
  readonly summary: string;
  readonly achievements: readonly string[];
  readonly displayOrder: number;
  readonly createdAt: string;
  readonly updatedAt: string;
}
