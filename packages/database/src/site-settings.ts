import type { Setting, SettingValueType } from './domain/entities';
import type { CreateSettingInput } from './dtos';

/**
 * Site-wide settings edited in admin and read by the portfolio.
 * Each is stored as one row in the Setting table, keyed below.
 */
export interface SiteSettings {
  /** Browser tab and search result title. Empty means "<name> — Portfolio". */
  readonly siteTitle: string;
  /** Search and link-preview description. Empty means the profile's value proposition. */
  readonly seoDescription: string;
  /** Shows the "open to new roles" status on the portfolio. */
  readonly openToWork: boolean;
  /** The line under "Let's connect" in the Contact section. */
  readonly availabilityNote: string;
}

export const SITE_SETTING_KEYS = {
  siteTitle: 'site.title',
  seoDescription: 'site.seoDescription',
  openToWork: 'availability.openToWork',
  availabilityNote: 'availability.note',
} as const satisfies Record<keyof SiteSettings, string>;

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteTitle: '',
  seoDescription: '',
  openToWork: true,
  availabilityNote:
    'Open to engineering leadership conversations, platform work, and impactful product teams. The fastest way to reach me is by email.',
};

interface SettingDefinition {
  readonly type: SettingValueType;
  readonly group: string;
  readonly description: string;
}

const DEFINITIONS: Record<keyof SiteSettings, SettingDefinition> = {
  siteTitle: { type: 'string', group: 'site', description: 'Browser tab and search result title' },
  seoDescription: { type: 'string', group: 'site', description: 'Search and link-preview description' },
  openToWork: { type: 'boolean', group: 'availability', description: 'Show the open-to-work status' },
  availabilityNote: { type: 'string', group: 'availability', description: 'Contact section availability line' },
};

/** Stored rows → typed settings; a missing or malformed row falls back to its default. */
export function toSiteSettings(settings: readonly Setting[]): SiteSettings {
  const byKey = new Map(settings.map((setting) => [setting.key, setting.value]));
  const read = (field: keyof SiteSettings): string | undefined => byKey.get(SITE_SETTING_KEYS[field]);

  const openToWork = read('openToWork');

  return {
    siteTitle: read('siteTitle') ?? DEFAULT_SITE_SETTINGS.siteTitle,
    seoDescription: read('seoDescription') ?? DEFAULT_SITE_SETTINGS.seoDescription,
    openToWork:
      openToWork === 'true' ? true : openToWork === 'false' ? false : DEFAULT_SITE_SETTINGS.openToWork,
    availabilityNote: read('availabilityNote') || DEFAULT_SITE_SETTINGS.availabilityNote,
  };
}

/** Typed settings → the rows to upsert. */
export function fromSiteSettings(settings: SiteSettings): CreateSettingInput[] {
  return (Object.keys(SITE_SETTING_KEYS) as (keyof SiteSettings)[]).map((field) => ({
    key: SITE_SETTING_KEYS[field],
    value: String(settings[field]),
    ...DEFINITIONS[field],
  }));
}
