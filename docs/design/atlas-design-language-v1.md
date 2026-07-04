# Atlas Design Language v1

Status: Draft → Review → Frozen

Owner: Akshat Mishra

Last Updated: Sprint 3

---

# Philosophy

Atlas is not a portfolio.

Atlas is a Personal Engineering Platform.

Every screen should communicate:

• Engineering maturity
• Product thinking
• Systems thinking
• Technical excellence
• Attention to detail

The interface should feel intentional rather than decorative.

---

# Inspiration

Primary

- Linear
- Vercel
- Raycast

Secondary

- Stripe
- Apple
- GitHub

Avoid inspiration from:

- Dribbble
- Behance
- Overly animated portfolio websites

Atlas should feel like software, not marketing.

---

# Brand Personality

Atlas should feel:

✓ Calm

✓ Confident

✓ Precise

✓ Technical

✓ Premium

✓ Fast

Never:

✗ Loud

✗ Neon

✗ Gamified

✗ Futuristic for the sake of futurism

✗ Over-designed

---

# Typography

Heading

Satoshi Variable

Fallback

Inter
System Sans

Body

Inter Variable

Fallback

System Sans

Code

JetBrains Mono

Fallback

IBM Plex Mono

Typography principles

Large headings

Comfortable reading

Minimal font weights

Never use more than three font families

---

# Color Language

Primary

Electric Blue

Purpose

Primary actions

Links

Buttons

Focus states

Selection

Secondary

Cyan

Purpose

Hover

Highlights

Gradients

Ambient glow

Accent

Purple

Purpose

AI

Experimental features

Featured content

Danger

Red

Success

Green

Warning

Amber

---

# Theme

Atlas is dark-first.

Light mode exists but is secondary.

Dark mode should always be considered the reference implementation.

---

# Background

Backgrounds should never be flat.

Layers

1. Base color

↓

2. Radial gradient

↓

3. Subtle engineering grid

↓

4. Noise texture

↓

5. Content

Each layer should remain subtle.

Users should notice the atmosphere, not the effect.

---

# Surface Hierarchy

Level 0

Background

Level 1

Surface

Cards

Panels

Navigation

Level 2

Elevated

Dialogs

Dropdowns

Highlighted sections

Level 3

Glass

Rare usage

Hero overlays

Navigation blur

---

# Borders

Borders are structural.

Not decorative.

Prefer

Hairline borders

Soft contrast

Never heavy outlines

---

# Radius

Small

6px

Medium

12px

Large

20px

Pill

9999px

---

# Shadows

Small

Component depth

Medium

Cards

Large

Dialogs

Never use dramatic shadows.

---

# Motion

Fast

150ms

Normal

250ms

Slow

400ms

Hero

800ms

Motion principles

Motion should explain.

Never entertain.

Respect reduced motion.

---

# Spacing

Spacing comes only from design tokens.

Never use arbitrary margins.

Whitespace is a feature.

---

# Icons

Future

Lucide Icons

Style

Outline

2px stroke

No filled icons.

---

# Components

Components should feel

Minimal

Rounded

Balanced

Accessible

No excessive borders.

No visual clutter.

---

# Layout

Reading width

780px

Documentation

960px

Landing

1280px

Ultra-wide

1440px

Everything aligns to these widths.

---

# Accessibility

Minimum AA contrast.

Visible focus states.

Keyboard navigable.

Reduced motion support.

Semantic HTML.

---

# Atlas Signature

Every page should contain subtle branding.

Example

ATLAS

Personal Engineering Platform

This should become recognizable across every page.

---

# Engineering Principles

The design system exists to enable shipping.

Not experimentation.

Every new component must:

Use design tokens

Use typography primitives

Use layout primitives

Use motion tokens

Be accessible

Be documented

No component is exempt.

---

# Freeze Policy

Once Design Language v1 is approved:

Typography freezes.

Colors freeze.

Spacing freezes.

Radius freezes.

Motion freezes.

All future work builds on this foundation.

Changes require an Architecture Decision Record (ADR).

This prevents endless redesigns.