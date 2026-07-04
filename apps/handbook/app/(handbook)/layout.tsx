import type { ReactElement, ReactNode } from 'react';

import { HandbookLayout } from '../../components';

export default function HandbookPagesLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>): ReactElement {
  return <HandbookLayout>{children}</HandbookLayout>;
}
