import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { NextResponse } from 'next/server';

import { hasAdminSession } from '../../../../lib/actions/create-action';
import { MEDIA_RULES, isMediaKind } from '../../../../lib/media/media-rules';

/**
 * Issues short-lived client tokens so the browser uploads straight to Vercel
 * Blob (no request-size limit on our server). Only a signed-in admin gets a
 * token, and only for an allowed file type, size and folder.
 */
export async function POST(request: Request): Promise<NextResponse> {
  let body: HandleUploadBody;

  try {
    body = (await request.json()) as HandleUploadBody;
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Token requests come from the admin's browser; completion callbacks come
  // from Vercel Blob itself and are verified by handleUpload's signature check.
  if (body.type === 'blob.generate-client-token' && !(await hasAdminSession())) {
    return NextResponse.json({ error: 'Sign in again to upload.' }, { status: 401 });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      { error: 'Uploads are not configured: set BLOB_READ_WRITE_TOKEN.' },
      { status: 503 },
    );
  }

  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        if (!isMediaKind(clientPayload)) {
          throw new Error('Unknown upload kind.');
        }

        const rule = MEDIA_RULES[clientPayload];

        if (!pathname.startsWith(rule.folder) || pathname.includes('..')) {
          throw new Error('Invalid upload path.');
        }

        return {
          allowedContentTypes: [...rule.contentTypes],
          maximumSizeInBytes: rule.maxBytes,
          addRandomSuffix: true,
        };
      },
    });

    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Upload failed.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
