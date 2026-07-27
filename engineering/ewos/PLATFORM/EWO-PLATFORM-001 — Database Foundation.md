EWO-PLATFORM-001 — Database Foundation
Objective

Introduce a shared database package backed by Prisma and PostgreSQL (Neon) without affecting the current portfolio.

The portfolio should continue using the existing static content package until the migration is complete.

Workspace

Create a new workspace package:

packages/database
Configure Prisma
Initialize Prisma in packages/database.
Configure PostgreSQL using DATABASE_URL.
Export a singleton Prisma client.
Ensure the package can be consumed by other workspace packages.
Initial Prisma Schema

Create models for:

User
Profile
Experience
Project
Skill
Contact
Setting

Each model should include:

UUID primary key
createdAt
updatedAt

Use sensible field types and relationships where appropriate.

Repository Layer

Create repositories for:

Profile
Experience
Project
Skill
Contact

Each repository should expose standard CRUD operations.

Repositories should be independent of React and Next.js.

Service Layer

Create services that wrap repository operations.

The services will become the future interface consumed by the portfolio and admin applications.

For this milestone, services may return static data where appropriate, but the structure must support swapping to live database queries with minimal changes.

Admin Scaffold

Create a new application:

apps/admin

Do not place the admin inside apps/web.

Configure it as a Next.js application within the existing Turborepo.

Create a minimal homepage:

Atlas Admin

Portfolio Platform

Coming Soon

No authentication or CRUD yet.

Shared Packages

Ensure both:

apps/web
apps/admin

can consume:

@atlas/ui
@atlas/database
Existing Portfolio

Do not modify the existing portfolio pages beyond what is necessary to support the new architecture.

The portfolio should continue functioning exactly as it does today.

Acceptance Criteria
packages/database created.
Prisma configured.
Prisma client exported.
Initial schema completed.
Repository layer implemented.
Service layer implemented.
apps/admin scaffolded.
Workspace builds successfully.
Existing portfolio remains functional.
TypeScript, lint, and build pass.