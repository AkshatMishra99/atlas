export interface DashboardSummaryMetric {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly description: string;
}

export const dashboardSummaryMetrics: readonly DashboardSummaryMetric[] = [
  {
    id: 'projects',
    label: 'Projects',
    value: '12',
    description: 'Placeholder until project CRUD is available.',
  },
  {
    id: 'experience',
    label: 'Experience',
    value: '5',
    description: 'Placeholder until experience CRUD is available.',
  },
  {
    id: 'skills',
    label: 'Skills',
    value: '24',
    description: 'Placeholder until skills CRUD is available.',
  },
  {
    id: 'media',
    label: 'Media',
    value: '8',
    description: 'Placeholder until media management is available.',
  },
  {
    id: 'last-updated',
    label: 'Last Updated',
    value: '—',
    description: 'Content sync timestamps will appear here.',
  },
] as const;
