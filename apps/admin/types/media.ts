export interface MediaUsage {
  readonly label: string;
  readonly href: string;
}

export interface MediaItem {
  readonly url: string;
  readonly pathname: string;
  readonly size: number;
  readonly uploadedAt: string;
  /** Records that point at this file. A file in use can't be deleted. */
  readonly usedBy: readonly MediaUsage[];
}

export interface MediaLibrary {
  /** False when BLOB_READ_WRITE_TOKEN is not set. */
  readonly configured: boolean;
  readonly items: readonly MediaItem[];
  /** True when there are more files than the library lists. */
  readonly truncated: boolean;
}
