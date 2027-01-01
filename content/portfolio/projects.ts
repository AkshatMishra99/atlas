import type { ProjectEntry } from './types';

export const projects: readonly ProjectEntry[] = [
  {
    id: 'belize-nid',
    name: 'Belize National ID System',
    description:
      'National identity platform for the Government of Belize with secure citizen onboarding, authentication, and user management at scale.',
    technologies: ['React', 'FusionAuth', 'TypeScript', 'AWS', 'REST APIs'],
    contributions: [
      'Led frontend development for citizen onboarding workflows.',
      'Integrated FusionAuth for secure authentication and session management.',
      'Successfully onboarded 1,000+ citizens to the national ID platform.',
    ],
    status: 'completed',
  },
  {
    id: 'p2p-cart-profiling',
    name: 'P2P Cart Profiling',
    description:
      'Supply-cart profiling and inventory counting platform for hospitals in a healthcare supply-chain network, covering cart setup, counts, orders, and audit.',
    technologies: [
      'React',
      'Next.js',
      'Redux Toolkit',
      'AWS Amplify',
      'GraphQL',
      'DynamoDB',
      'AWS Lambda',
      'Amazon Cognito',
      'AG Grid',
      'Material UI',
    ],
    contributions: [
      'Built bulk cart-profile import that creates, updates, and deactivates carts and items from tab-separated files.',
      'Cut audit-log GraphQL queries by 80 to 90 percent with batched, concurrency-limited fetching.',
      'Added a global hospital selection that persists across the app through Redux and local storage.',
      'Maintained GraphQL APIs and scheduled Lambda exports for orders and cart reorders.',
    ],
    status: 'active',
  },
  {
    id: 'byod-platform',
    name: 'BYOD Platform',
    description:
      'Workforce and operations platform for multi-location restaurant chains across the US and Canada: scheduling for waiters, cooks, and other roles, plus operations and reporting.',
    technologies: ['React', 'TypeScript', 'Material UI', 'React Query', 'REST APIs'],
    contributions: [
      'Developed scheduling interfaces with drag-and-drop shift management, time-off requests, and shift trades.',
      'Implemented data-heavy dashboards and workflow screens with Material UI.',
      'Built responsive, accessible UI components for franchise operators on desktop and mobile.',
      'Optimized rendering for large team rosters across multiple locations.',
    ],
    status: 'completed',
  },
  {
    id: 'atlas',
    name: 'Atlas Platform',
    description:
      'A documentation-first personal engineering platform combining portfolio, design system, and technical writing in a unified monorepo.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Turborepo'],
    contributions: [
      'Architected a content-driven monorepo with shared design system and layout primitives.',
      'Built accessible portfolio and handbook applications on Next.js App Router.',
      'Established documentation-first engineering workflows and component standards.',
    ],
    status: 'active',
    githubUrl: 'https://github.com/AkshatMishra99/atlas',
    links: [
      { label: 'Source', href: 'https://github.com/AkshatMishra99/atlas' },
    ],
  },
];
