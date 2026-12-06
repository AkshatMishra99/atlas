'use server';

import {
  profileApplicationService,
  type Profile,
  type UpdateProfileInput,
} from '@atlas/database';

import type { ProfileRecord } from '../../types/profile';
import { getProfileSchema, updateProfileSchema } from '../validation/profile';
import { createAction, createMutationAction } from './create-action';

function toProfileRecord(profile: Profile): ProfileRecord {
  return {
    id: profile.id,
    name: profile.name,
    title: profile.title,
    valueProposition: profile.valueProposition,
    summary: profile.summary,
    location: profile.location,
    resumeUrl: profile.resumeUrl,
    profileImage: profile.profileImage,
    introduction: profile.introduction,
    coreExpertise: [...profile.coreExpertise],
    careerHighlights: [...profile.careerHighlights],
    technologies: [...profile.technologies],
    updatedAt: profile.updatedAt.toISOString(),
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
 * Loads the single portfolio Profile record.
 * Atlas is a single-profile portfolio — the first record is the editor target.
 */
export const getProfile = createAction(
  getProfileSchema,
  async (): Promise<ProfileRecord> => {
    const profiles = await profileApplicationService.getAll();
    const profile = profiles[0];

    if (!profile) {
      throw createCodedError(
        'NOT_FOUND',
        'No profile record exists. Seed the profile before editing.',
      );
    }

    return toProfileRecord(profile);
  },
);

/**
 * Updates the existing Profile. Create/delete are intentionally unsupported.
 */
export const updateProfile = createMutationAction(
  updateProfileSchema,
  async (input): Promise<ProfileRecord> => {
    const existing = await profileApplicationService.getById(input.id);

    if (!existing) {
      throw createCodedError('NOT_FOUND', 'Profile not found.');
    }

    const updateInput: UpdateProfileInput = {
      name: input.name,
      title: input.title,
      valueProposition: input.valueProposition,
      summary: input.summary,
      location: input.location,
      resumeUrl: input.resumeUrl,
      profileImage: input.profileImage ?? null,
      introduction: input.introduction,
      coreExpertise: input.coreExpertise,
      careerHighlights: input.careerHighlights,
      technologies: input.technologies,
    };

    const updated = await profileApplicationService.update(
      input.id,
      updateInput,
    );

    return toProfileRecord(updated);
  },
);
