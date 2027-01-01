'use server';

import {
  fromSiteSettings,
  settingApplicationService,
  toSiteSettings,
  type SiteSettings,
} from '@atlas/database';

import { getSiteSettingsSchema, saveSiteSettingsSchema } from '../validation/settings';
import { createAction, createMutationAction } from './create-action';

/** Site-wide settings, with defaults for anything not saved yet. */
export const getSiteSettings = createAction(
  getSiteSettingsSchema,
  async (): Promise<SiteSettings> => toSiteSettings(await settingApplicationService.getAll()),
);

/** Saves every site setting in one transaction, then refreshes the portfolio. */
export const saveSiteSettings = createMutationAction(
  saveSiteSettingsSchema,
  async (input): Promise<SiteSettings> =>
    toSiteSettings(await settingApplicationService.upsertMany(fromSiteSettings(input))),
);
