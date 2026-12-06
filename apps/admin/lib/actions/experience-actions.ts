'use server';

import {
  experienceApplicationService,
  type CreateExperienceInput,
  type Experience,
  type UpdateExperienceInput,
} from '@atlas/database';

import type { ExperienceRecord } from '../../types/experience';
import {
  createExperienceSchema,
  deleteExperienceSchema,
  getExperienceSchema,
  getExperiencesSchema,
  updateExperienceSchema,
  type CreateExperienceFormInput,
  type UpdateExperienceFormInput,
} from '../validation/experience';
import { createAction, createMutationAction } from './create-action';

function toIsoDate(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseIsoDate(value: string): Date {
  return new Date(`${value}T00:00:00.000Z`);
}

function toExperienceRecord(experience: Experience): ExperienceRecord {
  return {
    id: experience.id,
    company: experience.company,
    role: experience.role,
    location: experience.location,
    employmentType: experience.employmentType,
    companyLogo: experience.companyLogo,
    technologies: [...experience.technologies],
    startDate: toIsoDate(experience.startDate),
    endDate: experience.endDate ? toIsoDate(experience.endDate) : null,
    current: experience.current,
    summary: experience.summary,
    achievements: [...experience.achievements],
    displayOrder: experience.displayOrder,
    createdAt: experience.createdAt.toISOString(),
    updatedAt: experience.updatedAt.toISOString(),
  };
}

function toExperienceWriteInput(
  input: CreateExperienceFormInput | UpdateExperienceFormInput,
): CreateExperienceInput {
  return {
    company: input.company,
    role: input.role,
    location: input.location,
    employmentType: input.employmentType,
    companyLogo: input.companyLogo,
    technologies: input.technologies,
    startDate: parseIsoDate(input.startDate),
    endDate:
      input.current || input.endDate === null
        ? null
        : parseIsoDate(input.endDate),
    current: input.current,
    summary: input.summary,
    achievements: input.achievements,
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
 * Loads all Experience records in deterministic display order.
 */
export const getExperiences = createAction(
  getExperiencesSchema,
  async (): Promise<readonly ExperienceRecord[]> => {
    const experiences = await experienceApplicationService.getAll();
    return experiences.map(toExperienceRecord);
  },
);

/**
 * Loads a single Experience record by id.
 */
export const getExperience = createAction(
  getExperienceSchema,
  async (input): Promise<ExperienceRecord> => {
    const experience = await experienceApplicationService.getById(input.id);

    if (!experience) {
      throw createCodedError('NOT_FOUND', 'Experience not found.');
    }

    return toExperienceRecord(experience);
  },
);

/**
 * Creates a new Experience record.
 */
export const createExperience = createMutationAction(
  createExperienceSchema,
  async (input): Promise<ExperienceRecord> => {
    const created = await experienceApplicationService.create(
      toExperienceWriteInput(input),
    );

    return toExperienceRecord(created);
  },
);

/**
 * Updates an existing Experience record.
 */
export const updateExperience = createMutationAction(
  updateExperienceSchema,
  async (input): Promise<ExperienceRecord> => {
    const existing = await experienceApplicationService.getById(input.id);

    if (!existing) {
      throw createCodedError('NOT_FOUND', 'Experience not found.');
    }

    const updateInput: UpdateExperienceInput = toExperienceWriteInput(input);
    const updated = await experienceApplicationService.update(
      input.id,
      updateInput,
    );

    return toExperienceRecord(updated);
  },
);

/**
 * Deletes an Experience record after existence is confirmed.
 */
export const deleteExperience = createMutationAction(
  deleteExperienceSchema,
  async (input): Promise<{ readonly id: string }> => {
    const existing = await experienceApplicationService.getById(input.id);

    if (!existing) {
      throw createCodedError('NOT_FOUND', 'Experience not found.');
    }

    await experienceApplicationService.delete(input.id);

    return { id: input.id };
  },
);
