# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring managers evaluating a senior software engineer, usually opening the link from LinkedIn, an email or an ATS on a laptop, sometimes on a phone, with a minute or two to decide whether to reach out.

## Product Purpose

The public portfolio of Akshat Mishra (Senior Software Engineer). It exists to turn a recruiter's quick visit into a resume download or a direct contact for a full-time senior role. Success: within the first screen a visitor knows who this is, what he builds, and how to act.

## Positioning

Seven-plus years shipping production systems that a neighbouring portfolio cannot claim: a national identity platform for the Government of Belize, multi-tenant restaurant SaaS used across the US and Canada, and enterprise AWS/GraphQL frontends. The site itself is part of the evidence: it is built on Atlas, his own documented design-system monorepo.

## Operating Context

Visitors skim, then verify: experience timeline, project outcomes, tech stack, resume PDF (`apps/web/public/resume.pdf`), LinkedIn and GitHub. Content is managed in the Atlas admin app (CMS wiring to the public site is pending; today content comes from `content/portfolio/*`).

## Capabilities and Constraints

- Next.js App Router app in a Turborepo monorepo; shared tokens and components in `packages/ui`.
- Light and dark themes with a user toggle; both must stay first-class.
- The public site may use WebGL (Three.js) for an interactive hero, loaded after content, with a static fallback for reduced motion, touch and low-power devices.
- Content must stay readable and indexable without JavaScript effects.

## Brand Commitments

- Requested by the owner: a futuristic, eye-catching public site with a 3D object that reacts to the cursor, a custom cursor follower, and a pointer-lit background. The admin app is internal and keeps its current look.

## Evidence on Hand

Real profile, experience, projects and skills in `content/portfolio/`; resume PDF. Not on hand: professional photo, project screenshots, live demo URLs, testimonials, metrics beyond those in the content files. None of these may be invented.

## Product Principles

1. The recruiter's next action (resume, contact) is never more than one glance away.
2. Spectacle serves credibility: every effect must leave the facts faster to read, not slower.
3. Show shipped work and outcomes, not adjectives.
4. Fast and accessible first; effects are progressive enhancement.

## Accessibility & Inclusion

WCAG 2.2 AA contrast in both themes, full keyboard access, `prefers-reduced-motion` honoured (effects off), custom cursor never hides the native pointer's function on touch or for assistive tech.
