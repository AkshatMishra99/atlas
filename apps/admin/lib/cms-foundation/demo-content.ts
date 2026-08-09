export interface DemoContentRecord {
  readonly id: string;
  readonly title: string;
  readonly slug: string;
  readonly status: 'draft' | 'published' | 'archived';
  readonly updatedAt: string;
}

export const demoContentRecords: readonly DemoContentRecord[] = [
  {
    id: 'demo-1',
    title: 'Platform Architecture Overview',
    slug: 'platform-architecture-overview',
    status: 'published',
    updatedAt: '2026-07-20',
  },
  {
    id: 'demo-2',
    title: 'Design System Foundations',
    slug: 'design-system-foundations',
    status: 'draft',
    updatedAt: '2026-07-18',
  },
  {
    id: 'demo-3',
    title: 'Content Workflow Guidelines',
    slug: 'content-workflow-guidelines',
    status: 'published',
    updatedAt: '2026-07-15',
  },
  {
    id: 'demo-4',
    title: 'Legacy Portfolio Migration',
    slug: 'legacy-portfolio-migration',
    status: 'archived',
    updatedAt: '2026-06-30',
  },
  {
    id: 'demo-5',
    title: 'Accessibility Review Checklist',
    slug: 'accessibility-review-checklist',
    status: 'draft',
    updatedAt: '2026-07-10',
  },
  {
    id: 'demo-6',
    title: 'Performance Budgets',
    slug: 'performance-budgets',
    status: 'published',
    updatedAt: '2026-07-08',
  },
  {
    id: 'demo-7',
    title: 'Media Library Standards',
    slug: 'media-library-standards',
    status: 'draft',
    updatedAt: '2026-07-05',
  },
  {
    id: 'demo-8',
    title: 'Release Notes Template',
    slug: 'release-notes-template',
    status: 'archived',
    updatedAt: '2026-06-12',
  },
] as const;

export const demoStatusOptions = [
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
  { value: 'archived', label: 'Archived' },
] as const;

export const demoSortOptions = [
  { value: 'title', label: 'Title' },
  { value: 'updatedAt', label: 'Last updated' },
  { value: 'status', label: 'Status' },
] as const;
