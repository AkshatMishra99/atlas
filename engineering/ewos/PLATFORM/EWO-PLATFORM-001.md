EWO-PLATFORM-001 — Portfolio Platform Foundation
Objective

Transform the Atlas portfolio from a static content-driven application into a dynamic platform backed by a PostgreSQL database, Prisma ORM, and an extensible repository architecture.

This milestone establishes the foundation for an admin portal and future content management without modifying the existing portfolio UI.

Architecture Goals

The implementation must separate the application into clear layers:

apps/
  web/
  admin/
  handbook/

packages/
  database/
  content/
  ui/

The portfolio should never access the database directly.

All data access must flow through repositories and services.

Create a New Shared Package

Create a new workspace package:

packages/database

This package will own:

Prisma schema
Prisma client
Database configuration
Repository implementations
Shared database utilities

Export a single Prisma client instance.

Database

Use PostgreSQL with Neon.

Configure Prisma for PostgreSQL.

Create the initial Prisma schema with the following models:

User

Single administrator account.

Fields:

id
email
passwordHash
createdAt
updatedAt
Profile

Fields:

name
title
valueProposition
summary
location
resumeUrl
avatar
createdAt
updatedAt
Experience

Fields:

company
role
startDate
endDate
current
summary
displayOrder
Project

Fields:

title
slug
description
problem
solution
businessImpact
status
featured
published
displayOrder
Skill

Fields:

name
category
displayOrder
Contact

Fields:

email
github
linkedin
website
Setting

Simple key/value configuration table for future extensibility.

Repository Layer

Create repositories for:

ProfileRepository
ExperienceRepository
ProjectRepository
SkillRepository
ContactRepository

Each repository should expose methods similar to:

getAll
getById
create
update
delete

Do not use repositories directly inside UI components.

Service Layer

Create services that compose repository operations.

The portfolio pages should eventually consume services instead of static content.

For now, services may return mock data until migration is complete.

Content Migration Strategy

Do not remove the existing @atlas/content package yet.

Instead:

Keep the current static content.
Create repository and service interfaces.
Prepare the application to swap implementations later.

This allows incremental migration without breaking the portfolio.

Admin Application

Create the initial admin application at:

apps/admin

Display a simple authenticated placeholder page:

Atlas Admin

Portfolio Platform

Coming Soon

Do not implement CRUD yet.

Environment

Add support for:

DATABASE_URL

Prepare the project for future authentication secrets without implementing authentication in this milestone.

Documentation

Update the workspace documentation to include the new database package and describe its responsibility.

Do not add new governance or process documentation.

Acceptance Criteria
✅ packages/database created.
✅ Prisma configured for PostgreSQL.
✅ Initial schema implemented.
✅ Repository layer created.
✅ Service layer created.
✅ Admin application scaffolded.
✅ Existing portfolio remains functional.
✅ No UI regressions.
✅ TypeScript, lint, and build pass.