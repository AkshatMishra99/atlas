import { describe, expect, it } from 'vitest';

import {
  getProfileSchema,
  optionalResourceUrlSchema,
  resourceUrlSchema,
  updateProfileSchema,
} from '../profile';

describe('resourceUrlSchema', () => {
  it('accepts absolute https URLs', () => {
    expect(resourceUrlSchema.parse('https://example.com/resume.pdf')).toBe(
      'https://example.com/resume.pdf',
    );
  });

  it('accepts site-relative paths', () => {
    expect(resourceUrlSchema.parse('/resume.pdf')).toBe('/resume.pdf');
  });

  it('rejects invalid values', () => {
    expect(resourceUrlSchema.safeParse('not-a-url').success).toBe(false);
  });
});

describe('optionalResourceUrlSchema', () => {
  it('transforms empty string to null', () => {
    expect(optionalResourceUrlSchema.parse('')).toBeNull();
  });

  it('preserves valid URLs', () => {
    expect(
      optionalResourceUrlSchema.parse('https://cdn.example.com/avatar.png'),
    ).toBe('https://cdn.example.com/avatar.png');
  });
});

describe('getProfileSchema', () => {
  it('accepts an empty object', () => {
    expect(getProfileSchema.safeParse({}).success).toBe(true);
  });
});

describe('updateProfileSchema', () => {
  const validInput = {
    id: '11111111-1111-4111-8111-111111111111',
    name: 'Akshat Mishra',
    title: 'Senior Software Engineer',
    valueProposition: 'Builds production platforms.',
    summary: 'Experienced full-stack engineer.',
    location: 'Chandigarh, India',
    resumeUrl: '/resume.pdf',
    profileImage: null,
  };

  it('accepts a valid profile update payload', () => {
    const parsed = updateProfileSchema.parse(validInput);

    expect(parsed.name).toBe('Akshat Mishra');
    expect(parsed.profileImage).toBeNull();
  });

  it('returns field errors for missing required fields', () => {
    const result = updateProfileSchema.safeParse({
      ...validInput,
      name: '',
      resumeUrl: 'invalid',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join('.'));
      expect(paths).toContain('name');
      expect(paths).toContain('resumeUrl');
    }
  });

  it('rejects invalid UUID ids', () => {
    const result = updateProfileSchema.safeParse({
      ...validInput,
      id: 'not-a-uuid',
    });

    expect(result.success).toBe(false);
  });
});
