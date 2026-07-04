# DSPEC-001

## Title

Atlas Button

---

## Status

Draft

---

## Version

1.0

---

## Owner

Akshat Mishra

---

## Sprint

Sprint 5 — Core Components

---

## Related ADRs

- ADR-003 — Design Tokens
- ADR-004 — Theme Architecture
- ADR-005 — Tailwind CSS v4
- ADR-007 — Layout Primitives

---

## Related Standards

- Component Architecture
- Component Testing
- Component Review Checklist

---

## Purpose

The Atlas Button is the reference implementation for interaction,
accessibility, API design and documentation conventions across the Atlas Design System.

The Atlas Button is the primary interactive component within the Atlas Design System.

It communicates user intent and initiates actions while providing consistent behavior, accessibility, and visual hierarchy across all Atlas applications.

It serves as the reference implementation for every future interactive component.

## Philosophy

The Atlas Button represents a user action.

Buttons initiate actions.

Buttons do not perform navigation.

Navigation belongs to the Link component.

Buttons should communicate action hierarchy through semantic variants rather than custom styling.

Applications should rarely require custom button implementations.

The Button should remain composable, accessible, and token-driven.

## Responsibilities

Owns

- Interaction
- Hover state
- Active state
- Focus state
- Disabled state
- Loading state
- Visual hierarchy
- Keyboard interaction

Does Not Own

- Navigation
- Routing
- Permissions
- Business logic
- API requests

## Public API

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| children | ReactNode | Yes | Button label |
| variant | ButtonVariant | No | Visual hierarchy |
| size | ButtonSize | No | Component size |
| disabled | boolean | No | Prevent interaction |
| loading | boolean | No | Display loading state |
| leftIcon | ReactNode | No | Leading icon |
| rightIcon | ReactNode | No | Trailing icon |
| fullWidth | boolean | No | Stretch to container width |
| type | button \| submit \| reset | No | Native button type |
| asChild | boolean | No | Render using Slot pattern |
| className | string | No | Additional styling |

The following API is frozen for Version 1.0.

Any additions require a new DSPEC revision before implementation.

## Variant Matrix

| Variant | Purpose |
|----------|---------|
| Primary | Primary call-to-action |
| Secondary | Secondary actions |
| Outline | Neutral emphasis |
| Ghost | Low emphasis |
| Destructive | Dangerous actions |


## Sizes Matrix

| Size | Purpose |
|------|---------|
| xs | Compact interfaces |
| sm | Dense layouts |
| md | Default |
| lg | Prominent actions |


## States

- Default
- Hover
- Focus Visible
- Active
- Disabled
- Loading

Loading preserves button width.

Loading disables interaction.


## Accessibility Contract

Keyboard

- Tab
- Shift + Tab
- Enter
- Space

Focus

- Visible focus indicator is mandatory.
- Focus must never be removed.

ARIA

- aria-disabled
- aria-busy (loading)
- Accessible name required

Future

Icon-only buttons require an accessible label.

## Handbook Requirements

The Handbook page must include:

- Overview
- Variants
- Sizes
- States
- Icons
- Loading
- Accessibility
- Best Practices
- Anti-patterns
- API Reference


## Testing Contract

The implementation must include:

- Render tests
- Variant tests
- Disabled behavior
- Loading behavior
- Keyboard interaction
- Focus handling
- Accessibility smoke tests


## Out of Scope

The following are intentionally excluded from v1:

- Ripple effects
- Custom colors
- Animation presets
- Icon-only mode
- Split buttons
- Dropdown buttons


## Dependencies

Requires

- Design Tokens
- Theme System
- Layout Primitives

Consumed By

- IconButton
- Split Button (future)
- Button Group (future)