export interface DashboardCount {
  readonly total: number;
  /** A short line under the number, e.g. "4 published · 2 drafts". */
  readonly detail: string;
}

export interface DashboardActivityItem {
  readonly id: string;
  readonly kind: 'Profile' | 'Contact' | 'Experience' | 'Project' | 'Skill' | 'Settings';
  readonly label: string;
  readonly href: string;
  readonly updatedAt: string;
}

export interface DashboardAttentionItem {
  readonly id: string;
  readonly message: string;
  readonly href: string;
}

export interface DashboardSummary {
  readonly projects: DashboardCount;
  readonly experience: DashboardCount;
  readonly skills: DashboardCount;
  /** ISO time of the most recent change anywhere, or null with no content yet. */
  readonly lastUpdated: string | null;
  readonly recent: readonly DashboardActivityItem[];
  readonly attention: readonly DashboardAttentionItem[];
}
