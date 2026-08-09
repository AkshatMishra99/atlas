import type { ReactElement, ReactNode } from 'react';

import { cn } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { fieldSectionClassName } from './shared/field-styles';

export interface FormSectionProps {
  readonly title: string;
  readonly description?: string;
  readonly children: ReactNode;
  readonly className?: string;
}

export function FormSection({
  title,
  description,
  children,
  className,
}: FormSectionProps): ReactElement {
  const headingId = `${title.toLowerCase().replace(/\s+/g, '-')}-section`;

  return (
    <section
      aria-labelledby={headingId}
      className={cn(fieldSectionClassName, className)}
    >
      <Stack gap={4}>
        <div>
          <h2 className="text-base font-semibold text-text-primary" id={headingId}>
            {title}
          </h2>
          {description ? (
            <p className="mt-1 text-sm text-text-secondary">{description}</p>
          ) : null}
        </div>
        {children}
      </Stack>
    </section>
  );
}
