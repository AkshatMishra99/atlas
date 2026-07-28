EWO-PLATFORM-002 — Authentication & Admin Platform Shell
Objective

Establish the production foundation for the Atlas administration platform.

This milestone introduces authentication, route protection, application layout, navigation, session management, and the overall admin experience.

No portfolio CRUD pages are implemented yet.

The outcome should be a secure, scalable admin application that future modules (Projects, Experience, Skills, Blog, Media, etc.) can plug into with minimal additional infrastructure.

Architecture
apps/
    admin/
        app/
            (auth)/
            (dashboard)/
            login/
            unauthorized/
            not-found.tsx

packages/
    database/
    ui/

The public portfolio remains completely unaffected.

Authentication

Use Better Auth.

Requirements:

Email/password authentication
Single administrator account
No public registration
Secure session cookies
Server-side session validation
Production-ready configuration
Support future OAuth providers without architectural changes

Authentication must integrate cleanly with the existing application service architecture.

Protected Routes

Protect every route inside:

app/(dashboard)

Unauthenticated users must be redirected to:

/login

Authenticated users visiting /login should be redirected to the dashboard.

Initial Administrator

Support creation of the first administrator account through a seed script.

The application must never expose public account creation.

The seed should create exactly one administrator if none exists.

Admin Layout

Create a reusable dashboard shell.

Layout:

Sidebar

Top Navigation

Main Content Area

The layout must be reusable for every future page.

Sidebar

Include placeholder navigation for:

Dashboard

Profile

Experience

Projects

Skills

Media

Blog

Settings

Only Dashboard needs to function in this milestone.

The others should exist as disabled or placeholder routes.

Top Navigation

Include:

Project name
Theme toggle
Logged-in user
Logout button

No notifications yet.

Dashboard

Create a professional landing page.

Display summary cards only.

Example:

Projects

Experience

Skills

Media

Last Updated

Values may be placeholder data until CRUD exists.

Theme Support

Support:

Light
Dark
System

Persist the preference.

Reuse the Atlas design tokens.

Error Pages

Implement:

Unauthorized

404

500

Use the Atlas design system.

Session Handling

Implement:

Session refresh
Session expiration
Logout
Invalid session cleanup

No polling.

No unnecessary client state.

Favor server components where appropriate.

Route Structure
login

dashboard

dashboard/profile

dashboard/experience

dashboard/projects

dashboard/skills

dashboard/media

dashboard/blog

dashboard/settings

Only Dashboard should contain real content.

The remaining pages display a simple placeholder.

Database

Extend the existing schema only if required by Better Auth.

Do not modify portfolio entities.

UI

Continue using:

@atlas/ui

Do not introduce another component library.

Performance

Requirements:

Server Components where possible
Lazy-load dashboard content where appropriate
No client-side authentication wrappers
Avoid duplicate session requests
Keep bundle size minimal
Accessibility

All navigation must support:

Keyboard navigation
Focus indicators
ARIA labels
Screen reader announcements where appropriate
Acceptance Criteria
Better Auth configured
Single administrator authentication
Login page
Protected dashboard routes
Session management
Dashboard shell
Sidebar
Header
Theme switching
Logout
Unauthorized page
404 page
Placeholder navigation pages
Existing portfolio unaffected
TypeScript, lint, and build pass
Implementation Constraints
Do not implement CRUD functionality.
Do not create edit forms.
Do not create API endpoints unrelated to authentication.
Do not introduce additional architectural layers beyond the established Repository → Domain Service → Application Service pattern.
Keep all authentication concerns isolated from portfolio rendering.