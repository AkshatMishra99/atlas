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
