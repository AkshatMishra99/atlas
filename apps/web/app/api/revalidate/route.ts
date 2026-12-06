import { timingSafeEqual } from 'node:crypto';

import { revalidateTag } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';

import { PORTFOLIO_CACHE_TAG } from '../../../lib/portfolio-content';

function secretMatches(provided: string | null, expected: string): boolean {
  if (!provided) {
    return false;
  }

  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Called by the admin app after every content change, so the public
 * portfolio shows it straight away instead of after the hourly rebuild.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  const expected = process.env.REVALIDATE_SECRET;

  if (!expected) {
    return NextResponse.json({ revalidated: false, reason: 'not-configured' }, { status: 503 });
  }

  if (!secretMatches(request.headers.get('x-revalidate-secret'), expected)) {
    return NextResponse.json({ revalidated: false, reason: 'unauthorized' }, { status: 401 });
  }

  revalidateTag(PORTFOLIO_CACHE_TAG);
  return NextResponse.json({ revalidated: true, at: new Date().toISOString() });
}
