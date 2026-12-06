# EWO-PLATFORM-008 — Portfolio Reads the CMS

Status: Complete

Type: Feature / Platform Integration

Depends on: EWO-PLATFORM-004 through EWO-PLATFORM-007

Primary applications: `apps/web`, `apps/admin`

---

## Objective

Make the public portfolio render the content managed in the admin, and make admin changes appear on the portfolio immediately.

---

## Background

The portfolio read the bundled content in `content/portfolio` through static services, so projects, profile and skills edited in the admin never reached the public site. The database also lacked fields the portfolio displays (experience achievements, project highlights, profile expertise and highlights).

---

## Scope

### Schema (additive only)

| Model | Field | Purpose |
|-------|-------|---------|
| Profile | `introduction`, `coreExpertise`, `careerHighlights`, `technologies` | About section |
| Experience | `achievements` | Bullets under each role |
| Project | `highlights` | Contributions on the project card (falls back to `businessImpact`) |
| SkillCategory | `Cloud` | Cloud skills group |

Applied to Neon with `db:push`; the generated SQL only adds columns with defaults and one enum value.

### Admin

- Experience, Project and Profile forms edit the new fields (one-per-line or comma-separated lists via `textListSchema`).
- New Contact details form on the Profile page (email, GitHub, LinkedIn, website).
- **Security:** every server action now verifies a real admin session (`lib/actions/create-action.ts`). Before this, the middleware only checked that a session cookie existed on `/dashboard` pages, and server actions (public POST endpoints) did no check of their own.
- Content writes use `createMutationAction`, which calls the portfolio's revalidation endpoint after a successful change.

### Portfolio

- `portfolioServices` uses the database services when `DATABASE_URL` is set, and the bundled static services otherwise.
- `lib/portfolio-content.ts` maps entities to the section view models: published projects only, featured first; experience newest first; skills grouped by category. Each part falls back to bundled content on its own if its query fails or returns nothing.
- Content is cached with `unstable_cache` under the `portfolio` tag, revalidated hourly and on demand.
- `POST /api/revalidate` clears the tag. It requires the `x-revalidate-secret` header to match `REVALIDATE_SECRET` (constant-time comparison).

### Data

- `pnpm --filter @atlas/database db:import-content` (dry run) / `--apply`: fills only gaps from the bundled content. It never overwrites or deletes. Projects that exist only in bundled content are created as unpublished drafts.

---

## Out of Scope

- Media uploads (Vercel Blob), Settings, dashboard metrics, admin mobile navigation: follow-up EWOs.
- Blog: removed from scope for launch.

---

## Environment

| Variable | App | Notes |
|----------|-----|-------|
| `PORTFOLIO_URL` | admin | Base URL of the portfolio |
| `REVALIDATE_SECRET` | web, admin | Same value in both. Without it, changes appear within an hour |

---

## Acceptance

- [x] Additive schema applied to Neon; Prisma Client regenerated.
- [x] Admin edits all fields the portfolio displays, including contact details.
- [x] Every admin server action rejects calls without a valid session (tests).
- [x] Successful content writes trigger portfolio revalidation; failed or unauthorised ones do not (tests).
- [x] Portfolio renders database content; drafts are hidden; production HTML contains no raw query data.
- [x] Revalidation endpoint returns 401 without the right secret, 200 with it.
- [x] `pnpm typecheck` and `pnpm test` pass; web and admin production builds succeed.

---

## Notes

- Dev mode streams React debug data, including raw query results, into the page HTML. Production builds do not (verified).
- If every project is unpublished (or every skill), the portfolio shows the bundled content for that section rather than an empty section.
