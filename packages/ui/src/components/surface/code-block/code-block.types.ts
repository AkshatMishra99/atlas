import type { HTMLAttributes, ReactNode } from 'react';

export interface CodeBlockOwnProps {
  readonly children: ReactNode;
  readonly language: string;
  readonly className?: string;
}

export type CodeBlockProps = CodeBlockOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof CodeBlockOwnProps>;
