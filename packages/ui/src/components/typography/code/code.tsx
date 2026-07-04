import type { ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import type { CodeProps } from './code.types';
import { codeBlockVariants, codeVariants } from './code.variants';

export function Code({ inline = false, children }: CodeProps): ReactElement {
  if (inline) {
    return (
      <code className={cn(codeVariants({ inline: true }))}>{children}</code>
    );
  }

  return (
    <pre className={cn(codeBlockVariants())}>
      <code className={cn(codeVariants({ inline: false }))}>{children}</code>
    </pre>
  );
}
