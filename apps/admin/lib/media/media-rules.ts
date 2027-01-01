/**
 * What the admin may upload to Vercel Blob. Shared by the upload route (which
 * enforces it) and the upload field (which checks early for a clearer message).
 */
export type MediaKind = 'image' | 'document';

interface MediaRule {
  /** Blob folder; every upload's pathname must start with it. */
  readonly folder: string;
  readonly contentTypes: readonly string[];
  /** The file picker's `accept` attribute. */
  readonly accept: string;
  readonly maxBytes: number;
  readonly label: string;
}

const MB = 1024 * 1024;

export const MEDIA_RULES: Record<MediaKind, MediaRule> = {
  image: {
    folder: 'images/',
    // No SVG: it can carry scripts.
    contentTypes: ['image/png', 'image/jpeg', 'image/webp', 'image/avif', 'image/gif'],
    accept: 'image/png,image/jpeg,image/webp,image/avif,image/gif',
    maxBytes: 5 * MB,
    label: 'PNG, JPEG, WebP, AVIF or GIF, up to 5 MB',
  },
  document: {
    folder: 'documents/',
    contentTypes: ['application/pdf'],
    accept: 'application/pdf',
    maxBytes: 10 * MB,
    label: 'PDF, up to 10 MB',
  },
};

export function isMediaKind(value: unknown): value is MediaKind {
  return value === 'image' || value === 'document';
}

/** Letters, digits, dots, dashes and underscores only; keeps the extension. */
export function toSafeFileName(name: string): string {
  const cleaned = name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w.-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/-\./g, '.')
    .replace(/^[-.]+|[-.]+$/g, '')
    .toLowerCase();

  return cleaned.length > 0 ? cleaned.slice(-100) : 'file';
}

/** The reason a file can't be uploaded as `kind`, or null when it can. */
export function checkMediaFile(kind: MediaKind, file: { type: string; size: number }): string | null {
  const rule = MEDIA_RULES[kind];

  if (!rule.contentTypes.includes(file.type)) {
    return `That file type isn't supported. Use ${rule.label}.`;
  }

  if (file.size > rule.maxBytes) {
    return `That file is too large. Use ${rule.label}.`;
  }

  return null;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < MB) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / MB).toFixed(1)} MB`;
}
