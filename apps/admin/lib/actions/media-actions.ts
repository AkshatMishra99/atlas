'use server';

import { del, list } from '@vercel/blob';
import { z } from 'zod';

import {
  experienceApplicationService,
  profileApplicationService,
  projectApplicationService,
} from '@atlas/database';

import type { MediaItem, MediaLibrary, MediaUsage } from '../../types/media';
import { createAction } from './create-action';

const LIST_LIMIT = 500;

/** Every stored URL that points at a file, with where it's used. */
async function collectUsage(): Promise<Map<string, MediaUsage[]>> {
  const [profiles, experience, projects] = await Promise.all([
    profileApplicationService.getAll(),
    experienceApplicationService.getAll(),
    projectApplicationService.getAll(),
  ]);

  const usage = new Map<string, MediaUsage[]>();
  const add = (url: string | null | undefined, entry: MediaUsage): void => {
    if (!url) return;
    usage.set(url, [...(usage.get(url) ?? []), entry]);
  };

  for (const profile of profiles) {
    add(profile.resumeUrl, { label: 'Profile resume', href: '/dashboard/profile' });
    add(profile.profileImage, { label: 'Profile photo', href: '/dashboard/profile' });
    add(profile.coverImage, { label: 'Profile cover', href: '/dashboard/profile' });
  }

  for (const entry of experience) {
    add(entry.companyLogo, { label: `${entry.company} logo`, href: `/dashboard/experience/${entry.id}` });
  }

  for (const project of projects) {
    const href = `/dashboard/projects/${project.id}`;
    add(project.thumbnail, { label: `${project.title} thumbnail`, href });
    for (const url of project.gallery) {
      add(url, { label: `${project.title} gallery`, href });
    }
  }

  return usage;
}

function isConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

/** Uploaded files, newest first, each with the records that use it. */
export const getMediaLibrary = createAction(z.object({}), async (): Promise<MediaLibrary> => {
  if (!isConfigured()) {
    return { configured: false, items: [], truncated: false };
  }

  const [result, usage] = await Promise.all([list({ limit: LIST_LIMIT }), collectUsage()]);

  const items: MediaItem[] = result.blobs
    .map((blob) => ({
      url: blob.url,
      pathname: blob.pathname,
      size: blob.size,
      uploadedAt: blob.uploadedAt.toISOString(),
      usedBy: usage.get(blob.url) ?? [],
    }))
    .sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));

  return { configured: true, items, truncated: result.hasMore };
});

const deleteMediaSchema = z.object({ url: z.string().url('Invalid file URL') });

/** Deletes a file, unless a profile, experience or project still uses it. */
export const deleteMedia = createAction(deleteMediaSchema, async ({ url }): Promise<{ url: string }> => {
  const usedBy = (await collectUsage()).get(url) ?? [];

  if (usedBy.length > 0) {
    throw Object.assign(
      new Error(`Still used by ${usedBy.map((entry) => entry.label).join(', ')}. Replace it there first.`),
      { code: 'CONFLICT' as const },
    );
  }

  await del(url);
  return { url };
});
