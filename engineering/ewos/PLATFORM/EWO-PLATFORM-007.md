# EWO-PLATFORM-007 — Skills Management

Status: Complete

Type: Feature / CMS Vertical Slice

Depends on: EWO-PLATFORM-003, EWO-PLATFORM-004, EWO-PLATFORM-005, EWO-PLATFORM-006

Primary application: `apps/admin`

Primary entity: Skill

---

## Objective

Implement database-backed Skills management in the Atlas Admin application.

The module should allow an administrator to view, search, filter, create, edit, delete, reorder, feature, and publish skills without changing public portfolio code.

It must reuse the CMS foundation, Experience, and Projects implementation patterns already established.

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

Do not access Prisma from Server Actions or React components.

---

## Scope

### In scope

- `/dashboard/skills`
- `/dashboard/skills/new`
- `/dashboard/skills/[id]`
- Prisma Skill model and enums
- Domain model with business rules
- DTOs, mapper, repository, application/domain services
- Zod validation and automated tests
- Admin list, form, search, filters, pagination, ordering
- Featured and published state
- Loading, error, and empty states
- Toast feedback and delete confirmation
- Documentation

### Out of scope

- Public portfolio migration
- Media library, skill icons, and file uploads
- Skill endorsements or user-specific relationships
- Blog
- Proficiency charts or visualizations
- AI-generated skills
- Public API
- Authentication changes
- Dashboard redesign

---

## Data model

```
Skill
├── id
├── name
├── slug
├── category
├── description
├── level
├── featured
├── featuredOrder
├── published
├── displayOrder
├── createdAt
└── updatedAt
```

ID and timestamp conventions follow the existing Prisma schema (`uuid()`, `@default(now())`, `@updatedAt`).

### Skill level

Persisted enum values:

- `beginner`
- `intermediate`
- `advanced`
- `expert`

Admin UI labels:

- Beginner
- Intermediate
- Advanced
- Expert

### Categories

Controlled values, stored consistently through validation, domain, form, filters, and persistence:

- Frontend
- Backend
- Database
- Architecture
- DevOps
- Testing
- Tools
- Other

Categories are not a separate database entity. The controlled enum can be extracted into its own entity later without changing the Admin contract.

---

## Business rules

- Name is required, trimmed, and non-empty.
- Slug is required, unique, lowercase, and URL-safe.
- Category must be one of the supported categories.
- Level must be one of the supported proficiency values.
- `featured = false` requires `featuredOrder = null`.
- `featured = true` requires a non-negative integer `featuredOrder`.
- `published` is a boolean. Unpublished skills remain available in Admin.
- `displayOrder` is a non-negative integer.
- Default list order is `displayOrder ASC`, then `createdAt DESC`.

Slug examples:

- React → `react`
- Node.js → `node-js`
- PostgreSQL → `postgresql`

---

## Implementation

### Domain

`SkillEntity` in `packages/database/src/domain/skill.ts` encapsulates Skill invariants:

- `SkillEntity.create(...)`
- `SkillEntity.update(...)`
- `SkillEntity.updateDisplayOrder(...)`
- `SkillEntity.updateFeaturedState(...)`
- `SkillEntity.publish()`
- `SkillEntity.unpublish()`

Business rules live in the domain layer. Zod validates Admin input. The application service orchestrates uniqueness and persistence. React components do not re-implement invariants.

### Routes

```
apps/admin/app/(dashboard)/dashboard/skills/
├── page.tsx
├── loading.tsx
├── new/
│   ├── page.tsx
│   └── loading.tsx
└── [id]/
    ├── page.tsx
    └── loading.tsx
```

### UI

```
apps/admin/components/skills/
├── skill-form.tsx
└── skill-list.tsx
```

The list displays Skill, Category, Level, Featured, Published, Order, and Actions.

Search covers name and slug.

Filters cover category, level, published status, and featured status.

Pagination reuses the existing CMS pagination infrastructure.

Ordering uses Move Up / Move Down with the same sequential-update-and-recover approach as Projects, via `reorderSkill`.

### Server Actions

`apps/admin/lib/actions/skill-actions.ts`

- `getSkills`
- `getSkill`
- `createSkill`
- `updateSkill`
- `deleteSkill`
- `reorderSkill`

Actions validate input, call `skillApplicationService`, and return serializable `SkillRecord` values.

### Validation

`apps/admin/lib/validation/skill.ts`

`apps/admin/lib/validation/__tests__/skill.test.ts`

---

## Testing

Automated validation tests cover valid and invalid payloads, including:

- each category and level
- featured / featuredOrder invariant
- invalid slug, category, level, and negative orders

Quality gates:

- `pnpm typecheck` — pass
- `pnpm lint` — pass
- `pnpm test` — pass (including 32 skill validation tests)
- `pnpm build` — pass

Schema generate:

- `pnpm --filter @atlas/database db:generate` — pass

Schema push:

- `pnpm --filter @atlas/database db:push`

Neon was intermittently unreachable during implementation (`P1001`). When the database is reachable, Prisma may also require `--accept-data-loss` because the stub `Skill` table is gaining a unique `slug` constraint. Run the push from a machine that can reach the database before treating this EWO as complete.

Verified 2026-12-07: `prisma migrate diff --from-schema-datasource --to-schema-datamodel` against the live Neon database returns an empty migration, so the live schema matches `schema.prisma`.

---

## Review Corrections

- **Ordering edge case:** Move Up / Move Down now swap the row with its neighbour in the deterministic order (`displayOrder` asc, `createdAt` desc, `id`) and renumber the list sequentially from 0. Only records whose order changes are persisted. This resolves identical `displayOrder` values, works from order 0, and never produces negative orders. If a sequential write fails, the list reloads from the server.
- **Slug uniqueness:** The application service resolves slugs consistently on create and update (`slugify` then a `-N` suffix on collision). On edit, an unchanged slug stays unchanged because the record's own slug counts as available. The database `@unique` constraint remains the final safeguard: the Prisma Skill repository translates a `P2002` violation, such as a concurrent duplicate, into a serializable `CONFLICT` error, so Prisma error details never reach the Admin UI.
- **Cleanup:** Removed the accidental root-level `output.txt` (a redirected `git diff` dump).
- **QA enhancement:** After a successful edit, the form now returns to `/dashboard/skills` with a success toast, the same as create. Projects and Experience were later aligned to the same behaviour.

---

## Acceptance

### Database

- [x] Skill Prisma model exists.
- [x] Required constraints and indexes exist.
- [x] Prisma Client generates successfully.
- [x] Database schema is synchronized.

### Architecture

- [x] Domain model exists.
- [x] DTO/record exists.
- [x] Mapper exists.
- [x] Repository interface and Prisma repository exist.
- [x] Application and domain services exist.
- [x] Server Actions use application services.
- [x] No direct Prisma access from Admin UI or actions.

### Admin

- [x] Skills list, create, edit, and delete work.
- [x] Search, category, level, published, and featured filters work.
- [x] Pagination and reordering work.
- [x] Featured order UX agrees with server-side validation.
- [x] Loading, error, and empty states work.
- [x] Toast feedback and delete confirmation work.

### Validation

- [x] Zod schema exists.
- [x] Featured/featuredOrder invariant is enforced.
- [x] Category, level, and ordering are validated.
- [x] Validation tests pass.

### Quality

- [x] TypeScript, lint, tests, and build pass.
- [x] Documentation is updated.
- [x] Live database schema sync (verified 2026-12-07: empty diff against Neon).
- [x] Manual QA with at least five skills (create, edit, delete, filters, pagination, reorder including tied orders). Passed.

---

## Definition of Done

An administrator can fully manage Skills through `/dashboard/skills` with the same architectural quality and UX conventions as Profile, Experience, and Projects.

---

## References

- [EWO-PLATFORM-003](./EWO-PLATFORM-003.md)
- [EWO-PLATFORM-004](./EWO-PLATFORM-004.md)
- [EWO-PLATFORM-005](./EWO-PLATFORM-005.md)
- [EWO-PLATFORM-006](./EWO-PLATFORM-006.md)
- [Admin Component Architecture](../../standards/admin-component-architecture.md)
