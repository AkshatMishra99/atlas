# EWO-PLATFORM-009 — Admin Completion: Dashboard, Settings, Navigation

Status: In progress (media uploads remain)

Type: Feature / Admin

Depends on: EWO-PLATFORM-008

Primary applications: `apps/admin`, `apps/web`, `packages/database`

---

## Objective

Replace the admin's remaining placeholders with working features, so every admin screen does real work.

---

## Scope

### Dashboard

- Live totals for projects (published and drafts), experience (current role) and skills (shown and category count).
- **Needs attention:** drafts hidden from the site, published projects without highlights, a missing resume link, a missing profile or contact record. Each item links to the record.
- **Recent changes:** the six latest edits across every content type, with relative times.
- A "View live site" link when `PORTFOLIO_URL` is set.
- Data comes from `getDashboardSummary` (session-checked like every other action).

### Settings

Stored as rows in the existing `Setting` table (no schema change), typed in `packages/database/src/site-settings.ts`:

| Field | Key | Used by the portfolio for |
|-------|-----|---------------------------|
| Site title | `site.title` | `<title>`, Open Graph and Twitter titles. Empty uses "<name> — Portfolio". |
| Search description | `site.seoDescription` | Meta, Open Graph and Twitter descriptions. Empty uses the value proposition. |
| Open to new roles | `availability.openToWork` | A lime "Status: Open to new roles" stop in the hero. |
| Availability note | `availability.note` | The line under "Let's connect". |

Missing or malformed rows fall back to defaults, so an empty table is valid. Saving upserts all rows in one transaction and revalidates the portfolio.

### Navigation

- Below `lg`, a menu button opens the sidebar as a slide-in drawer built on a native modal `<dialog>` (focus trap, Escape, inert page). Reduced motion turns the slide off.
- The Blog entry and page are removed. The cms-foundation demo page, its showcase and demo actions are removed.

### Portfolio fixes

- Contact section LinkedIn and GitHub labels are derived from the stored URLs instead of hard-coded text.

---

## Out of Scope

- Media uploads (Vercel Blob): needs `BLOB_READ_WRITE_TOKEN`; tracked as the remaining item of this EWO.

---

## Acceptance

- [x] Dashboard shows live counts, attention items and recent changes.
- [x] Settings save and appear on the portfolio (title, description, status stop, availability note).
- [x] Admin is navigable below `lg`.
- [x] No Blog or demo pages remain.
- [x] `pnpm typecheck` passes; admin tests 99/99 (settings validation, settings storage round-trip, relative time).
- [ ] Media uploads.

---

## Notes

- `apps/admin/vitest.config.ts` became `vitest.config.mts`: Vite 7 is ESM-only and Node 20.14 cannot `require()` it from a CommonJS config.
