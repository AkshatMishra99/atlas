import type { ExperienceEntry } from './types';

export const experience: readonly ExperienceEntry[] = [
  {
    id: 'netsmartz',
    company: 'Netsmartz',
    position: 'Senior Software Engineer',
    duration: '2022 — Present',
    description:
      'Building client-facing SaaS platforms and enterprise web applications with a focus on performance, security, and scalable frontend architecture for global clients.',
    techStack: [
      'React',
      'TypeScript',
      'GraphQL',
      'AWS Amplify',
      'DynamoDB',
      'FusionAuth',
      'Material UI',
    ],
    achievements: [
      'Developed and maintained the Belize National ID System, onboarding 1,000+ citizens with secure FusionAuth authentication.',
      'Built React frontends integrated with AWS Amplify, DynamoDB, and GraphQL for a multi-tenant SaaS platform.',
      'Delivered the UI for a B2B restaurant management application serving multiple chains across the US and Canada.',
      'Improved application performance and maintainability through component-driven architecture and TypeScript adoption.',
    ],
  },
  {
    id: 'cropsly',
    company: 'Cropsly Solutions',
    position: 'Software Engineer',
    duration: '2019 — 2022',
    description:
      'Full-stack engineer specializing in JavaScript frameworks, building client-facing web applications and secure server-side APIs from prototype to production.',
    techStack: [
      'React',
      'Redux',
      'Node.js',
      'Express',
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'AWS',
      'Docker',
    ],
    achievements: [
      'Developed dynamic React modules with Redux for state management across multiple client projects.',
      'Built tested, localized REST APIs with route protection and authentication on the server side.',
      'Worked across MySQL, PostgreSQL, and MongoDB to model data and optimize query performance.',
      'Collaborated closely with product and design teams to ship responsive web experiences on schedule.',
    ],
  },
];
