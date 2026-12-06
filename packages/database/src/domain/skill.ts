import type {
  Skill,
  SkillCategory,
  SkillLevel,
} from './entities';
import { SKILL_CATEGORIES, SKILL_LEVELS } from './entities';

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export class SkillDomainError extends Error {
  readonly code = 'VALIDATION' as const;

  constructor(message: string) {
    super(message);
    this.name = 'SkillDomainError';
  }
}

export interface SkillWriteModel {
  readonly name: string;
  readonly slug: string;
  readonly category: SkillCategory;
  readonly description: string | null;
  readonly level: SkillLevel;
  readonly featured: boolean;
  readonly featuredOrder: number | null;
  readonly published: boolean;
  readonly displayOrder: number;
}

function isSkillCategory(value: string): value is SkillCategory {
  return SKILL_CATEGORIES.some((category) => category === value);
}

function isSkillLevel(value: string): value is SkillLevel {
  return SKILL_LEVELS.some((level) => level === value);
}

function assertNonNegativeInteger(value: number, label: string): void {
  if (!Number.isInteger(value) || value < 0) {
    throw new SkillDomainError(`${label} must be a non-negative integer.`);
  }
}

function assertFeaturedState(
  featured: boolean,
  featuredOrder: number | null,
): void {
  if (featured) {
    if (featuredOrder === null) {
      throw new SkillDomainError(
        'Featured skills require a featured order of 0 or greater.',
      );
    }

    assertNonNegativeInteger(featuredOrder, 'Featured order');
    return;
  }

  if (featuredOrder !== null) {
    throw new SkillDomainError(
      'Featured order must be empty unless the skill is featured.',
    );
  }
}

function normalizeWriteModel(input: SkillWriteModel): SkillWriteModel {
  const name = input.name.trim();

  if (name.length === 0) {
    throw new SkillDomainError('Name is required.');
  }

  const slug = input.slug.trim().toLowerCase();

  if (!SLUG_PATTERN.test(slug)) {
    throw new SkillDomainError(
      'Slug must use lowercase letters, numbers, and hyphens.',
    );
  }

  if (!isSkillCategory(input.category)) {
    throw new SkillDomainError('Category must be a supported skill category.');
  }

  if (!isSkillLevel(input.level)) {
    throw new SkillDomainError('Level must be a supported proficiency level.');
  }

  const description = input.description?.trim() ?? '';

  assertFeaturedState(input.featured, input.featuredOrder);
  assertNonNegativeInteger(input.displayOrder, 'Display order');

  return {
    name,
    slug,
    category: input.category,
    description: description.length > 0 ? description : null,
    level: input.level,
    featured: input.featured,
    featuredOrder: input.featuredOrder,
    published: input.published,
    displayOrder: input.displayOrder,
  };
}

/**
 * Skill domain model. Encapsulates create/update/publish/featured/order invariants.
 */
export class SkillEntity {
  private constructor(private readonly state: SkillWriteModel) {}

  static create(input: SkillWriteModel): SkillEntity {
    return new SkillEntity(normalizeWriteModel(input));
  }

  static restore(skill: Skill): SkillEntity {
    return SkillEntity.create({
      name: skill.name,
      slug: skill.slug,
      category: skill.category,
      description: skill.description,
      level: skill.level,
      featured: skill.featured,
      featuredOrder: skill.featuredOrder,
      published: skill.published,
      displayOrder: skill.displayOrder,
    });
  }

  update(
    input: Partial<SkillWriteModel> & {
      readonly name?: string;
      readonly slug?: string;
      readonly category?: SkillCategory;
      readonly description?: string | null;
      readonly level?: SkillLevel;
      readonly featured?: boolean;
      readonly featuredOrder?: number | null;
      readonly published?: boolean;
      readonly displayOrder?: number;
    },
  ): SkillEntity {
    return SkillEntity.create({
      name: input.name ?? this.state.name,
      slug: input.slug ?? this.state.slug,
      category: input.category ?? this.state.category,
      description:
        input.description !== undefined
          ? input.description
          : this.state.description,
      level: input.level ?? this.state.level,
      featured: input.featured ?? this.state.featured,
      featuredOrder:
        input.featuredOrder !== undefined
          ? input.featuredOrder
          : this.state.featuredOrder,
      published: input.published ?? this.state.published,
      displayOrder: input.displayOrder ?? this.state.displayOrder,
    });
  }

  updateDisplayOrder(displayOrder: number): SkillEntity {
    return this.update({ displayOrder });
  }

  updateFeaturedState(
    featured: boolean,
    featuredOrder: number | null,
  ): SkillEntity {
    return this.update({ featured, featuredOrder });
  }

  publish(): SkillEntity {
    return this.update({ published: true });
  }

  unpublish(): SkillEntity {
    return this.update({ published: false });
  }

  toWriteModel(): SkillWriteModel {
    return this.state;
  }
}
