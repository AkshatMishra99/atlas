EWO-PLATFORM-003 — Content Management Foundation

Objective

Establish the reusable infrastructure required to build every future content module.

This milestone should not implement Profile editing yet.

Instead, it should build the reusable admin framework that every module will share.

Goals

Implement:

Generic server actions
Form architecture
Validation layer
Generic admin table
Confirmation dialogs
Toast notification system
Loading states
Empty states
Error handling
Pagination foundation
Filtering foundation

This creates the internal "framework" for Atlas CMS.

Architecture

Maintain the existing architecture.

UI

↓

Server Actions

↓

Application Service

↓

Domain Service

↓

Repository

↓

Prisma

Repositories must continue to remain unaware of:

React
Next.js
Server Actions
Validation

Introduce runtime validation.

Use:

Zod

Validation belongs at the application boundary.

Example flow

Form

↓

Zod Schema

↓

DTO

↓

Application Service

No Prisma types should reach the UI.

Generic Form Components

Create reusable components inside the admin app.

Examples

FormSection
TextField
TextareaField
SelectField
SwitchField
CheckboxField
DateField
ImagePickerField (placeholder)
SlugField
FormActions
FormHeader

These must become the standard building blocks.

Generic Data Table

Create a reusable table component.

Features:

sorting
pagination
loading
empty state
actions column
responsive
keyboard accessible

No module-specific code.

Future modules should simply provide:

columns

↓

rows

↓

actions

Confirmation Dialog

Reusable confirmation modal.

Used for:

Delete
Publish
Archive
Restore
Future destructive actions.

Toast Notifications

Create a reusable notification system.

Support:

Success
Error
Warning
Info

Should work from:

Server Actions
Client Components

Loading States

Provide standardized loading UI.

Examples:

Skeleton Table
Skeleton Form
Loading Button
Page Loader

Empty States

Reusable component.

Support:

title
description
action button
icon slot

Future modules reuse it.

Error Boundary Components

Provide reusable:

FormError
TableError
PageError
InlineError

Do not duplicate error UI.

Pagination

Create reusable pagination primitives.

Need not connect to DB yet.

Support:

page
pageSize
totalItems

Future server-side pagination.

Filtering Foundation

Create reusable filter primitives.

Support:

Search
Status
Date
Sort

The filtering logic can remain mocked.

Folder Structure

The admin application should begin adopting a feature-oriented structure.

app/
    (dashboard)/

components/
    forms/
    tables/
    feedback/
    dialogs/
    loading/

lib/
    validation/
    actions/

hooks/

types/

Design Requirements

Continue using:

@atlas/ui

No additional UI libraries.

Maintain:

spacing
typography
tokens
Accessibility

Every reusable component must support:

Keyboard navigation
ARIA
Focus management
Screen readers

Performance

Continue using:

Server Components
Lazy loading where appropriate
Minimal client components
Avoid unnecessary hydration

Documentation

Add a new document:

engineering/standards/admin-component-architecture.md

Document:

component categories
naming
folder conventions
reuse rules

Acceptance Criteria

Reusable form system implemented
Reusable table implemented
Zod validation integrated
Toast notifications working
Confirmation dialog implemented
Loading components implemented
Empty state component implemented
Pagination foundation complete
Filter foundation complete
Shared admin architecture documented
No Profile CRUD yet
Existing dashboard continues functioning
TypeScript, lint, tests, and build all pass

Implementation Constraints

Do not implement Profile editing.
Do not create module-specific forms.
Do not query the database directly from UI components.
Do not bypass the Application Service layer.
Do not introduce additional architectural layers beyond the established Repository → Domain Service → Application Service pattern.
Every new component must be reusable by at least two future modules.
Keep the portfolio application completely unaffected by these changes.

Implementation Summary

Delivered:

- Generic server action helpers with `ActionResult<T>` and `createAction`
- Zod validation layer in `apps/admin/lib/validation`
- Reusable form, table, filter, dialog, toast, loading, and error components
- Pagination and filter hooks with mocked client-side helpers
- CMS foundation showcase at `/dashboard/cms-foundation`
- Engineering standard: `engineering/standards/admin-component-architecture.md`

Out of scope (as required):

- Profile CRUD
- Module-specific forms
- Database-backed list pages

References

- [Admin Component Architecture](../../standards/admin-component-architecture.md)
- [EWO-PLATFORM-002](./EWO-PLATFORM-002.md)
