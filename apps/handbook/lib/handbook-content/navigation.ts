import { handbookContentRegistry } from './registry';
import type { HandbookNavEntry } from './types';

export function getHandbookSections(): readonly HandbookNavEntry[] {
  return handbookContentRegistry.sections;
}

export function getHandbookHomeSections(): readonly HandbookNavEntry[] {
  return handbookContentRegistry.sections.filter(
    (section) => section.id !== 'introduction',
  );
}

export function isHandbookNavExactMatch(pathname: string, href: string): boolean {
  if (href === '/') {
    return pathname === '/';
  }

  return pathname === href;
}

export function isHandbookNavActive(pathname: string, href: string): boolean {
  if (href === '/') {
    return pathname === '/';
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function isHandbookNavEntryActive(
  pathname: string,
  entry: HandbookNavEntry,
): boolean {
  if (isHandbookNavActive(pathname, entry.href)) {
    return true;
  }

  return (
    entry.children?.some((child) => isHandbookNavEntryActive(pathname, child)) ??
    false
  );
}

export function findHandbookNavEntry(
  pathname: string,
): HandbookNavEntry | undefined {
  for (const section of handbookContentRegistry.sections) {
    const match = findNavEntryInTree(section, pathname);

    if (match) {
      return match;
    }
  }

  return undefined;
}

function findNavEntryInTree(
  entry: HandbookNavEntry,
  pathname: string,
): HandbookNavEntry | undefined {
  if (isHandbookNavActive(pathname, entry.href)) {
    return entry;
  }

  if (!entry.children) {
    return undefined;
  }

  for (const child of entry.children) {
    const match = findNavEntryInTree(child, pathname);

    if (match) {
      return match;
    }
  }

  return undefined;
}
