# ADR-004: CSS Variable Theme Architecture

**Status:**
Accepted

**Date:**
2026-07-04

---

## Context

Atlas is dark-theme first with light theme support. Applications need a consistent mechanism to apply semantic colors, typography, spacing, and motion at runtime without duplicating theme logic per app.

---

## Decision

Implement theming through **CSS custom properties** generated from design tokens.

**Architecture**

1. Token objects in `packages/ui/src/tokens/` define canonical values.
2. `packages/ui/src/theme/themes.ts` composes `darkTheme` and `lightTheme`.
3. `packages/ui/src/theme/css-variables.ts` generates `atlasThemeStylesheet` — an inline CSS string of custom properties.
4. Applications inject the stylesheet in the root layout and set `data-theme="dark" | "light"` on `<html>`.
5. Light theme overrides semantic color groups only (`background`, `surface`, `text`).

**Consumption**

- React apps import `atlasThemeStylesheet` and `atlasFontClassName` from `@atlas/ui`.
- Tailwind utilities map to CSS variables via `@atlas/config/tailwind/atlas-theme.css`.

---

## Alternatives Considered

### CSS-in-JS theme providers

Runtime theme via styled-components or Emotion context.

Rejected to minimize client-side JavaScript, preserve Server Component compatibility, and align with Tailwind v4.

### Per-app theme files

Duplicate theme CSS in each application.

Rejected because it breaks the shared design system model.

### Class-based theming only

Toggle classes without CSS variables.

Rejected because token-driven Tailwind utilities require a variable bridge for semantic colors and spacing.

---

## Consequences

### Positive

- Server-compatible theme injection
- Consistent dark and light behavior across apps
- Single theme definition shared by handbook and web
- Minimal runtime overhead

### Negative

- Theme changes require updates to token and CSS variable generation
- `data-theme` attribute must be managed consistently across apps

---

## References

- [`packages/ui/src/theme/`](../packages/ui/src/theme/)
- [`packages/config/tailwind/atlas-theme.css`](../packages/config/tailwind/atlas-theme.css)
- [ADR-003](./ADR-003-design-tokens.md)
- [ADR-005](./ADR-005-tailwind-v4.md)
