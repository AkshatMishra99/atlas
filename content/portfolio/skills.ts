import type { SkillCategory } from './types';

export const skills: readonly SkillCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend',
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'Redux',
      'Material UI',
      'Tailwind CSS',
      'HTML/CSS',
      'Accessibility',
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    skills: [
      'Node.js',
      'NestJS',
      'Express',
      'GraphQL',
      'REST APIs',
      'Authentication',
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud',
    skills: ['AWS', 'AWS Amplify', 'Lambda', 'S3', 'CloudFront', 'IAM'],
  },
  {
    id: 'databases',
    name: 'Databases',
    skills: ['DynamoDB', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    id: 'devops',
    name: 'DevOps',
    skills: ['Docker', 'CI/CD', 'GitHub Actions', 'Monitoring', 'Terraform'],
  },
  {
    id: 'architecture',
    name: 'Architecture',
    skills: [
      'SaaS Platforms',
      'Microservices',
      'Component-Driven Design',
      'System Design',
      'API Design',
    ],
  },
  {
    id: 'tools',
    name: 'Tools',
    skills: ['Git', 'FusionAuth', 'Jest', 'Vitest', 'Figma', 'Storybook'],
  },
];
