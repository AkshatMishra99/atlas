import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { HandbookSectionPage } from '../../../components/handbook-section-page';
import {
  createHandbookSectionMetadata,
  getDynamicHandbookSectionIds,
  getHandbookSectionById,
} from '../../../lib/handbook-section';

interface SectionPageProps {
  readonly params: Promise<{ readonly section: string }>;
}

export function generateStaticParams(): Array<{ readonly section: string }> {
  return getDynamicHandbookSectionIds().map((section) => ({ section }));
}

export async function generateMetadata({
  params,
}: SectionPageProps): Promise<Metadata> {
  const { section: sectionId } = await params;
  const section = getHandbookSectionById(sectionId);

  if (!section) {
    return {};
  }

  return createHandbookSectionMetadata(section);
}

export default async function SectionPage({
  params,
}: SectionPageProps): Promise<ReactElement> {
  const { section: sectionId } = await params;
  const section = getHandbookSectionById(sectionId);

  if (!section) {
    notFound();
  }

  return <HandbookSectionPage section={section} />;
}
