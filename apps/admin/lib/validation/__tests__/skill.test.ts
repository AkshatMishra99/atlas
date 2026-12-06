import { describe, expect, it } from 'vitest';

import { SKILL_CATEGORIES, SKILL_LEVELS } from '../../../types/skill';
import {
  createSkillSchema,
  deleteSkillSchema,
  getSkillSchema,
  getSkillsSchema,
  reorderSkillSchema,
  updateSkillSchema,
} from '../skill';

const validCreateInput = {
  name: 'TypeScript',
  slug: 'typescript',
  category: 'Frontend',
  description: 'Typed superset of JavaScript.',
  level: 'advanced',
  featured: false,
  featuredOrder: null,
  published: true,
  displayOrder: 0,
};

describe('getSkillsSchema', () => {
  it('accepts an empty object', () => {
    expect(getSkillsSchema.safeParse({}).success).toBe(true);
  });
});

describe('getSkillSchema', () => {
  it('accepts a UUID id', () => {
    expect(
      getSkillSchema.safeParse({
        id: '11111111-1111-4111-8111-111111111111',
      }).success,
    ).toBe(true);
  });

  it('rejects an invalid id', () => {
    expect(getSkillSchema.safeParse({ id: 'not-a-uuid' }).success).toBe(false);
  });
});

describe('deleteSkillSchema', () => {
  it('requires a UUID id', () => {
    expect(deleteSkillSchema.safeParse({ id: '' }).success).toBe(false);
  });
});

describe('reorderSkillSchema', () => {
  it('accepts a non-negative display order', () => {
    const parsed = reorderSkillSchema.parse({
      id: '11111111-1111-4111-8111-111111111111',
      displayOrder: 2,
    });

    expect(parsed.displayOrder).toBe(2);
  });

  it('rejects a negative display order', () => {
    expect(
      reorderSkillSchema.safeParse({
        id: '11111111-1111-4111-8111-111111111111',
        displayOrder: -1,
      }).success,
    ).toBe(false);
  });
});

describe('createSkillSchema', () => {
  it('accepts a minimal valid skill', () => {
    const parsed = createSkillSchema.parse({
      name: 'React',
      slug: 'react',
      category: 'Frontend',
      description: '',
      level: 'beginner',
      featured: false,
      featuredOrder: '',
      published: true,
      displayOrder: 0,
    });

    expect(parsed.name).toBe('React');
    expect(parsed.slug).toBe('react');
    expect(parsed.description).toBeNull();
    expect(parsed.featured).toBe(false);
    expect(parsed.featuredOrder).toBeNull();
  });

  it('accepts a fully populated skill', () => {
    const parsed = createSkillSchema.parse(validCreateInput);

    expect(parsed.name).toBe('TypeScript');
    expect(parsed.description).toBe('Typed superset of JavaScript.');
    expect(parsed.level).toBe('advanced');
    expect(parsed.published).toBe(true);
  });

  it.each(SKILL_CATEGORIES)('accepts category %s', (category) => {
    const parsed = createSkillSchema.parse({
      ...validCreateInput,
      category,
    });

    expect(parsed.category).toBe(category);
  });

  it.each(SKILL_LEVELS)('accepts level %s', (level) => {
    const parsed = createSkillSchema.parse({
      ...validCreateInput,
      level,
    });

    expect(parsed.level).toBe(level);
  });

  it('accepts a featured skill with order 0', () => {
    const parsed = createSkillSchema.parse({
      ...validCreateInput,
      featured: true,
      featuredOrder: 0,
    });

    expect(parsed.featured).toBe(true);
    expect(parsed.featuredOrder).toBe(0);
  });

  it('accepts a non-featured skill without featured order', () => {
    const parsed = createSkillSchema.parse({
      ...validCreateInput,
      featured: false,
      featuredOrder: null,
    });

    expect(parsed.featured).toBe(false);
    expect(parsed.featuredOrder).toBeNull();
  });

  it('rejects an empty name', () => {
    const result = createSkillSchema.safeParse({
      ...validCreateInput,
      name: '   ',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('name');
    }
  });

  it('rejects an invalid slug', () => {
    const result = createSkillSchema.safeParse({
      ...validCreateInput,
      slug: 'Node.js',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('slug');
    }
  });

  it('rejects an invalid category', () => {
    const result = createSkillSchema.safeParse({
      ...validCreateInput,
      category: 'Astrology',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('category');
    }
  });

  it('rejects an invalid level', () => {
    const result = createSkillSchema.safeParse({
      ...validCreateInput,
      level: 'master',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('level');
    }
  });

  it('rejects a negative display order', () => {
    const result = createSkillSchema.safeParse({
      ...validCreateInput,
      displayOrder: -1,
    });

    expect(result.success).toBe(false);
  });

  it('rejects a negative featured order', () => {
    const result = createSkillSchema.safeParse({
      ...validCreateInput,
      featured: true,
      featuredOrder: -1,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('featuredOrder');
    }
  });

  it('rejects a featured skill without featured order', () => {
    const result = createSkillSchema.safeParse({
      ...validCreateInput,
      featured: true,
      featuredOrder: null,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('featuredOrder');
    }
  });

  it('rejects a non-featured skill with featured order', () => {
    const result = createSkillSchema.safeParse({
      ...validCreateInput,
      featured: false,
      featuredOrder: 1,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('featuredOrder');
    }
  });
});

describe('updateSkillSchema', () => {
  it('accepts a valid update payload', () => {
    const parsed = updateSkillSchema.parse({
      ...validCreateInput,
      id: '11111111-1111-4111-8111-111111111111',
      displayOrder: 3,
    });

    expect(parsed.id).toBe('11111111-1111-4111-8111-111111111111');
    expect(parsed.displayOrder).toBe(3);
  });

  it('rejects invalid UUID ids', () => {
    const result = updateSkillSchema.safeParse({
      ...validCreateInput,
      id: 'not-a-uuid',
    });

    expect(result.success).toBe(false);
  });
});
