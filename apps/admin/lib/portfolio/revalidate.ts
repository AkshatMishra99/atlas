const TIMEOUT_MS = 4000;

/**
 * Asks the public portfolio to drop its cached content so an admin change
 * shows up immediately. Best effort: a failure is logged, never surfaced to
 * the editor, because the portfolio also rebuilds itself hourly.
 *
 * Needs PORTFOLIO_URL (the portfolio's base URL) and REVALIDATE_SECRET
 * (shared with the portfolio). Without them it does nothing.
 */
export async function revalidatePortfolio(): Promise<void> {
  const baseUrl = process.env.PORTFOLIO_URL;
  const secret = process.env.REVALIDATE_SECRET;

  if (!baseUrl || !secret) {
    return;
  }

  try {
    const response = await fetch(new URL('/api/revalidate', baseUrl), {
      method: 'POST',
      headers: { 'x-revalidate-secret': secret },
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (!response.ok) {
      console.warn(`[admin] Portfolio revalidation returned ${response.status}.`);
    }
  } catch (error) {
    console.warn('[admin] Portfolio revalidation failed; it will refresh on its hourly rebuild.', error);
  }
}
