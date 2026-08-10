# Admin Component Architecture

Version: 1.0

Status: Active

Last Updated: 2026-07-29

---

## Purpose

Define the reusable admin CMS framework inside `apps/admin`. Future content modules (Profile, Projects, Experience, Skills, Blog, Media) must compose these primitives instead of creating module-specific UI infrastructure.

This standard complements `@atlas/ui`, which remains the design system for visual primitives. Admin-specific composition lives in the admin application.

---

## Architecture Flow

```
UI (forms, tables, dialogs)
        ↓
Server Actions (`lib/actions`)
        ↓
Zod validation (`lib/validation`)
        ↓
DTO
        ↓
Application Service (`@atlas/database`)
        ↓
Domain Service
        ↓
Repository
        ↓
Prisma
```

Validation belongs at the application boundary. No Prisma types reach the UI.

---

## Component Categories

| Category | Location | Responsibility |
|----------|----------|----------------|
| Forms | `components/forms/` | Field primitives, sections, headers, actions |
| Tables | `components/tables/` | Generic data table, pagination controls |
| Filters | `components/filters/` | Search, status, date, sort filter primitives |
| Dialogs | `components/dialogs/` | Confirmation modal and provider |
| Feedback | `components/feedback/` | Toasts, empty states, shared error UI |
| Loading | `components/loading/` | Skeletons, loading button, page loader |
| Providers | `components/providers/` | Toast and confirmation wiring |

---

## Supporting Layers

| Layer | Location | Responsibility |
|-------|----------|----------------|
| Server actions | `lib/actions/` | Generic action result helpers and module actions |
| Validation | `lib/validation/` | Zod schemas and parsing helpers |
| Hooks | `hooks/` | Pagination and filter state |
| Types | `types/` | Shared admin contracts |

---

## Naming Conventions

| Artifact | Convention | Example |
|----------|------------|---------|
| Component file | kebab-case | `text-field.tsx` |
| Component export | PascalCase | `TextField` |
| Hook file | kebab-case with `use-` prefix | `use-pagination.ts` |
| Server action file | kebab-case | `demo-actions.ts` |
| Validation schema | camelCase with `Schema` suffix | `paginationSchema` |

---

## Reuse Rules

1. Every new admin component must be reusable by at least two future modules.
2. Do not create module-specific forms or tables in this foundation milestone.
3. Do not query the database from UI components.
4. Do not bypass application services from server actions.
5. Prefer Server Components; add `'use client'` only for interaction.
6. Use `@atlas/ui` for buttons, layout, typography, and surfaces.
7. Use admin form/table primitives for CMS-specific composition.
8. Centralize validation in `lib/validation` with Zod.
9. Return `ActionResult<T>` from server actions.
10. Reuse shared error, empty, loading, toast, and confirmation components.

---

## Server Action Pattern

```typescript
export const createExample = createAction(inputSchema, async (input) => {
  return exampleApplicationService.create(toCreateExampleInput(input));
});
```

Server actions validate unknown input, map to DTOs, and call application services.

---

## Form Pattern

Modules compose:

- `FormHeader`
- `FormSection`
- field components (`TextField`, `SlugField`, etc.)
- `FormActions`

Field-level errors come from `ActionResult.error.fieldErrors`.

---

## Table Pattern

Modules provide:

- `columns`
- `rows`
- optional `actions`

The generic `AdminTable` handles sorting UI, loading skeletons, empty states, and the actions column.

---

## Folder Conventions

Feature routes live under:

```
app/(dashboard)/dashboard/{module}/
```

Shared admin infrastructure lives under:

```
components/
lib/
hooks/
types/
```

Module-specific pages may add local components later, but only after reusing the shared foundation.

---

## Showcase

The CMS foundation showcase lives at:

`/dashboard/cms-foundation`

It demonstrates all reusable primitives with mock data and demo server actions. It is not a production content module.

---

## Reference Module

The Profile module at `/dashboard/profile` is the first production content module and the reference vertical slice:

UI → Server Actions → Zod → DTO → Application Service → Domain Service → Repository → Prisma

---

## References

- [EWO-PLATFORM-003](../ewos/PLATFORM/EWO-PLATFORM-003.md)
- [Component Architecture](./component-architecture.md)
- [Engineering Workflow](./engineering-workflow.md)
