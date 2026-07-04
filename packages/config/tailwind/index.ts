export const ATLAS_TAILWIND_STYLES = '@atlas/config/tailwind/styles.css';

export const ATLAS_TAILWIND_POSTCSS_CONFIG =
  '@atlas/config/tailwind/postcss.config';

export const atlasUiContentSources = [
  '../../../packages/ui/src/components/**/*.{js,ts,jsx,tsx}',
  '../../../packages/ui/src/lib/**/*.{js,ts,jsx,tsx}',
] as const;

export type AtlasUiContentSource = (typeof atlasUiContentSources)[number];
