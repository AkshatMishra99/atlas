# EWO-PLATFORM-006 — Projects Management

Status: Complete

Type: Feature / CMS Module

Depends on: EWO-PLATFORM-005

Primary application: `apps/admin`

Primary entity: Project

---

## Objective

Implement database-backed Project management in the Atlas Admin application.

The module should allow you to view, create, edit, reorder, feature, and delete portfolio projects without changing public portfolio code.

It must reuse the CMS foundation and Experience implementation patterns already established.

---

## Architecture

Use the existing architecture without modification:

```
Admin UI
   ↓
Server Actions
   ↓
Zod Validation
   ↓
Application Service
   ↓
Domain Service
   ↓
Repository
   ↓
Prisma / PostgreSQL
```

Do not introduce a new service, repository pattern, form framework, or state-management system.

---

## Deliverables

### 1. Projects Route

Create:

`/dashboard/projects`

The page should display the existing Project records in an admin table.

Use the existing:

- AdminTable
- filtering
- pagination
- empty state
- loading state
- error state
- toast system
- confirmation dialog

### 2. Project List

Display the important information for each entry.

At minimum:

- Title
- Status
- Featured status
- Published status
- Role
- Display/order position

The exact fields should follow the existing Project Prisma/domain model. Do not invent a parallel schema.

### 3. Create Project

Provide:

`/dashboard/projects/new`

The form should use the reusable form components from EWO-003.

Support the fields already defined by the Project model, excluding media-gallery editing.

The form should provide:

- validation
- required-field indicators
- slug generation
- featured/featured-order consistency
- save action
- loading state
- error feedback
- success notification

### 4. Edit Project

Provide:

`/dashboard/projects/[id]`

The administrator should be able to modify an existing project.

Reuse the same form component between Create and Edit wherever practical.

Do not create separate duplicated form implementations.

### 5. Delete Project

Allow deletion through the existing confirmation dialog.

Flow:

```
Delete
  ↓
Confirmation Dialog
  ↓
Server Action
  ↓
Application Service
  ↓
Repository
  ↓
Database
  ↓
Success Toast
```

The UI must never directly delete through Prisma.

### 6. Ordering

Project entries should support an explicit display order.

The administrator should be able to change the order.

The public portfolio will eventually use this order when rendering projects.

Keep the implementation simple for v1.

A numeric ordering field already exists on the Project domain model (`displayOrder`).

Do not build drag-and-drop unless the existing model and UI architecture already support it naturally.

### 7. Featured Status

The Project editor should support featured placement.

The domain model already provides:

- `featured`
- `featuredOrder`

The UI should make the behavior clear:

```
Featured: [x]
Featured Order: editable
```

When not featured:

```
Featured: [ ]
Featured Order: disabled
```

Do not duplicate this concept in the database.

### 8. Validation

Create:

`apps/admin/lib/validation/project.ts`

Use Zod.

Validate:

- required text fields
- slug
- ordering
- URLs where applicable
- description/content length
- technology list
- featured/featured-order consistency
- status enum
- optional team size

The validation should reflect the actual domain model.

### 9. Server Actions

Create Project-specific actions for:

- `getProjects`
- `getProject`
- `createProject`
- `updateProject`
- `deleteProject`

They must return the existing:

`ActionResult<T>`

pattern.

They must not access Prisma directly.

### 10. Application / Domain Layer

Reuse the existing Project application/domain services and repository.

If a required operation does not currently exist, add only that operation.

Do not rebuild the service architecture.

### 11. UI Structure

A reasonable structure is:

```
apps/admin/
components/
└── projects/
    ├── project-form.tsx
    └── project-list.tsx
app/
└── (dashboard)/
    └── dashboard/
        └── projects/
            ├── page.tsx
            ├── new/
            │   └── page.tsx
            └── [id]/
                └── page.tsx
lib/
├── actions/
│   └── project-actions.ts
└── validation/
    └── project.ts
types/
└── project.ts
```

Adapt this to the existing project structure rather than restructuring unrelated code.

### 12. Reuse Experience Patterns

The Experience implementation is now the reference multi-record CMS slice.

Follow its established conventions for:

- Serializable admin types
- Server Actions
- Zod schemas
- ActionResult
- field errors
- toast feedback
- loading states
- error handling
- application-service access
- list search/filter/reorder/delete

### 13. Public Portfolio

Do not migrate the public portfolio to database-backed Project data in this EWO.

The purpose of this EWO is to establish working Project management in the Admin application.

The public portfolio should continue using its current content source.

Public DB integration will happen later as a dedicated migration step.

### 14. Accessibility

Maintain the existing Atlas requirements:

- Keyboard navigation
- Visible focus
- Correct labels
- Accessible validation errors
- Accessible confirmation dialog
- Semantic table structure
- Screen-reader-friendly actions

### 15. Out of Scope

Do not implement:

- Public portfolio DB integration
- Media uploads
- Gallery editing
- Rich-text case studies
- Project versioning
- Analytics
- Advanced project editing
- Drag-and-drop ordering
- Skills management
- New UI libraries
- New architectural layers

Keep this EWO focused.

---

## Acceptance

### List

- [x] `/dashboard/projects` exists.
- [x] Existing Project records are displayed.
- [x] Empty state works.
- [x] Loading/error states work.
- [x] Ordering is visible.
- [x] Search/filter works.

### Create

- [x] `/dashboard/projects/new` works.
- [x] Valid project can be created.
- [x] Invalid data produces field-level errors.
- [x] Successful creation produces a success notification.

### Edit

- [x] Existing project can be opened.
- [x] Existing values populate the form.
- [x] Changes persist to PostgreSQL.
- [x] Successful update produces a success notification.

### Delete

- [x] Delete requires confirmation.
- [x] Record is removed from PostgreSQL.
- [x] List updates correctly.
- [x] Success/error feedback works.

### Ordering

- [x] Project entries have a deterministic display order.
- [x] Changing the order persists.

### Featured

- [x] Featured status is visible and editable.
- [x] Featured order is disabled when the project is not featured.
- [x] Featured/featured-order consistency is validated.

### Architecture

- [x] No Prisma access from UI.
- [x] No Prisma types reach the client.
- [x] Server Actions use the established service architecture.
- [x] Existing CMS components are reused.
- [x] Existing Admin shell remains unchanged.

### Quality

- [x] TypeScript passes.
- [x] Lint passes.
- [x] Tests pass.
- [x] Build passes.
- [x] Existing Profile and Experience functionality remains intact.
- [x] Public portfolio remains intact.

---

## Definition of Done

You should be able to perform this complete workflow:

```
Admin
  ↓
Projects
  ↓
Create
  ↓
Save
  ↓
PostgreSQL
  ↓
Edit
  ↓
Save
  ↓
Reorder
  ↓
Save
  ↓
Delete
  ↓
PostgreSQL
```

without touching the source code.

That is the actual goal of the CMS.

---

## References

- [EWO-PLATFORM-003](./EWO-PLATFORM-003.md)
- [EWO-PLATFORM-004](./EWO-PLATFORM-004.md)
- [EWO-PLATFORM-005](./EWO-PLATFORM-005.md)
- [Admin Component Architecture](../../standards/admin-component-architecture.md)
