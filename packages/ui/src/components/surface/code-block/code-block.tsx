import type { ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import type { CodeBlockProps } from './code-block.types';
import {
  codeBlockContentVariants,
  codeBlockCopyVariants,
  codeBlockHeaderVariants,
  codeBlockLanguageVariants,
  codeBlockWrapperVariants,
} from './code-block.variants';

export function CodeBlock({
  children,
  language,
  className,
  ...rest
}: CodeBlockProps): ReactElement {
  return (
    <div className={cn(codeBlockWrapperVariants(), className)} {...rest}>
      <div className={codeBlockHeaderVariants()}>
        <span className={codeBlockLanguageVariants()}>{language}</span>
        <button
          aria-label="Copy code"
          className={codeBlockCopyVariants()}
          type="button"
        >
          Copy
        </button>
      </div>
      <pre className={codeBlockContentVariants()}>
        <code>{children}</code>
      </pre>
    </div>
  );
}
