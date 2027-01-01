import { describe, expect, it } from 'vitest';

import { checkMediaFile, formatBytes, isMediaKind, toSafeFileName } from '../media/media-rules';

const MB = 1024 * 1024;

describe('media rules', () => {
  it('accepts allowed types within the size limit', () => {
    expect(checkMediaFile('image', { type: 'image/webp', size: 2 * MB })).toBeNull();
    expect(checkMediaFile('document', { type: 'application/pdf', size: 9 * MB })).toBeNull();
  });

  it('rejects SVG, wrong kinds and oversized files', () => {
    expect(checkMediaFile('image', { type: 'image/svg+xml', size: 1 })).toMatch(/isn't supported/);
    expect(checkMediaFile('document', { type: 'image/png', size: 1 })).toMatch(/isn't supported/);
    expect(checkMediaFile('image', { type: 'image/png', size: 6 * MB })).toMatch(/too large/);
  });

  it('only knows image and document uploads', () => {
    expect(isMediaKind('image')).toBe(true);
    expect(isMediaKind('document')).toBe(true);
    expect(isMediaKind('video')).toBe(false);
    expect(isMediaKind(null)).toBe(false);
  });

  it('makes file names safe for a URL path', () => {
    expect(toSafeFileName('My Résumé (2027).PDF')).toBe('my-resume-2027.pdf');
    expect(toSafeFileName('../../etc/passwd')).toBe('etc-passwd');
    expect(toSafeFileName('***')).toBe('file');
  });

  it('formats sizes', () => {
    expect(formatBytes(512)).toBe('512 B');
    expect(formatBytes(2048)).toBe('2 KB');
    expect(formatBytes(3.5 * MB)).toBe('3.5 MB');
  });
});
