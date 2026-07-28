export interface AdminNavItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly description?: string;
}

export const adminNavItems: readonly AdminNavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    href: '/dashboard',
    description: 'Platform overview and summary metrics.',
  },
  {
    id: 'profile',
    label: 'Profile',
    href: '/dashboard/profile',
    description: 'Manage portfolio profile content.',
  },
  {
    id: 'experience',
    label: 'Experience',
    href: '/dashboard/experience',
    description: 'Manage professional experience entries.',
  },
  {
    id: 'projects',
    label: 'Projects',
    href: '/dashboard/projects',
    description: 'Manage portfolio projects.',
  },
  {
    id: 'skills',
    label: 'Skills',
    href: '/dashboard/skills',
    description: 'Manage skills and categories.',
  },
  {
    id: 'media',
    label: 'Media',
    href: '/dashboard/media',
    description: 'Manage media assets.',
  },
  {
    id: 'blog',
    label: 'Blog',
    href: '/dashboard/blog',
    description: 'Manage blog posts.',
  },
  {
    id: 'settings',
    label: 'Settings',
    href: '/dashboard/settings',
    description: 'Configure platform settings.',
  },
] as const;

export const dashboardNavItem = adminNavItems[0];

export function getAdminNavItemBySegment(
  segment: string | undefined,
): AdminNavItem | undefined {
  if (!segment) {
    return dashboardNavItem;
  }

  return adminNavItems.find((item) => item.id === segment);
}
