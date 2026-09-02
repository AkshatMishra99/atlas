import { describe, expect, it } from 'vitest';

import {
  createProjectSchema,
  deleteProjectSchema,
  getProjectSchema,
  getProjectsSchema,
  updateProjectSchema,
} from '../project';

const validCreateInput = {
  title: 'Atlas Platform',
  slug: 'atlas-platform',
  description: 'A production engineering platform.',
  problem: 'Portfolio content was static and hard to update.',
  solution: 'A database-backed CMS for professional content.',
  businessImpact: 'Faster content updates without code changes.',
  architecture: 'Next.js admin over Prisma and PostgreSQL.',
  role: 'Principal Engineer',
  teamSize: 1,
  duration: '12 weeks',
  repositoryUrl: 'https://github.com/example/atlas',
  demoUrl: 'https://atlas.example.com',
  thumbnail: '/projects/atlas.png',
  techStack: 'TypeScript, Next.js, PostgreSQL',
  status: 'active',
  featured: true,
  featuredOrder: 1,
  published: true,
  displayOrder: 0,
};

describe('getProjectsSchema', () => {
  it('accepts an empty object', () => {
    expect(getProjectsSchema.safeParse({}).success).toBe(true);
  });
});

describe('getProjectSchema', () => {
  it('accepts a UUID id', () => {
    expect(
      getProjectSchema.safeParse({
        id: '11111111-1111-4111-8111-111111111111',
      }).success,
    ).toBe(true);
  });

  it('rejects an invalid id', () => {
    expect(getProjectSchema.safeParse({ id: 'not-a-uuid' }).success).toBe(false);
  });
});

describe('deleteProjectSchema', () => {
  it('requires a UUID id', () => {
    expect(deleteProjectSchema.safeParse({ id: '' }).success).toBe(false);
  });
});

describe('createProjectSchema', () => {
  it('accepts a valid featured project payload', () => {
    const parsed = createProjectSchema.parse(validCreateInput);

    expect(parsed.title).toBe('Atlas Platform');
    expect(parsed.slug).toBe('atlas-platform');
    expect(parsed.featured).toBe(true);
    expect(parsed.featuredOrder).toBe(1);
    expect(parsed.techStack).toEqual(['TypeScript', 'Next.js', 'PostgreSQL']);
    expect(parsed.teamSize).toBe(1);
    expect(parsed.architecture).toBe(
      'Next.js admin over Prisma and PostgreSQL.',
    );
  });

  it('accepts a non-featured project with an empty featured order', () => {
    const parsed = createProjectSchema.parse({
      ...validCreateInput,
      featured: false,
      featuredOrder: '',
    });

    expect(parsed.featured).toBe(false);
    expect(parsed.featuredOrder).toBeNull();
  });

  it('normalizes empty optional fields to null', () => {
    const parsed = createProjectSchema.parse({
      ...validCreateInput,
      architecture: '',
      role: '',
      teamSize: '',
      duration: '',
      repositoryUrl: '',
      demoUrl: '',
      thumbnail: '',
      featured: false,
      featuredOrder: '',
    });

    expect(parsed.architecture).toBeNull();
    expect(parsed.role).toBeNull();
    expect(parsed.teamSize).toBeNull();
    expect(parsed.duration).toBeNull();
    expect(parsed.repositoryUrl).toBeNull();
    expect(parsed.demoUrl).toBeNull();
    expect(parsed.thumbnail).toBeNull();
  });

  it('returns field errors for missing required fields', () => {
    const result = createProjectSchema.safeParse({
      ...validCreateInput,
      title: '',
      slug: '',
      description: '',
      problem: '',
      solution: '',
      businessImpact: '',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('title');
      expect(paths).toContain('slug');
      expect(paths).toContain('description');
      expect(paths).toContain('problem');
      expect(paths).toContain('solution');
      expect(paths).toContain('businessImpact');
    }
  });

  it('rejects an invalid slug', () => {
    const result = createProjectSchema.safeParse({
      ...validCreateInput,
      slug: 'Not A Slug',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('slug');
    }
  });

  it('rejects a featured order when the project is not featured', () => {
    const result = createProjectSchema.safeParse({
      ...validCreateInput,
      featured: false,
      featuredOrder: 2,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('featuredOrder');
    }
  });

  it('rejects an invalid status', () => {
    const result = createProjectSchema.safeParse({
      ...validCreateInput,
      status: 'draft',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('status');
    }
  });

  it('rejects invalid repository URLs', () => {
    const result = createProjectSchema.safeParse({
      ...validCreateInput,
      repositoryUrl: 'not-a-url',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('repositoryUrl');
    }
  });

  it('rejects a team size below 1', () => {
    const result = createProjectSchema.safeParse({
      ...validCreateInput,
      teamSize: 0,
    });

    expect(result.success).toBe(false);
  });

  it('rejects a negative display order', () => {
    const result = createProjectSchema.safeParse({
      ...validCreateInput,
      displayOrder: -1,
    });

    expect(result.success).toBe(false);
  });

  it('rejects a description that exceeds the length limit', () => {
    const result = createProjectSchema.safeParse({
      ...validCreateInput,
      description: 'a'.repeat(5001),
    });

    expect(result.success).toBe(false);
  });
});

describe('updateProjectSchema', () => {
  it('accepts a valid update payload', () => {
    const parsed = updateProjectSchema.parse({
      ...validCreateInput,
      id: '11111111-1111-4111-8111-111111111111',
      displayOrder: 2,
    });

    expect(parsed.id).toBe('11111111-1111-4111-8111-111111111111');
    expect(parsed.displayOrder).toBe(2);
  });

  it('rejects invalid UUID ids', () => {
    const result = updateProjectSchema.safeParse({
      ...validCreateInput,
      id: 'not-a-uuid',
    });

    expect(result.success).toBe(false);
  });
});
