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
    id: 'restaurant-management',
    name: 'Restaurant Management System',
    description:
      'Complex B2B web application for multi-location restaurant chains across the US and Canada, covering operations, reporting, and franchise management.',
    technologies: ['React', 'Material UI', 'TypeScript', 'Redux', 'REST APIs'],
    contributions: [
      'Built responsive, accessible UI components for franchise operators.',
      'Implemented data-heavy dashboards and workflow screens with Material UI.',
      'Collaborated with backend teams to integrate REST APIs for real-time operations data.',
    ],
    status: 'completed',
  },
  {
    id: 'employee-scheduler',
    name: 'Employee Scheduler',
    description:
      'Workforce scheduling SaaS module enabling managers to plan shifts, manage availability, and coordinate teams across locations.',
    technologies: [
      'React',
      'AWS Amplify',
      'GraphQL',
      'DynamoDB',
      'TypeScript',
    ],
    contributions: [
      'Developed scheduling interfaces with drag-and-drop shift management.',
      'Integrated GraphQL APIs backed by DynamoDB for real-time schedule updates.',
      'Optimized rendering for large team rosters across multiple locations.',
    ],
    status: 'completed',
  },
  {
    id: 'byod-platform',
    name: 'BYOD Platform',
    description:
      'Bring-your-own-device enterprise platform for secure device registration, policy enforcement, and employee self-service management.',
    technologies: ['React', 'Node.js', 'TypeScript', 'AWS', 'PostgreSQL'],
    contributions: [
      'Built device enrollment and policy configuration workflows.',
      'Implemented role-based access control for IT administrators and employees.',
      'Designed API contracts for device status sync and compliance reporting.',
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
    githubUrl: 'https://github.com/akshatmishra/atlas',
    links: [
      { label: 'Source', href: 'https://github.com/akshatmishra/atlas' },
    ],
  },
];
