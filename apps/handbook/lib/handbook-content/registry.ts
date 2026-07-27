import type { HandbookContentRegistry } from './types';

/**
 * Single source of truth for handbook structure.
 * Add sections and nested pages by editing this file.
 */
export const handbookContentRegistry = {
  sections: [
    {
      id: 'introduction',
      title: 'Introduction',
      href: '/',
      description:
        'Overview of the Atlas design system and engineering documentation.',
    },
    {
      id: 'brand',
      title: 'Brand',
      href: '/brand',
      description: 'Atlas brand identity, voice, and usage guidelines.',
    },
    {
      id: 'design-language',
      title: 'Design Language',
      href: '/design-language',
      description: 'Visual principles, layout rules, and design grammar.',
    },
    {
      id: 'typography',
      title: 'Typography',
      href: '/typography',
      description: 'Type scale, hierarchy, and typography primitives.',
    },
    {
      id: 'layout',
      title: 'Layout',
      href: '/layout',
      description: 'Layout primitives for consistent structure and spacing.',
    },
    {
      id: 'colors',
      title: 'Colors',
      href: '/colors',
      description: 'Semantic color tokens and usage guidance.',
    },
    {
      id: 'spacing',
      title: 'Spacing',
      href: '/spacing',
      description: 'Spacing scale and layout rhythm.',
    },
    {
      id: 'motion',
      title: 'Motion',
      href: '/motion',
      description: 'Duration, easing, and motion principles.',
    },
    {
      id: 'components',
      title: 'Components',
      href: '/components',
      description: 'UI component reference and implementation notes.',
      children: [
        {
          id: 'button',
          title: 'Button',
          href: '/components/button',
          description:
            'Primary interactive component for user actions and call-to-action hierarchy.',
        },
        {
          id: 'icon-button',
          title: 'Icon Button',
          href: '/components/icon-button',
          description:
            'Square icon-only button for compact actions with required aria-label.',
        },
        {
          id: 'link',
          title: 'Link',
          href: '/components/link',
          description:
            'Token-driven navigation link with Next.js routing and external link support.',
        },
        {
          id: 'badge',
          title: 'Badge',
          href: '/components/badge',
          description:
            'Non-interactive status label for metadata and semantic state.',
        },
        {
          id: 'chip',
          title: 'Chip',
          href: '/components/chip',
          description:
            'Interactive filter or toggle control with selected state.',
        },
        {
          id: 'divider',
          title: 'Divider',
          href: '/components/divider',
          description:
            'Visual separator with horizontal, vertical, and labeled options.',
        },
        {
          id: 'card',
          title: 'Card',
          href: '/components/card',
          description:
            'Generic container for grouped content with optional elevation.',
        },
        {
          id: 'panel',
          title: 'Panel',
          href: '/components/panel',
          description:
            'Structured content section with compound header, content, and footer.',
        },
        {
          id: 'callout',
          title: 'Callout',
          href: '/components/callout',
          description:
            'Highlighted informational block with semantic variants.',
        },
        {
          id: 'metric-card',
          title: 'MetricCard',
          href: '/components/metric-card',
          description:
            'Portfolio statistics display for key metrics.',
        },
        {
          id: 'code-block',
          title: 'CodeBlock',
          href: '/components/code-block',
          description:
            'Monospace code display with language label and copy placeholder.',
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      href: '/accessibility',
      description: 'Accessibility standards and implementation guidance.',
    },
  ],
} as const satisfies HandbookContentRegistry;
