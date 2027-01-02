# Deploying Atlas to Vercel

This guide takes the portfolio (`apps/web`) and the admin (`apps/admin`) from a GitHub repository to two live Vercel projects. The handbook (`apps/handbook`) is optional and deploys the same way as the portfolio.

Both apps already carry their build settings in `apps/<app>/vercel.json`:

- **Build:** `cd ../.. && pnpm turbo run build --filter=@atlas/<app>` builds the app and the workspace packages it uses, including the Prisma client.
- **Skip unchanged:** `npx turbo-ignore @atlas/<app>` cancels a deployment when a push doesn't touch that app or its packages.

---

## 1. Before you start

- The code is pushed to GitHub, with `pnpm-lock.yaml` committed.
- A Neon database exists and has the schema. Run `pnpm --filter @atlas/database db:push` against it once.
- An admin user exists. Run `pnpm --filter @atlas/database db:seed-admin` with `ADMIN_EMAIL` and `ADMIN_PASSWORD` set.
- You have a long random secret for `REVALIDATE_SECRET` (at least 32 characters) and another for `AUTH_SECRET`. To make one:
  ```bash
  node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
  ```

---

## 2. Create the two projects

In Vercel, choose **Add New → Project**, import the repository, and set:

| Setting | Portfolio | Admin |
|---------|-----------|-------|
| Project name | `atlas-web` | `atlas-admin` |
| Root Directory | `apps/web` | `apps/admin` |
| Framework | Next.js (detected) | Next.js (detected) |
| Build / install commands | Leave the defaults; `vercel.json` sets the build | Same |
| "Include files outside the root directory" | On (the default) | On |

Node.js version: leave the default (22.x). The repository requires 20.19 or newer.

---

## 3. Environment variables

Set these under **Settings → Environment Variables** for each project. Use different `DATABASE_URL` values for Preview and Production if you keep separate databases.

### Portfolio (`atlas-web`)

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | The Neon connection string. Without it, the portfolio shows the bundled content. |
| `REVALIDATE_SECRET` | The shared secret. It must match the admin's value. |
| `SITE_URL` | The portfolio's public URL, e.g. `https://akshatmishra.dev`. Leave it unset until you have a custom domain; the Vercel production domain is used. |

### Admin (`atlas-admin`)

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | Same database as the portfolio. |
| `AUTH_SECRET` | Session signing secret, at least 32 characters. |
| `BETTER_AUTH_URL` | The admin's public URL, e.g. `https://atlas-admin.vercel.app`. |
| `PORTFOLIO_URL` | The portfolio's public URL. The admin calls `<PORTFOLIO_URL>/api/revalidate` after every save. |
| `REVALIDATE_SECRET` | The same value as the portfolio. |
| `BLOB_READ_WRITE_TOKEN` | Added automatically when you connect the Blob store (next step). |

---

## 4. Connect the Blob store to the admin

In the admin project, go to **Storage**, select your **public** Blob store, and choose **Connect**. Vercel adds `BLOB_READ_WRITE_TOKEN` for you.

The store must have public access: the portfolio links to uploaded files directly. A private store's token is rejected with a clear error in the upload field.

---

## 5. Deploy, then check

Deploy both projects. Then check:

1. **Portfolio home page:** your database content shows, not the bundled fallback (for example, your published projects are listed).
2. `/robots.txt` **and** `/sitemap.xml`**:** they show your real domain, not `localhost`.
3. **Link preview:** paste the URL into the LinkedIn Post Inspector or opengraph.xyz. You should see the name, role and network-map image.
4. `/resume.pdf`**, or your uploaded resume:** it downloads.
5. **Admin:** sign in. Edit something small, such as the availability note in Settings, and save. The portfolio shows the change within a few seconds.
6. **Admin** `/robots.txt`**:** it disallows everything. The admin should never be in search results.

If saves don't reach the portfolio, check that `PORTFOLIO_URL` has no trailing path and that `REVALIDATE_SECRET` matches in both projects. The admin's function logs show `[portfolio] revalidation failed` with the reason.

---

## 6. Custom domain

Add the domain to the portfolio project under **Settings → Domains**. Then set `SITE_URL` in the portfolio and `PORTFOLIO_URL` in the admin to the new address, and redeploy both.

For the admin, a subdomain such as `admin.yourdomain.com` works the same way. Update `BETTER_AUTH_URL` to match.

---

## Continuous integration

`.github/workflows/ci.yml` runs on every push to `main` and on every pull request: `pnpm install --frozen-lockfile`, typecheck, tests, then a full build. It needs no secrets. Without a database, the portfolio builds from the bundled content.

Vercel builds Preview deployments for pull requests independently of CI.
