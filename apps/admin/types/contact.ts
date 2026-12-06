/**
 * Serializable Contact view for the admin UI.
 * `id` is null until the first save creates the single contact record.
 */
export interface ContactRecord {
  readonly id: string | null;
  readonly email: string;
  readonly github: string;
  readonly linkedin: string;
  readonly website: string | null;
  readonly updatedAt: string | null;
}
