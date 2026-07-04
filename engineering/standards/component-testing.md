# Component Testing

Version: 1.0

Status: Active

Last Updated: 2026-07-05

---

## Related Standards

- Component Architecture
- Component Review Checklist

---

Testing standard for Atlas UI components in `@atlas/ui`.

---

## Purpose

Component tests guard against regressions in rendering, variant application, polymorphic behavior, and accessibility attribute forwarding. Tests verify behavior — not visual appearance — and run in CI without a browser.

---

## Test Stack

| Tool | Role |
|------|------|
| [Vitest](https://vitest.dev/) | Test runner |
| [@testing-library/react](https://testing-library.com/docs/react-testing-library/intro/) | Component rendering and queries |
| [@testing-library/jest-dom](https://github.com/testing-library/jest-dom) | DOM matchers (`toBeInTheDocument`, `toHaveClass`) |
| [jsdom](https://github.com/jsdom/jsdom) | DOM environment |

Run tests:

```bash
pnpm --filter @atlas/ui test
pnpm --filter @atlas/ui test:watch
```

---

## Test Location

Tests live in `{category}/__tests__/` alongside the components they cover.

```
packages/ui/src/components/{category}/__tests__/
├── {category}.test.tsx       # Primary test suite
└── test-utils.ts             # Shared render helpers and assertions
```

**Rules**

- One primary test file per category is preferred (for example `layout-primitives.test.tsx`).
- Individual component test files (`button.test.tsx`) are acceptable when a category grows large.
- Co-locate test utilities in `test-utils.ts` within the same `__tests__/` directory.
- Do not place tests inside component directories.

---

## Required Test Categories

Every component must cover the following categories. Interactive components add keyboard and event categories.

### 1. Rendering

Verify the component renders children and appears in the document.

```typescript
it('renders children', () => {
  render(<Stack>Content</Stack>);
  expect(screen.getByText('Content')).toBeInTheDocument();
});
```

### 2. Variant Props

Verify CVA variant props produce the expected Tailwind classes.

```typescript
it('applies gap, align, and justify props', () => {
  const { container } = render(
    <Stack align="center" gap={8} justify="between">Item</Stack>,
  );
  expectToHaveClasses(container.firstElementChild as Element, [
    'flex',
    'flex-col',
    'gap-8',
    'items-center',
    'justify-between',
  ]);
});
```

### 3. Default Variants

Verify default CVA variants apply when props are omitted.

```typescript
it('renders with default layout classes', () => {
  const { container } = render(<Stack>Item</Stack>);
  expectToHaveClasses(container.firstElementChild as Element, [
    'flex',
    'flex-col',
    'gap-4',
  ]);
});
```

### 4. Polymorphic Rendering

Verify the `as` prop renders the correct semantic element (layout and structural components).

```typescript
it('renders a polymorphic element', () => {
  render(<Stack as="ul"><li>Item</li></Stack>);
  expect(screen.getByRole('list')).toBeInTheDocument();
});
```

### 5. ClassName Merge

Verify consumer-provided `className` is merged without overriding variant classes.

```typescript
it('merges custom className', () => {
  render(<Stack className="custom-class">Item</Stack>);
  expect(screen.getByText('Item').parentElement).toHaveClass('custom-class');
});
```

### 6. Accessibility Attribute Forwarding

Verify native and ARIA attributes pass through to the rendered element.

```typescript
it('forwards accessibility attributes', () => {
  render(<Container aria-label="Documentation shell">Content</Container>);
  expect(screen.getByLabelText('Documentation shell')).toBeInTheDocument();
});
```

### 7. Interactive Behavior (interactive components only)

- Click and keyboard activation
- Disabled state prevents interaction
- Focus management where applicable
- Form association for input components

---

## Test Utilities

Shared helpers live in `{category}/__tests__/test-utils.ts`.

### Render Helper

Wrap components in any required providers through a category-specific render function:

```typescript
export function renderLayout(
  ui: ReactElement,
  options?: RenderOptions,
): ReturnType<typeof render> {
  return render(ui, options);
}
```

Add providers (theme context, router) only when the component under test requires them.

### Class Assertion Helper

Assert multiple Tailwind classes without repetitive expectations:

```typescript
export function expectToHaveClasses(
  element: Element,
  classes: readonly string[],
): void {
  for (const className of classes) {
    expect(element).toHaveClass(className);
  }
}
```

---

## Testing Principles

1. **Test behavior, not implementation** — Assert rendered output and classes, not internal function calls.
2. **Query by accessibility** — Prefer `getByRole`, `getByLabelText`, and `getByText` over test IDs.
3. **Avoid snapshot tests** — Class assertions and DOM queries are more maintainable.
4. **No visual regression in unit tests** — Visual validation belongs in the handbook showcase pages.
5. **Minimal mocking** — Render real components. Mock only external dependencies (network, router).
6. **Deterministic** — Tests must not depend on theme, viewport, or time.

---

## What Not to Test

- Tailwind or CVA library internals
- Design token values (validated at the token layer)
- Handbook page layout or navigation
- Visual appearance (color values, pixel dimensions)
- Third-party library behavior

---

## CI Integration

Component tests run as part of the `@atlas/ui` package test script. They must pass before an EWO moves to Complete status.

Quality gate sequence:

1. `pnpm --filter @atlas/ui typecheck`
2. `pnpm --filter @atlas/ui test`
3. Monorepo build
4. Handbook validation

---

## Related Standards

- [Component Architecture](./component-architecture.md)
- [Component Review Checklist](./component-review-checklist.md)
- [EWO-DS-05-006 — Layout Tests](../ewos/DS-05/EWO-DS-05-006-layout-tests.md)
