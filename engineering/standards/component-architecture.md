# Component Architecture

Version: 1.0

Status: Active

Last Updated: 2026-07-05

---

## Related ADRs

- ADR-003 — Design Tokens
- ADR-004 — Theme Architecture
- ADR-005 — Tailwind CSS v4
- ADR-006 — Handbook First
- ADR-007 — Layout Primitives

---

Engineering standard for all Atlas UI components in `@atlas/ui`.

This document defines the architectural contract for layout, typography, interactive, surface, and brand components. It references existing design tokens, theme architecture, and layout primitives rather than redefining them.

---

## Purpose

Atlas components must be consistent, maintainable, accessible, and token-driven. Every component follows the same folder structure, public API conventions, styling rules, and documentation requirements so engineers and agents can implement new components without architectural clarification.

---

## Scope

This standard applies to all components exported from `@atlas/ui` and its subpath exports (for example `@atlas/ui/layout`).

**In scope**

- Component folder structure and file responsibilities
- Public API design and TypeScript contracts
- Variant strategy via CVA
- Styling and token consumption
- Accessibility expectations
- Documentation and handbook requirements
- Export and naming conventions

**Out of scope**

- Design token definitions — see [ADR-003](../../adr/ADR-003-design-tokens.md)
- Theme architecture — see [ADR-004](../../adr/ADR-004-theme-architecture.md)
- Layout primitive behavior — see [ADR-007](../../adr/ADR-007-layout-primitives.md)
- Visual design decisions — see [Design Language](../../docs/brand/design-language.md)

---

## Component Categories

Components are organized by category under `packages/ui/src/components/`.

| Category | Directory | Export path | Examples |
|----------|-----------|-------------|----------|
| Layout | `layout/` | `@atlas/ui/layout` | Stack, Grid, Container |
| Typography | `typography/` | `@atlas/ui` | Heading, Text, Label |
| Brand | `brand/` | `@atlas/ui` | AtlasBrand |
| Interactive | `interactive/` | `@atlas/ui` | Button, Link (future) |
| Surface | `surface/` | `@atlas/ui` | Card, Panel (future) |

New categories require an ADR or EWO before implementation.

---

## Folder Structure

Each component lives in its own directory within its category. The layout primitives establish the frozen folder pattern.

```
packages/ui/src/components/{category}/{component-name}/
├── {component-name}.tsx          # Component implementation
├── {component-name}.types.ts     # Public TypeScript contracts
├── {component-name}.variants.ts  # CVA variant definitions
├── index.ts                      # Public barrel export
└── README.md                     # Component documentation
```

**Category-level files**

```
packages/ui/src/components/{category}/
├── index.ts                      # Category barrel export
├── shared/                       # Shared types, utilities, variant maps (when needed)
└── __tests__/                    # Category test suite
    ├── {category}.test.tsx
    └── test-utils.ts
```

### File Responsibilities

| File | Responsibility |
|------|----------------|
| `{name}.tsx` | Component function, prop destructuring, `cn()` composition, render logic |
| `{name}.types.ts` | `{Name}OwnProps`, `{Name}Props`, exported variant and prop types |
| `{name}.variants.ts` | CVA definition with token-aligned Tailwind classes |
| `index.ts` | Named exports only — component, types, and variant unions |
| `README.md` | Purpose, usage, props table, accessibility notes |

### Shared Utilities

When multiple components in a category share logic, place it in `{category}/shared/`:

- Shared type aliases (for example `LayoutSpacing`, `PolymorphicProps`)
- Shared CVA variant maps (for example `gapClasses`, `alignClasses`)
- Shared utility functions

Do not create shared utilities for a single component. Inline or co-locate until a second consumer exists.

---

## Public API Conventions

### Component Function

- Export a named function: `export function Stack(...)`.
- Do not use default exports.
- Do not use class components.
- Return `ReactElement` with an explicit return type.

### Props Interface

- Define component-specific props in `{Name}OwnProps`.
- Use `readonly` on all prop fields.
- Prefer discriminated unions for mutually exclusive prop groups.
- Extend native HTML attributes through intersection, not duplication.

**Polymorphic components** (layout primitives and structural components):

```typescript
export interface StackOwnProps {
  readonly gap?: LayoutSpacing;
  readonly align?: LayoutAlign;
}

export type StackProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  StackOwnProps
>;
```

**Fixed-element components** (typography, interactive):

```typescript
export interface TextProps {
  readonly variant: TextVariant;
  readonly children: ReactNode;
}
```

### Prop Design Rules

1. **Minimal surface** — Expose only props that change behavior or semantics.
2. **Sensible defaults** — Define defaults in CVA `defaultVariants`, not in destructuring.
3. **Token-aligned values** — Variant prop values must map to design tokens, not arbitrary strings.
4. **`className` support** — All styled components accept `className` and merge via `cn()`.
5. **No `any`** — Strict TypeScript throughout. Infer types where safe.
6. **Forward refs** — Add `ref` forwarding when the component wraps a focusable or form element.

### Server and Client Components

- Components are **Server Components by default** — no `'use client'` directive.
- Add `'use client'` only when the component requires browser APIs, state, effects, or event handlers.
- Prefer splitting interactive behavior into a small client wrapper around a server-rendered shell.

---

## CVA Usage

Atlas uses [class-variance-authority](https://cva.style/docs) for systematic variant composition. See [ADR-005](../../adr/ADR-005-tailwind-v4.md).

### Variant File Pattern

```typescript
import { cva } from 'class-variance-authority';

export const stackVariants = cva('flex flex-col', {
  variants: {
    gap: gapClasses,
    align: alignClasses,
  },
  defaultVariants: {
    gap: 4,
    align: 'stretch',
  },
});
```

### CVA Rules

1. **Base classes in `cva()` first argument** — Structural classes that never change.
2. **Variants map to token utilities** — Use Tailwind classes that resolve to CSS variables from `@atlas/config/tailwind/atlas-theme.css`.
3. **Shared variant maps** — Extract repeated variant-to-class mappings into `{category}/shared/`.
4. **Default variants required** — Every variant axis must have a default in `defaultVariants`.
5. **No compound variants unless necessary** — Prefer flat variant axes. Use `compoundVariants` only when combinations produce distinct output.
6. **Export variant types** — Derive union types from CVA where consumers need them.

### Class Composition

Always compose classes through `cn()` from `@atlas/ui`:

```typescript
className={cn(stackVariants({ gap, align, justify }), className)}
```

Never concatenate class strings manually. Never use inline styles.

---

## Styling Rules

### Token-First

All visual values originate from design tokens. See [ADR-003](../../adr/ADR-003-design-tokens.md).

| Property | Source |
|----------|--------|
| Colors | Semantic token groups via CSS variables |
| Spacing | `SpacingTokens` scale (`0` through `32`) |
| Typography | Typography token scale |
| Radius | Radius token scale |
| Shadows | Shadow token scale |
| Motion | Duration and easing tokens |

**Prohibited**

- Hardcoded hex, rgb, or hsl values
- Arbitrary Tailwind values (`gap-[13px]`, `text-[#333]`) except frozen design language widths documented in ADRs
- Inline `style` props for design values
- CSS Modules or styled-components

### Layout Composition

Components must compose with layout primitives from `@atlas/ui/layout` rather than reimplementing flex, grid, or spacing logic. See [ADR-007](../../adr/ADR-007-layout-primitives.md).

- Use `Stack`, `Inline`, `Grid`, and `Section` for structure.
- Do not duplicate layout primitive behavior inside surface or interactive components.
- Container widths and section spacing follow the frozen design language.

### Tailwind

- Tailwind v4 with shared config from `@atlas/config`.
- Applications declare `@source` paths for component scanning.
- Prefer semantic token utilities over raw Tailwind scale values.

### Dark Mode

All components must render correctly in both dark and light themes. Theme switching is handled by CSS variables — components do not manage theme state.

---

## Accessibility Expectations

All components must meet WCAG 2.2 AA. See `.cursor/rules/accessibility.mdc` for project rules.

### Semantic HTML

- Use the correct native element (`button`, `a`, `label`, `input`, heading levels).
- Use the polymorphic `as` prop to render semantic elements when the default is insufficient.
- Do not use `div` or `span` when a semantic element exists.

### Keyboard and Focus

- All interactive components must be keyboard operable.
- Visible focus states are mandatory — use token-aligned focus ring utilities.
- Do not remove focus outlines without an accessible alternative.

### ARIA

- Prefer native HTML semantics over ARIA attributes.
- Use ARIA only when native elements cannot achieve the required behavior.
- Interactive components must expose appropriate roles, states, and properties.

### Motion

- Respect `prefers-reduced-motion` for animations and transitions.
- Motion must never block usability.

### Documentation

Every component README must include an **Accessibility** section describing:

- Semantic element usage
- Keyboard interaction (for interactive components)
- Screen reader behavior
- Known limitations

---

## Documentation Requirements

### Component README

Every component requires a `README.md` following [`component-template.md`](../templates/component-template.md).

Required sections: Purpose, Usage, Props, Accessibility.

### Handbook Page

Every new or changed component must be validated in `apps/handbook` before production use. See [ADR-006](../../adr/ADR-006-handbook-first.md).

Handbook pages follow the frozen structure defined in [`handbook-component-page.md`](../templates/handbook-component-page.md):

1. Title
2. Description
3. Example
4. API
5. Guidelines
6. Accessibility Notes
7. Implementation Notes

### EWO Traceability

Component implementations must link to their originating EWO. Significant components require an engineering review in `engineering/reviews/`.

---

## Export Conventions

### Package Exports

Components are exported through `@atlas/ui` subpath exports defined in `packages/ui/package.json`.

| Export path | Contents |
|-------------|----------|
| `@atlas/ui` | Typography, brand, interactive, surface components |
| `@atlas/ui/layout` | Layout primitives |

New subpath exports require a package.json update and EWO approval.

### Barrel Export Rules

1. **Named exports only** — No default exports at any level.
2. **Explicit type exports** — Export both component and prop types.
3. **No deep imports** — Consumers import from public paths only.
4. **Category index re-exports** — `{category}/index.ts` re-exports from component directories.
5. **Package index re-exports** — Top-level or subpath index re-exports from category barrels.

```typescript
// packages/ui/src/components/layout/stack/index.ts
export { Stack } from './stack';
export type { StackOwnProps, StackProps } from './stack.types';
```

### API Stability

Public APIs defined in milestone freeze documents and ADRs are stable. Breaking changes require a new ADR and migration EWO.

---

## Naming Conventions

### Files and Directories

| Artifact | Convention | Example |
|----------|------------|---------|
| Component directory | kebab-case | `icon-button/` |
| Component file | kebab-case matching directory | `icon-button.tsx` |
| Types file | `{name}.types.ts` | `icon-button.types.ts` |
| Variants file | `{name}.variants.ts` | `icon-button.variants.ts` |
| Test file | `{category}.test.tsx` or `{name}.test.tsx` | `layout-primitives.test.tsx` |

### TypeScript

| Artifact | Convention | Example |
|----------|------------|---------|
| Component function | PascalCase | `IconButton` |
| Props interface | `{Name}Props` | `IconButtonProps` |
| Own props interface | `{Name}OwnProps` | `IconButtonOwnProps` |
| Variant type | `{Name}Variant` | `ButtonVariant` |
| CVA export | `{name}Variants` | `buttonVariants` |
| Shared type | Descriptive PascalCase | `LayoutSpacing` |

### Variants

- Use lowercase string literals: `'primary'`, `'ghost'`, `'sm'`.
- Size variants follow a consistent scale across components: `'sm'`, `'md'`, `'lg'`.
- Avoid abbreviations unless established in the design language.

---

## Implementation Checklist

Before marking a component EWO complete:

1. Folder structure matches this standard
2. Public API follows conventions above
3. CVA variants use token-aligned classes
4. No hardcoded design values
5. Component README complete
6. Handbook page created and validated
7. Test suite covers rendering, props, and accessibility
8. Exports verified through public API paths
9. TypeScript compiles without errors
10. Monorepo build passes

See also:

- [Component Review Checklist](./component-review-checklist.md)
- [Component Testing](./component-testing.md)

---

## Related Standards

- [Engineering Workflow](./engineering-workflow.md)
- [Code Review Process](./code-review-process.md)
- [Documentation Style](./documentation-style.md)
- [ADR-003: Design Tokens](../../adr/ADR-003-design-tokens.md)
- [ADR-005: Tailwind v4](../../adr/ADR-005-tailwind-v4.md)
- [ADR-006: Handbook-First](../../adr/ADR-006-handbook-first.md)
- [ADR-007: Layout Primitives](../../adr/ADR-007-layout-primitives.md)
