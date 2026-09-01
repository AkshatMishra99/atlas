# EWO-PLATFORM-005 — Experience Management

Status: Complete

Type: Feature / CMS Module

Depends on: EWO-PLATFORM-004

Primary application: `apps/admin`

Primary entity: Experience

---

## Objective

Implement database-backed Experience management in the Atlas Admin application.

The module should allow you to view, create, edit, reorder, and delete professional experience entries without changing portfolio code.

It must reuse the CMS foundation and Profile implementation patterns already established.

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

### 1. Experience Route

Create:

`/dashboard/experience`

The page should display the existing experience records in an admin table.

Use the existing:

- AdminTable
- filtering
- pagination
- empty state
- loading state
- error state
- toast system
- confirmation dialog

### 2. Experience List

Display the important information for each entry.

At minimum:

- Company
- Role
- Start date
- End date
- Current/Present status
- Location
- Display/order position

The exact fields should follow the existing Experience Prisma/domain model. Do not invent a parallel schema.

### 3. Create Experience

Provide:

`/dashboard/experience/new`

The form should use the reusable form components from EWO-003.

Support the fields already defined by the Experience model.

The form should provide:

- validation
- required-field indicators
- date validation
- current/employment status handling
- save action
- loading state
- error feedback
- success notification

### 4. Edit Experience

Provide:

`/dashboard/experience/[id]`

or the equivalent edit route consistent with the existing admin routing architecture.

The administrator should be able to modify an existing experience entry.

Reuse the same form component between Create and Edit wherever practical.

Do not create separate duplicated form implementations.

### 5. Delete Experience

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

Experience entries should support an explicit display order.

The administrator should be able to change the order.

The public portfolio will eventually use this order when rendering the career timeline.

Keep the implementation simple for v1.

A numeric ordering field or the existing ordering field in the domain model should be used if already available.

Do not build drag-and-drop unless the existing model and UI architecture already support it naturally.

### 7. Current Position

The Experience editor should support the concept of a current position.

If the domain model already represents this through a nullable end date or equivalent field, respect that model.

The UI should make the behavior clear:

```
Current Position: [x]
End Date: disabled
```

When not current:

```
Current Position: [ ]
End Date: editable
```

Do not duplicate this concept in the database if the model already provides it.

### 8. Validation

Create:

`apps/admin/lib/validation/experience.ts`

Use Zod.

Validate:

- required text fields
- dates
- ordering
- URLs where applicable
- description length
- current-position/end-date consistency

The validation should reflect the actual domain model.

### 9. Server Actions

Create Experience-specific actions for:

- `getExperiences`
- `getExperience`
- `createExperience`
- `updateExperience`
- `deleteExperience`

They must return the existing:

`ActionResult<T>`

pattern.

They must not access Prisma directly.

### 10. Application / Domain Layer

Reuse the existing Experience application/domain services and repository if they already exist.

If a required operation does not currently exist, add only that operation.

Do not rebuild the service architecture.

### 11. UI Structure

A reasonable structure is:

```
apps/admin/
components/
└── experience/
    ├── experience-form.tsx
    └── experience-list.tsx
app/
└── (dashboard)/
    └── dashboard/
        └── experience/
            ├── page.tsx
            ├── new/
            │   └── page.tsx
            └── [id]/
                └── page.tsx
lib/
├── actions/
│   └── experience-actions.ts
└── validation/
    └── experience.ts
types/
└── experience.ts
```

Adapt this to the existing project structure rather than restructuring unrelated code.

### 12. Reuse Profile Patterns

The Profile implementation is now the reference vertical slice.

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

The Experience module should therefore be significantly simpler to implement than Profile.

### 13. Public Portfolio

Do not migrate the public portfolio to database-backed Experience data in this EWO.

The purpose of this EWO is to establish working Experience management in the Admin application.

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
- Drag-and-drop timeline
- Project management
- Skills management
- Media upload
- Rich text editor
- Experience version history
- Audit history
- Bulk editing
- Advanced analytics
- New UI libraries
- New architectural layers

Keep this EWO focused.

---

## Acceptance

### List

- [x] `/dashboard/experience` exists.
- [x] Existing Experience records are displayed.
- [x] Empty state works.
- [x] Loading/error states work.
- [x] Ordering is visible.

### Create

- [x] `/dashboard/experience/new` works.
- [x] Valid experience can be created.
- [x] Invalid data produces field-level errors.
- [x] Successful creation produces a success notification.

### Edit

- [x] Existing experience can be opened.
- [x] Existing values populate the form.
- [x] Changes persist to PostgreSQL.
- [x] Successful update produces a success notification.

### Delete

- [x] Delete requires confirmation.
- [x] Record is removed from PostgreSQL.
- [x] List updates correctly.
- [x] Success/error feedback works.

### Ordering

- [x] Experience entries have a deterministic display order.
- [x] Changing the order persists.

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
- [x] Existing Profile functionality remains intact.
- [x] Public portfolio remains intact.

---

## Definition of Done

You should be able to perform this complete workflow:

```
Admin
  ↓
Experience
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
- [Admin Component Architecture](../../standards/admin-component-architecture.md)
