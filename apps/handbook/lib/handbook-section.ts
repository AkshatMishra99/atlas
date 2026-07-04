import type { Metadata } from 'next';

import { handbookContentRegistry } from './handbook-content/registry';
import type { HandbookNavEntry } from './handbook-content/types';

const RESERVED_SECTION_IDS = new Set(['introduction', 'typography', 'layout']);

export function getHandbookSectionById(
  id: string,
): HandbookNavEntry | undefined {
  return handbookContentRegistry.sections.find((section) => section.id === id);
}

export function getHandbookSectionByHref(
  href: string,
): HandbookNavEntry | undefined {
  return handbookContentRegistry.sections.find(
    (section) => section.href === href,
  );
}

export function getDynamicHandbookSectionIds(): readonly string[] {
  return handbookContentRegistry.sections
    .filter((section) => !RESERVED_SECTION_IDS.has(section.id))
    .map((section) => section.id);
}

export function createHandbookSectionMetadata(
  section: HandbookNavEntry,
): Metadata {
  return {
    title: `${section.title} | Atlas Handbook`,
    description: section.description,
  };
}

export function auditHandbookNavigation(): readonly string[] {
  const issues: string[] = [];

  for (const section of handbookContentRegistry.sections) {
    if (section.id === 'introduction') {
      continue;
    }

    const expectedHref = `/${section.id}`;

    if (section.href !== expectedHref) {
      issues.push(
        `Section "${section.id}" href "${section.href}" does not match expected "${expectedHref}".`,
      );
    }
  }

  return issues;
}
