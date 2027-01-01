import type { MetadataRoute } from 'next';

/** The admin is internal: keep every crawler out. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', disallow: '/' } };
}
