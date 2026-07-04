import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import {
  Center,
  Cluster,
  Container,
  Grid,
  Inline,
  Section,
  Spacer,
  Stack,
} from '../index';
import { expectToHaveClasses, renderLayout } from './test-utils';

describe('Container', () => {
  it('renders children', () => {
    renderLayout(<Container>Content</Container>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('renders a polymorphic element', () => {
    renderLayout(<Container as="main">Content</Container>);
    expect(screen.getByRole('main')).toHaveTextContent('Content');
  });

  it('applies width and padding classes', () => {
    const { container } = renderLayout(
      <Container padding={8} width="documentation">
        Content
      </Container>,
    );

    expectToHaveClasses(container.firstElementChild as Element, [
      'w-full',
      'mx-auto',
      'max-w-[45rem]',
      'p-8',
    ]);
  });

  it('merges custom className and forwards accessibility attributes', () => {
    renderLayout(
      <Container aria-label="Documentation shell" className="custom-class">
        Content
      </Container>,
    );

    const element = screen.getByLabelText('Documentation shell');
    expect(element).toHaveClass('custom-class');
  });
});

describe('Stack', () => {
  it('renders children with default layout classes', () => {
    const { container } = renderLayout(<Stack>Item</Stack>);
    expectToHaveClasses(container.firstElementChild as Element, [
      'flex',
      'flex-col',
      'gap-4',
      'items-stretch',
      'justify-start',
    ]);
  });

  it('renders a polymorphic element', () => {
    renderLayout(
      <Stack as="ul">
        <li>Item</li>
      </Stack>,
    );
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  it('applies gap, align, and justify props', () => {
    const { container } = renderLayout(
      <Stack align="center" gap={8} justify="between">
        Item
      </Stack>,
    );

    expectToHaveClasses(container.firstElementChild as Element, [
      'gap-8',
      'items-center',
      'justify-between',
    ]);
  });
});

describe('Inline', () => {
  it('renders children with default layout classes', () => {
    const { container } = renderLayout(<Inline>Item</Inline>);
    expectToHaveClasses(container.firstElementChild as Element, [
      'flex',
      'flex-row',
      'flex-nowrap',
      'gap-4',
      'items-center',
      'justify-start',
    ]);
  });

  it('renders a polymorphic element', () => {
    renderLayout(
      <Inline as="nav" aria-label="Actions">
        Item
      </Inline>,
    );
    expect(screen.getByRole('navigation', { name: 'Actions' })).toBeInTheDocument();
  });

  it('applies wrap and justify props', () => {
    const { container } = renderLayout(
      <Inline gap={2} justify="center" wrap>
        Item
      </Inline>,
    );

    expectToHaveClasses(container.firstElementChild as Element, [
      'flex-wrap',
      'gap-2',
      'justify-center',
    ]);
  });
});

describe('Cluster', () => {
  it('renders children with wrapping layout classes', () => {
    const { container } = renderLayout(<Cluster>Item</Cluster>);
    expectToHaveClasses(container.firstElementChild as Element, [
      'flex',
      'flex-wrap',
      'gap-4',
      'items-center',
      'justify-start',
    ]);
  });

  it('renders a polymorphic element', () => {
    renderLayout(
      <Cluster as="ul" aria-label="Tags">
        <li>Tag</li>
      </Cluster>,
    );
    expect(screen.getByRole('list', { name: 'Tags' })).toBeInTheDocument();
  });

  it('applies alignment and gap props', () => {
    const { container } = renderLayout(
      <Cluster align="end" gap={6}>
        Item
      </Cluster>,
    );

    expectToHaveClasses(container.firstElementChild as Element, [
      'gap-6',
      'items-end',
    ]);
  });
});

describe('Grid', () => {
  it('renders children with default grid classes', () => {
    const { container } = renderLayout(<Grid>Item</Grid>);
    expectToHaveClasses(container.firstElementChild as Element, [
      'grid',
      'grid-cols-1',
      'gap-4',
    ]);
  });

  it('renders a polymorphic element', () => {
    renderLayout(
      <Grid as="section" aria-label="Examples">
        Item
      </Grid>,
    );
    expect(screen.getByRole('region', { name: 'Examples' })).toBeInTheDocument();
  });

  it('applies responsive column and gap props', () => {
    const { container } = renderLayout(
      <Grid columns={3} gap={6}>
        Item
      </Grid>,
    );

    expectToHaveClasses(container.firstElementChild as Element, [
      'grid-cols-1',
      'sm:grid-cols-2',
      'lg:grid-cols-3',
      'gap-6',
    ]);
  });
});

describe('Center', () => {
  it('renders children with default centering classes', () => {
    const { container } = renderLayout(<Center>Item</Center>);
    expectToHaveClasses(container.firstElementChild as Element, [
      'flex',
      'items-center',
      'justify-center',
    ]);
  });

  it('renders a polymorphic element', () => {
    renderLayout(
      <Center as="main" aria-label="Centered content">
        Item
      </Center>,
    );
    expect(screen.getByRole('main', { name: 'Centered content' })).toBeInTheDocument();
  });

  it('applies axis prop classes', () => {
    const { container } = renderLayout(<Center axis="horizontal">Item</Center>);
    expectToHaveClasses(container.firstElementChild as Element, ['justify-center']);
    expect(container.firstElementChild).not.toHaveClass('items-center');
  });
});

describe('Spacer', () => {
  it('renders with vertical spacing classes by default', () => {
    const { container } = renderLayout(<Spacer size={8} />);
    expectToHaveClasses(container.firstElementChild as Element, [
      'shrink-0',
      'h-8',
    ]);
  });

  it('renders horizontal spacing when axis is horizontal', () => {
    const { container } = renderLayout(<Spacer axis="horizontal" size={4} />);
    expectToHaveClasses(container.firstElementChild as Element, [
      'shrink-0',
      'w-4',
    ]);
  });

  it('renders a polymorphic element and hides from accessibility tree', () => {
    renderLayout(<Spacer as="span" size={2} />);
    const spacer = document.querySelector('span[aria-hidden="true"]');
    expect(spacer).toBeInTheDocument();
  });
});

describe('Section', () => {
  it('renders children in a semantic section by default', () => {
    const { container } = renderLayout(<Section>Section content</Section>);
    expect(container.querySelector('section')).toHaveTextContent('Section content');
  });

  it('renders a polymorphic element', () => {
    renderLayout(
      <Section as="article" aria-label="Guidelines">
        Content
      </Section>,
    );
    expect(screen.getByRole('article', { name: 'Guidelines' })).toBeInTheDocument();
  });

  it('applies vertical rhythm classes', () => {
    const { container } = renderLayout(<Section space="page">Content</Section>);
    expect(container.firstElementChild).toHaveClass('py-24');
  });
});
