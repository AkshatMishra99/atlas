/**
 * Serializable Profile view for the admin UI.
 * Dates are ISO strings — Prisma/domain types never reach the client.
 */
export interface ProfileRecord {
  readonly id: string;
  readonly name: string;
  readonly title: string;
  readonly valueProposition: string;
  readonly summary: string;
  readonly location: string;
  readonly resumeUrl: string;
  readonly profileImage: string | null;
  readonly introduction: string;
  readonly coreExpertise: readonly string[];
  readonly careerHighlights: readonly string[];
  readonly technologies: readonly string[];
  readonly updatedAt: string;
}
