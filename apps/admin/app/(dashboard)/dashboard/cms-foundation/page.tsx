import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { CmsFoundationShowcase } from '../../../../components/cms-foundation/cms-foundation-showcase';

export const metadata: Metadata = {
  title: 'CMS Foundation — Atlas Admin',
  description:
    'Reusable admin framework primitives for Atlas content modules.',
};

export default function CmsFoundationPage(): ReactElement {
  return <CmsFoundationShowcase />;
}
