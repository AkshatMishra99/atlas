---
name: Atlas Portfolio (Night Transit Network)
description: A career drawn as a transit network. Roles are stations, stacks are lines, shipped systems are interchanges.
colors:
  midnight-ground: "#070b16"
  station-surface: "#0b1223"
  station-surface-secondary: "#101930"
  station-surface-hover: "#16223d"
  enamel-white: "#eef3ff"
  platform-grey: "#b0bbd6"
  tunnel-grey: "#8290b0"
  signal-cyan: "#3ee6ff"
  signal-cyan-hover: "#8af1ff"
  ticket-ink: "#04101a"
  line-magenta: "#ff5bdc"
  line-amber: "#ffb547"
  line-lime: "#b6ff5c"
  line-violet: "#a594ff"
  line-rest: "#34405e"
  rule-subtle: "rgba(150, 175, 230, 0.1)"
  rule-default: "rgba(150, 175, 230, 0.17)"
  rule-strong: "rgba(150, 175, 230, 0.3)"
  day-paper: "#eef2f7"
  day-surface: "#ffffff"
  day-surface-secondary: "#f1f4f9"
  day-ink: "#0a1124"
  day-ink-secondary: "#36415a"
  day-ink-muted: "#59657f"
  day-signal: "#0a7a9f"
  day-ticket-hover: "#1c2742"
  day-line-cyan: "#0891b2"
  day-line-magenta: "#c026d3"
  day-line-amber: "#d97706"
  day-line-lime: "#4d7c0f"
  day-line-violet: "#6d4fd8"
  day-line-rest: "#c3ccda"
  day-rule-subtle: "#dde4ee"
  day-rule-default: "#ccd5e3"
  day-rule-strong: "#a7b3c7"
typography:
  display:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6.4vw, 5.75rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  display-terminus:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 4rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "-0.025em"
  body-lead:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
  station-code:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "0.02em"
rounded:
  station-label: "4px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  tag-x: "8px"
  sign: "24px"
  sign-wide: "32px"
  gutter: "32px"
  stack: "48px"
  map-grid: "56px"
  section: "80px"
components:
  button-ticket:
    backgroundColor: "{colors.signal-cyan}"
    textColor: "{colors.ticket-ink}"
    rounded: "{rounded.md}"
    height: "48px"
    padding: "0 20px"
  button-ticket-hover:
    backgroundColor: "{colors.signal-cyan-hover}"
  button-ticket-day:
    backgroundColor: "{colors.day-ink}"
    textColor: "{colors.day-surface}"
    rounded: "{rounded.md}"
    height: "48px"
  button-ticket-day-hover:
    backgroundColor: "{colors.day-ticket-hover}"
  button-platform:
    backgroundColor: "{colors.station-surface}"
    textColor: "{colors.enamel-white}"
    rounded: "{rounded.md}"
    height: "48px"
    padding: "0 20px"
  button-platform-hover:
    backgroundColor: "{colors.station-surface-hover}"
  station-sign:
    backgroundColor: "{colors.station-surface}"
    rounded: "{rounded.lg}"
    padding: "{spacing.sign}"
  current-stop:
    backgroundColor: "{colors.station-surface}"
    rounded: "{rounded.lg}"
    padding: "18px 20px"
  station-label:
    backgroundColor: "{colors.midnight-ground}"
    textColor: "{colors.platform-grey}"
    typography: "{typography.station-code}"
    rounded: "{rounded.station-label}"
    padding: "4px 6px"
  tech-tag:
    backgroundColor: "{colors.station-surface-secondary}"
    textColor: "{colors.platform-grey}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  status-pill:
    textColor: "{colors.tunnel-grey}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  roundel:
    backgroundColor: "{colors.midnight-ground}"
    rounded: "{rounded.full}"
    size: "12px"
---

# Design System: Atlas Portfolio (Night Transit Network)

## Overview

**Creative North Star: "The Night Transit Network"**

The public portfolio is a city transit system after dark. The ground is midnight navy laid with low raised 56px tiles that lift toward the pointer; content sits on backlit enamel station signs; the current role sits on a short three-stop line ("you are here"); every career stop is a station on a line. The network is the organizing idea, not decoration: roles are stations on a vertical route, stacks are coloured lines, shipped projects are interchanges, and the hero is a live network map of exactly those stations.

Colour is signal. Five line inks (cyan, magenta, violet, amber, lime) exist, but anything at rest sits in a grey line colour; ink arrives only where something is active, current, hovered, focused or targeted by hash. The result is a dark, quiet field that lights up under the visitor's attention: the pointer lights the grid around it, a ring cursor snaps onto interactive targets, and a train marker rides the experience route at the visitor's scroll position.

The daytime theme is the same network printed as a daytime map: cool paper ground, white signs, the same five inks deepened for legibility on light. Density is moderate: generous 80px section rhythm, signs with 24 to 32px interiors, a 75rem stage.

**Key Characteristics:**
- Midnight ground with a 56px map grid that the pointer lights locally.
- Rest in grey, ink on activity: line colours mark only what is live.
- Round roundels as line bullets; vertical route rail with a riding marker.
- Translucent enamel signage panels (85% surface, backdrop blur) over the grid.
- Mono reserved for machine-like transit text: map station codes.
- Night by default; daytime map as a full, deliberate second theme.

## Colors

A near-black navy field with five saturated line inks held back for live states, and one signal cyan that does the system's interactive work.

### Primary
- **Signal Cyan** (`signal-cyan`): the interactive accent at night. Primary ticket button fill, active nav link, link text, focus rings, cursor ring, route rail progress and the riding marker. Hover lifts to Pale Signal (`signal-cyan-hover`). In daytime the accent text and rail become Deep Signal (`day-signal`) while the ticket button turns Day Ink navy (`day-ink`); the cyan fill does not carry into daylight.

### Secondary (the line inks)
- **Line Magenta** (`line-magenta` / `day-line-magenta`), **Line Amber** (`line-amber` / `day-line-amber`), **Line Lime** (`line-lime` / `day-line-lime`), **Line Violet** (`line-violet` / `day-line-violet`), plus Signal Cyan in its line role (`day-line-cyan` in daytime): one per stack line (Frontend, API, Database, Cloud, Identity). Applied through a per-station `--line` variable to roundels, station dots, skill-line rails and the hover glow on station signs.
- **Line Rest** (`line-rest` / `day-line-rest`): the grey every line, roundel and rail shows while nothing is happening.

### Tertiary

### Neutral
- **Midnight Ground** (`midnight-ground`) / **Day Paper** (`day-paper`): page ground beneath the grid.
- **Station Surface** (`station-surface`) / **Day Surface** (`day-surface`): sign and panel fill, used at 85% opacity with backdrop blur.
- **Station Surface Secondary** (`station-surface-secondary`) / (`day-surface-secondary`): tech tags and the contributions half of project signs (at 50%).
- **Station Surface Hover** (`station-surface-hover`): secondary button and row hover.
- **Enamel White** (`enamel-white`) / **Day Ink** (`day-ink`): headings and primary text.
- **Platform Grey** (`platform-grey`) / (`day-ink-secondary`): body copy and descriptions.
- **Tunnel Grey** (`tunnel-grey`) / (`day-ink-muted`): metadata, durations, legend, channel labels.
- **Rules** (`rule-subtle`, `rule-default`, `rule-strong` / `day-rule-*`): blue-tinted hairlines at night, solid cool greys by day. Subtle for sign edges and internal dividers, default for the contact terminus and secondary button, strong for hover.

### Named Rules
**The Rest In Grey Rule.** A line ink appears only on something live: hovered, focused, hash-targeted, the current role, or the visitor's own position. At rest every roundel, rail and station dot is `line-rest`. The two standing exceptions are map furniture, not decoration: the hero line legend (a key must show its colours) and the lit roundel that marks "you are here" (brand mark, "Ride the line").

**The One Signal Rule.** Signal Cyan is the only colour that means "you can act here". Line inks identify lines; they never colour buttons or links.

## Typography

**Display Font:** Geist (with system-ui, sans-serif)
**Body Font:** Inter (with system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, monospace)

**Character:** A tight geometric grotesque set large and close-tracked carries the names, like station signage; a neutral humanist sans does the reading; mono appears only where the world itself would print machine text.

### Hierarchy
- **Display** (600, clamp(3rem, 6.4vw, 5.75rem), 0.95, -0.04em): the name in the hero, once per page.
- **Display Terminus** (600, clamp(2.25rem, 5vw, 4rem), 1, -0.035em): the contact heading at the end of the line.
- **Headline** (600, 2rem rising to 2.5rem from md, 1.1, -0.025em): section headings.
- **Title** (600, 1.5rem, tight tracking): station sign headings (role · company, project name; the featured interchange steps up to 2 to 2.5rem). Category and panel headings drop to 1.125rem.
- **Body Lead** (400, 1.125rem, 1.625): hero value line, section descriptions from md, contact intro. 46 to 62ch.
- **Body** (400, 1rem, 1.625): descriptions in signs, capped at 60 to 65ch. Achievements and contributions run at 0.875rem.
- **Label** (400 to 500, 0.75rem): tech tags, status pills, legend, skill stop names.
- **Station Code** (mono 400, 11px, 1.35, 0.02em): station labels on the network map.

### Named Rules
**The Mono Is Machinery Rule.** JetBrains Mono is for map station codes only. Headings, buttons, tags and body never switch to mono.

**The No Tracked Capitals Rule.** Nothing is set in tracked uppercase except the PDF stub on the ticket button.

## Layout

A 75rem stage (`max-w-[75rem]`) with 32px padding, centred. Sections are separated by an 80px vertical rhythm; within a section the heading sits 48px above its content. Everything above `lg` sits on a 12-column grid: the hero splits 5/12 copy to 7/12 live network (the map bleeds 40px past the right edge); about splits 7/5; experience splits 4/8 with the heading sticky at 112px from the top while the route scrolls beside it; projects run as a 2-up grid where the first, featured interchange spans both columns and splits internally 7/5. Below `lg` everything stacks to one column and the network map becomes a 10:7 figure bleeding to the viewport edge. Sticky nav is 80px tall; every section and station uses scroll margin so hash targets land below it. Every station is addressable by hash (`#station-<id>`).

The background map grid (56px cells, fading out below 55% of the viewport) is fixed behind all content.

## Elevation & Depth

Depth comes from light, not stacking. Signs are flat translucent panels (station surface at 85% with backdrop blur) that let the grid read through; separation is carried by hairline rules. Shadows appear only as emitted light: coloured glows tied to the line or signal colour.

### Shadow Vocabulary
- **Ticket glow** (`box-shadow: 0 10px 30px -12px var(--color-accent-primary)`): the hero primary button.
- **Line glow on sign** (`0 0 0 1px <line 35%>, 0 18px 50px -24px <line>`): station sign on hover, focus-within or hash target, with its border shifting to the line at 70%.
- **Marker glow** (`0 0 0 4px var(--color-accent-subtle), 0 0 22px var(--color-accent-primary)`): the train marker riding the route.

### Named Rules
**The Lit Not Lifted Rule.** Panels never gain a neutral grey drop shadow or move upward on hover. A live sign glows in its own line colour instead.

## Shapes

Gently rounded rectangles for signage and controls, perfect circles for everything that belongs to the network. Buttons are 8px; station signs and skill panels 12px; the contact terminus 16px; tech tags 6px; map station labels 4px. Roundels, station dots, status pills, rails and the route marker are full rounds. The ticket button is cut by a dashed vertical perforation separating its label from a "PDF" stub. Rails are 4px wide, roundels carry 3px rings, experience station dots 4px rings.

## Components

### Buttons
Tactile ticket and platform-edge controls, both 48px tall.
- **Shape:** gently rounded (8px).
- **Primary (ticket):** Signal Cyan fill with Ticket Ink text at night, Day Ink fill with white text by day; 20px label padding, a dashed 35%-current perforation, then a 12px "PDF" stub in 0.75rem semibold tracked caps at 80% opacity. Hover moves to the hover fill; active presses down 1px. In the hero it carries the ticket glow.
- **Secondary (platform):** station surface at 60% with backdrop blur, default rule border, Enamel White text, led by a lit cyan roundel. Hover: strong border, hover surface.
- **Focus:** 2px Signal ring with a 2px ground-coloured offset on every interactive element.

### Chips
- **Tech tag:** 6px corners, subtle rule, secondary surface, Label type in Platform Grey. Static, never interactive.
- **Expertise chip:** full round, default rule, surface at 70%, 0.875rem in primary text.
- **Status pill:** full round, subtle rule outline, Label medium in Tunnel Grey ("In service", "Shipped", "Retired"). The current role uses a filled signal-subtle pill with Signal text ("Current stop").

### Cards / Containers (Station Signs)
- **Corner Style:** 12px (terminus 16px).
- **Background:** station surface at 85% with backdrop blur; project signs split into a main half and a secondary-surface (50%) contributions half divided by a subtle rule.
- **Shadow Strategy:** none at rest; line glow when live (see Elevation).
- **Border:** subtle rule; shifts to the station's line at 70% when live.
- **Internal Padding:** 24px, 32px from md.

### Navigation
Sticky bar, ground at 70% with medium backdrop blur and a subtle bottom rule. Brand is the traveller's photo, a 28px circle with a strong-rule border and object-fit cover (alt empty, the name follows), plus the name in Geist semibold; until a photo is uploaded in admin the photo is replaced by a lit cyan roundel. Links are body text in Platform Grey, hovering to Enamel White; the section in view is Signal Cyan, medium weight. A theme toggle (sun/moon SVG ghost icon button) closes the row. Below md, links collapse behind a ghost menu button into a stacked panel; Escape closes it.

### Current Stop
A station panel (12px, station surface with blur, subtle rule) holding label/value stops (Now, At, Based in, and Status when admin Settings marks you open to new roles) joined by a 3px rail that fades from Signal Cyan to Line Rest. The first stop has a cyan ring with a soft halo and its value in Geist semibold 17px; the others are grey rings with body text. Rows arrive with a 6px rise, 520ms, staggered 110ms; none under reduced motion. The Status stop has a Line Lime ring that pulses softly every 2.4s ("boarding now"); still under reduced motion. Below 480px labels stack over values.

### Company Mark
The company's sign on each experience station, leading the station header (stacked above it below sm). To its right the role is the h3 on its own (20px, 24px from sm), and under it a subline: the company in medium Platform Grey, a dot, the dates in tabular figures, the Current stop pill on the first station, and the station's line roundels pushed to the right. A logo sits on a white 48px-tall tile (6px corners, subtle rule, 8px by 6px padding) in both themes because logos are drawn for light paper; the tile widens up to 128px for wordmarks and the logo keeps its aspect ratio. Without a logo the tile is a 48px square on secondary surface with the company's initials in Geist semibold Platform Grey.

### Contact Channels
In the terminus panel, LinkedIn and GitHub sit in a ruled label/value list: the label in Tunnel Grey, the value is the profile handle (not the URL) in primary text, linking to the full profile with an accessible name of the form "GitHub profile: handle".

### Social Icon Links
Ghost icon buttons for profile links, shared by the hero and the footer: 40px squares (32px in the footer), 6px corners, an 18px glyph in Platform Grey that turns Enamel White on a hover surface, signal focus ring. GitHub and LinkedIn use their filled marks; email and website use 1.75px-stroke outline glyphs. Each link carries an aria-label and title ("GitHub profile", "LinkedIn profile", "Send an email", "Personal website"). The website link hides itself when it points at the portfolio's own host. In the hero the row sits under the CTAs, nudged left so the first glyph aligns with the text edge.

### Project Thumbnail
When a project has a thumbnail in admin, a 16:9 screenshot opens the card's main column: 6px corners, subtle rule, secondary-surface fill while loading, object-fit cover, lazy loaded, alt "{name} screenshot". No placeholder when absent.

### Footer
One quiet row under a subtle top rule: "© year name · Built with Atlas" in Label size Tunnel Grey on the left, GitHub and LinkedIn as small social icon links on the right; it wraps on phones.

### Map Key (signature)
Under the hero map: one sentence saying a line is a skill area that stops at every role and project that used it, a Role/Project marker key (roles are 0.17 rings with a filled core, projects plain 0.11 rings), a row of pill buttons, one per line, and a readout naming the lit line's real stack items and its stops. Hovering or focusing a pill lights that line; clicking pins it until the pointer explores the map. Swatches rest in Line Rest and take their ink only when their line is lit.

### Route (signature)
A 4px rail down the left of the experience list in Line Rest, filled top-down in Signal Cyan to the visitor's scroll progress, with a 10 by 26px pill marker riding it. Each role is a station: a 20px ringed dot in its line ink when current or live, grey otherwise. Achievements are bulleted with 6px dots in the station's live line colour.

### Skill Lines (signature)
Each skill domain is a horizontal line: a 4px rail running through 14px ringed stops, one per skill, label beneath. The whole line inks in its colour on hover or focus within the row.

### Network Map and Pointer Layer (signature)
The hero figure is a live WebGL network of the actual stations, with an SVG fallback, mono station labels on translucent ground chips and a line legend. The fixed background grid gains a 220px lit window and a 480px soft glow at the pointer; a 34px Signal ring follows the pointer (the native cursor stays visible) and snaps to the box and radius of interactive targets, filling with signal-subtle. Pointer effects only run with a live fine pointer.

## Do's and Don'ts

### Do:
- **Do** keep every line element in Line Rest until it is hovered, focused, hash-targeted, current, or marks the visitor's position.
- **Do** give each station a `--line` ink and let roundels, dots, rails and the sign glow read from it.
- **Do** set panels as translucent station surface (85%) with backdrop blur over the grid, edged by a subtle rule.
- **Do** use Signal Cyan (Deep Signal / Day Ink by day) for every actionable thing, and the 2px signal focus ring with ground offset everywhere.
- **Do** set body copy in Inter explicitly (`font-body`) and headings in Geist semibold with negative tracking.
- **Do** reserve mono for map station codes.
- **Do** define every new colour for both the night network and the daytime map.
- **Do** honour reduced motion: no stop arrival animation, no route marker, no canvas fade, instant scroll.

### Don't:
- **Don't** colour buttons, links or headings with line inks; they identify lines, not actions.
- **Don't** give panels neutral drop shadows or hover lifts; a live sign glows in its line colour.
- **Don't** spread tracked uppercase labels or small captions above headings.
- **Don't** light the whole network at once outside the legend; colour everywhere means no colour means anything.
- **Don't** hide the native cursor behind the ring.
