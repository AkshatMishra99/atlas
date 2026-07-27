import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { Code, CodeBlock, Heading, Text } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { ThemeToggle } from '../../typography/theme-toggle';
import { ShowcaseSection } from '../button/sections/showcase-section';

export const metadata: Metadata = {
  title: 'CodeBlock | Atlas Handbook',
  description: 'Atlas CodeBlock reference for monospace code display.',
};

const sampleCode = `export function App() {
  return <div>Hello, Atlas</div>;
}`;

const usageSample = `import { CodeBlock } from '@atlas/ui';

<CodeBlock language="tsx">
{\`export function App() {
  return <div>Hello</div>;
}\`}
</CodeBlock>`;

export default function CodeBlockPage(): ReactElement {
  return (
    <>
      <Stack as="header" gap={6}>
        <Heading level={1} variant="hero">
          CodeBlock
        </Heading>
        <Text variant="lg">
          Monospace code display with language label and copy button
          placeholder. No syntax highlighting in this milestone.
        </Text>
        <ThemeToggle />
      </Stack>

      <ShowcaseSection
        ariaLabel="Examples"
        description="Scrollable code content with language header."
        title="Examples"
      >
        <CodeBlock language="tsx">{sampleCode}</CodeBlock>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Accessibility"
        description="Readable code presentation."
        title="Accessibility"
      >
        <Stack as="ul" className="list-disc pl-6" gap={2}>
          <li>
            <Text variant="base">
              Code content is scrollable horizontally for long lines.
            </Text>
          </li>
          <li>
            <Text variant="base">
              Copy button includes aria-label; functionality is not yet
              implemented.
            </Text>
          </li>
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="API"
        description="Import from @atlas/ui."
        title="API"
      >
        <Stack gap={4}>
          <Code>{usageSample}</Code>
          <Text variant="sm">
            language: string — children: ReactNode — className: string
          </Text>
        </Stack>
      </ShowcaseSection>
    </>
  );
}
