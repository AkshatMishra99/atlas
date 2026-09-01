import { describe, expect, it } from 'vitest';

import {
  createExperienceSchema,
  deleteExperienceSchema,
  getExperienceSchema,
  getExperiencesSchema,
  updateExperienceSchema,
} from '../experience';

const validCreateInput = {
  company: 'Netsmartz',
  role: 'Senior Software Engineer',
  location: 'Chandigarh, India',
  employmentType: 'full-time',
  companyLogo: null,
  technologies: 'React, TypeScript',
  startDate: '2022-01-01',
  endDate: '',
  current: true,
  summary: 'Building client-facing SaaS platforms.',
  displayOrder: 0,
};

describe('getExperiencesSchema', () => {
  it('accepts an empty object', () => {
    expect(getExperiencesSchema.safeParse({}).success).toBe(true);
  });
});

describe('getExperienceSchema', () => {
  it('accepts a UUID id', () => {
    expect(
      getExperienceSchema.safeParse({
        id: '11111111-1111-4111-8111-111111111111',
      }).success,
    ).toBe(true);
  });

  it('rejects an invalid id', () => {
    expect(getExperienceSchema.safeParse({ id: 'not-a-uuid' }).success).toBe(
      false,
    );
  });
});

describe('deleteExperienceSchema', () => {
  it('requires a UUID id', () => {
    expect(deleteExperienceSchema.safeParse({ id: '' }).success).toBe(false);
  });
});

describe('createExperienceSchema', () => {
  it('accepts a valid current-position payload', () => {
    const parsed = createExperienceSchema.parse(validCreateInput);

    expect(parsed.company).toBe('Netsmartz');
    expect(parsed.current).toBe(true);
    expect(parsed.endDate).toBeNull();
    expect(parsed.technologies).toEqual(['React', 'TypeScript']);
    expect(parsed.location).toBe('Chandigarh, India');
  });

  it('accepts a past role with an end date', () => {
    const parsed = createExperienceSchema.parse({
      ...validCreateInput,
      current: false,
      endDate: '2024-06-30',
    });

    expect(parsed.current).toBe(false);
    expect(parsed.endDate).toBe('2024-06-30');
  });

  it('returns field errors for missing required fields', () => {
    const result = createExperienceSchema.safeParse({
      ...validCreateInput,
      company: '',
      role: '',
      summary: '',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('company');
      expect(paths).toContain('role');
      expect(paths).toContain('summary');
    }
  });

  it('rejects a current position that still has an end date', () => {
    const result = createExperienceSchema.safeParse({
      ...validCreateInput,
      current: true,
      endDate: '2024-01-01',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('endDate');
    }
  });

  it('rejects a past role without an end date', () => {
    const result = createExperienceSchema.safeParse({
      ...validCreateInput,
      current: false,
      endDate: '',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('endDate');
    }
  });

  it('rejects an end date before the start date', () => {
    const result = createExperienceSchema.safeParse({
      ...validCreateInput,
      current: false,
      startDate: '2022-06-01',
      endDate: '2021-01-01',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('startDate');
    }
  });

  it('rejects invalid dates', () => {
    const result = createExperienceSchema.safeParse({
      ...validCreateInput,
      startDate: '2022-13-40',
    });

    expect(result.success).toBe(false);
  });

  it('rejects invalid company logo URLs', () => {
    const result = createExperienceSchema.safeParse({
      ...validCreateInput,
      companyLogo: 'not-a-url',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('companyLogo');
    }
  });

  it('rejects a negative display order', () => {
    const result = createExperienceSchema.safeParse({
      ...validCreateInput,
      displayOrder: -1,
    });

    expect(result.success).toBe(false);
  });

  it('rejects a summary that exceeds the length limit', () => {
    const result = createExperienceSchema.safeParse({
      ...validCreateInput,
      summary: 'a'.repeat(5001),
    });

    expect(result.success).toBe(false);
  });
});

describe('updateExperienceSchema', () => {
  it('accepts a valid update payload', () => {
    const parsed = updateExperienceSchema.parse({
      ...validCreateInput,
      id: '11111111-1111-4111-8111-111111111111',
      displayOrder: 2,
    });

    expect(parsed.id).toBe('11111111-1111-4111-8111-111111111111');
    expect(parsed.displayOrder).toBe(2);
  });

  it('rejects invalid UUID ids', () => {
    const result = updateExperienceSchema.safeParse({
      ...validCreateInput,
      id: 'not-a-uuid',
    });

    expect(result.success).toBe(false);
  });
});
