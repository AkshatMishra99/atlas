'use server';

import {
  skillApplicationService,
  type CreateSkillInput,
  type Skill,
  type UpdateSkillInput,
} from '@atlas/database';

import type { SkillRecord } from '../../types/skill';
import {
  createSkillSchema,
  deleteSkillSchema,
  getSkillSchema,
  getSkillsSchema,
  reorderSkillSchema,
  updateSkillSchema,
  type CreateSkillFormInput,
  type UpdateSkillFormInput,
} from '../validation/skill';
import { createAction, createMutationAction } from './create-action';

function toSkillRecord(skill: Skill): SkillRecord {
  return {
    id: skill.id,
    name: skill.name,
    slug: skill.slug,
    category: skill.category,
    description: skill.description,
    level: skill.level,
    featured: skill.featured,
    featuredOrder: skill.featuredOrder,
    published: skill.published,
    displayOrder: skill.displayOrder,
    createdAt: skill.createdAt.toISOString(),
    updatedAt: skill.updatedAt.toISOString(),
  };
}

function toSkillWriteInput(
  input: CreateSkillFormInput | UpdateSkillFormInput,
): CreateSkillInput {
  return {
    name: input.name,
    slug: input.slug,
    category: input.category,
    description: input.description,
    level: input.level,
    featured: input.featured,
    featuredOrder: input.featuredOrder,
    published: input.published,
    displayOrder: input.displayOrder,
  };
}

function createCodedError(
  code: 'NOT_FOUND' | 'INTERNAL',
  message: string,
): Error & { readonly code: 'NOT_FOUND' | 'INTERNAL' } {
  const error = new Error(message) as Error & {
    code: 'NOT_FOUND' | 'INTERNAL';
  };
  error.code = code;
  return error;
}

/**
 * Loads all Skill records in deterministic display order.
 */
export const getSkills = createAction(
  getSkillsSchema,
  async (): Promise<readonly SkillRecord[]> => {
    const skills = await skillApplicationService.getAll();
    return skills.map(toSkillRecord);
  },
);

/**
 * Loads a single Skill record by id.
 */
export const getSkill = createAction(
  getSkillSchema,
  async (input): Promise<SkillRecord> => {
    const skill = await skillApplicationService.getById(input.id);

    if (!skill) {
      throw createCodedError('NOT_FOUND', 'Skill not found.');
    }

    return toSkillRecord(skill);
  },
);

/**
 * Creates a new Skill record.
 */
export const createSkill = createMutationAction(
  createSkillSchema,
  async (input): Promise<SkillRecord> => {
    const created = await skillApplicationService.create(toSkillWriteInput(input));
    return toSkillRecord(created);
  },
);

/**
 * Updates an existing Skill record.
 */
export const updateSkill = createMutationAction(
  updateSkillSchema,
  async (input): Promise<SkillRecord> => {
    const existing = await skillApplicationService.getById(input.id);

    if (!existing) {
      throw createCodedError('NOT_FOUND', 'Skill not found.');
    }

    const updateInput: UpdateSkillInput = toSkillWriteInput(input);
    const updated = await skillApplicationService.update(input.id, updateInput);

    return toSkillRecord(updated);
  },
);

/**
 * Updates a skill's display order.
 */
export const reorderSkill = createMutationAction(
  reorderSkillSchema,
  async (input): Promise<SkillRecord> => {
    const existing = await skillApplicationService.getById(input.id);

    if (!existing) {
      throw createCodedError('NOT_FOUND', 'Skill not found.');
    }

    const updated = await skillApplicationService.reorder(
      input.id,
      input.displayOrder,
    );

    return toSkillRecord(updated);
  },
);

/**
 * Deletes a Skill record after existence is confirmed.
 */
export const deleteSkill = createMutationAction(
  deleteSkillSchema,
  async (input): Promise<{ readonly id: string }> => {
    const existing = await skillApplicationService.getById(input.id);

    if (!existing) {
      throw createCodedError('NOT_FOUND', 'Skill not found.');
    }

    await skillApplicationService.delete(input.id);

    return { id: input.id };
  },
);
