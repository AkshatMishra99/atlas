import { describe, expect, it } from 'vitest';

import {
  DEFAULT_SITE_SETTINGS,
  SITE_SETTING_KEYS,
  fromSiteSettings,
  toSiteSettings,
} from '@atlas/database/site-settings';

import { saveSiteSettingsSchema } from '../settings';

const valid = {
  siteTitle: '  Akshat Mishra — Engineer ',
  seoDescription: '',
  openToWork: false,
  availabilityNote: 'Say hello.',
};

const row = (key: string, value: string) => ({
  id: key,
  key,
  value,
  type: 'string' as const,
  group: 'site',
  description: null,
  createdAt: new Date(0),
  updatedAt: new Date(0),
});

describe('saveSiteSettingsSchema', () => {
  it('trims text and allows an empty title or description', () => {
    expect(saveSiteSettingsSchema.parse(valid)).toEqual({ ...valid, siteTitle: 'Akshat Mishra — Engineer' });
  });

  it('enforces search-friendly lengths and a non-empty note', () => {
    expect(saveSiteSettingsSchema.safeParse({ ...valid, siteTitle: 'x'.repeat(71) }).success).toBe(false);
    expect(saveSiteSettingsSchema.safeParse({ ...valid, seoDescription: 'x'.repeat(161) }).success).toBe(false);
    expect(saveSiteSettingsSchema.safeParse({ ...valid, availabilityNote: '   ' }).success).toBe(false);
  });
});

describe('site settings storage', () => {
  it('uses defaults when nothing is stored', () => {
    expect(toSiteSettings([])).toEqual(DEFAULT_SITE_SETTINGS);
  });

  it('round-trips through setting rows', () => {
    const settings = { ...valid, siteTitle: 'Title' };
    const rows = fromSiteSettings(settings).map((input) => row(input.key, input.value));
    expect(toSiteSettings(rows)).toEqual(settings);
  });

  it('falls back on a malformed boolean and an empty note', () => {
    const rows = [row(SITE_SETTING_KEYS.openToWork, 'yes'), row(SITE_SETTING_KEYS.availabilityNote, '')];
    const settings = toSiteSettings(rows);
    expect(settings.openToWork).toBe(DEFAULT_SITE_SETTINGS.openToWork);
    expect(settings.availabilityNote).toBe(DEFAULT_SITE_SETTINGS.availabilityNote);
  });
});
