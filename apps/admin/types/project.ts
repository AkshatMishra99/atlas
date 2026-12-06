/**
 * Serializable Project view for the admin UI.
 * Dates are ISO strings — Prisma/domain types never reach the client.
 */
export const PROJECT_STATUSES = ['active', 'completed', 'archived'] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export interface ProjectRecord {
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
  readonly highlights: readonly string[];
  readonly status: ProjectStatus;
  readonly featured: boolean;
  readonly featuredOrder: number | null;
  readonly published: boolean;
  readonly displayOrder: number;
  readonly createdAt: string;
  readonly updatedAt: string;
}
