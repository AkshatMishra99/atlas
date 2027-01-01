import type { MetadataRoute } from 'next';

import { getSiteUrl } from '../lib/site-url';

/** A single-page portfolio: one entry. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: getSiteUrl().toString(),
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
