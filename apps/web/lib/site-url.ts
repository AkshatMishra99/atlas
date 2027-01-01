/**
 * The portfolio's public origin, for absolute URLs in metadata, the sitemap
 * and robots.txt. SITE_URL wins (set it once a custom domain is live); on
 * Vercel the production domain is the fallback; locally, the dev server.
 */
export function getSiteUrl(): URL {
  const explicit = process.env.SITE_URL?.trim();

  if (explicit) {
    return new URL(explicit);
  }

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();

  if (vercelProduction) {
    return new URL(`https://${vercelProduction}`);
  }

  return new URL('http://localhost:3003');
}
