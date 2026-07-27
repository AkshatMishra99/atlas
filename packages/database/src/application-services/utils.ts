export function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function resolveUniqueSlug(
  baseSlug: string,
  isAvailable: (slug: string) => Promise<boolean>,
): Promise<string> {
  let slug = baseSlug;
  let suffix = 1;

  while (!(await isAvailable(slug))) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  return slug;
}
