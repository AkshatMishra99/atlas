# EWO-PLATFORM-004 — Profile Management

Status: Complete

Type: Feature / CMS Module

Depends on: EWO-PLATFORM-003

Primary application: `apps/admin`

Primary entity: Profile

---

## Objective

Implement the first production CMS module for Atlas by connecting the reusable admin framework to the Profile entity.

The Profile module is the reference implementation for future content modules such as Experience, Projects, Skills, and Contact.

---

## Architecture

```
UI
  ↓
Server Actions
  ↓
Zod validation
  ↓
DTO
  ↓
Profile Application Service
  ↓
Profile Domain Service
  ↓
Profile Repository
  ↓
Prisma / PostgreSQL
```

No new architectural layer was introduced.

---

## Deliverables

### Route

- `/dashboard/profile` — single-profile editor (load → edit → save → reload)

### Validation

- `apps/admin/lib/validation/profile.ts`
- Profile-specific Zod schemas at the application boundary

### Server actions

- `getProfile` — loads the single Profile record
- `updateProfile` — validates input, maps to `UpdateProfileInput`, calls the application service

Both return `ActionResult<T>` and never access Prisma directly.

### UI

- Server Component page loads profile via `getProfile`
- Client `ProfileForm` composes EWO-003 primitives:
  - `FormHeader`, `FormSection`, `FormActions`
  - `TextField`, `TextareaField`, `ImagePickerField`
  - `LoadingButton`, toast feedback, field errors

### Fields

Editable fields aligned with the EWO scope and domain nullability:

| Field | Source |
|-------|--------|
| Name | `Profile.name` |
| Title | `Profile.title` |
| Value proposition | `Profile.valueProposition` |
| Summary | `Profile.summary` |
| Location | `Profile.location` |
| Resume URL | `Profile.resumeUrl` |
| Avatar / profile image | `Profile.profileImage` (nullable) |

### Single-profile constraint

- No Create Profile UI
- No Delete Profile UI
- No multi-record list

### Seed

- `packages/database/scripts/seed-admin.mjs` seeds an idempotent Profile row when none exists

### Out of scope (deferred)

- Experience / Project / Skills / Contact CRUD
- Media upload infrastructure
- Public portfolio database migration
- Profile versioning / history / multiple profiles

---

## Acceptance

- [x] `/dashboard/profile` exists
- [x] Existing Profile data can be loaded
- [x] Administrator can edit and persist Profile changes
- [x] Validation, loading, success, and error states are wired
- [x] UI → Server Actions → Application Service → Domain Service → Repository → Prisma
- [x] No Prisma types reach the UI
- [x] Public portfolio remains on static content

---

## References

- [EWO-PLATFORM-003](./EWO-PLATFORM-003.md)
- [Admin Component Architecture](../../standards/admin-component-architecture.md)
