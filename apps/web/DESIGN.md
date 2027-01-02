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

<!-- impeccable:design-map -->
Name: Atlas Portfolio (Night Transit Network)
Colors: primary: signal-cyan #3ee6ff; secondary: line-magenta #ff5bdc; neutral: midnight-ground #070b16; primary: signal-cyan-hover #8af1ff; primary: day-signal #0a7a9f; secondary: line-amber #ffb547 (+29 more in the sidecar)
Fonts: Geist (display, display-terminus, headline, title); Inter (body-lead, body, label); JetBrains Mono (station-code)
Type sizes: display clamp(3rem, 6.4vw, 5.75rem), display-terminus clamp(2.25rem, 5vw, 4rem), headline 2.5rem, title 1.5rem, body-lead 1.125rem, body 1rem, label 0.75rem, station-code 11px
Spacing: tag-x 8px, sign 24px, sign-wide 32px, gutter 32px, stack 48px, map-grid 56px, section 80px
Radius: station-label 4px, sm 6px, md 8px, lg 12px, xl 16px, full 9999px
North Star: "The Night Transit Network"
Rules:
- The Rest In Grey Rule. A line ink appears only on something live: hovered, focused, hash-targeted, the current role, or the visitor's own position.
- The One Signal Rule. Signal Cyan is the only colour that means "you can act here".
- The Mono Is Machinery Rule. JetBrains Mono is for map station codes only.
- The No Tracked Capitals Rule. Nothing is set in tracked uppercase except the PDF stub on the ticket button.
- The Lit Not Lifted Rule. Panels never gain a neutral grey drop shadow or move upward on hover.
Elevation:
- Ticket glow: 0 10px 30px -12px var(--color-accent-primary)
- Line glow on sign: 0 0 0 1px <line 35%>, 0 18px 50px -24px <line>
- Marker glow: 0 0 0 4px var(--color-accent-subtle), 0 0 22px var(--color-accent-primary)
Don't:
- Don't colour buttons, links or headings with line inks; they identify lines, not actions.
- Don't give panels neutral drop shadows or hover lifts; a live sign glows in its line colour.
- Don't spread tracked uppercase labels or small captions above headings.
- Don't light the whole network at once outside the legend; colour everywhere means no colour means anything.
- Don't hide the native cursor behind the ring.
Do:
- Do keep every line element in Line Rest until it is hovered, focused, hash-targeted, current, or marks the visitor's position.
- Do give each station a `--line` ink and let roundels, dots, rails and the sign glow read from it.
- Do set panels as translucent station surface (85%) with backdrop blur over the grid, edged by a subtle rule.
- Do use Signal Cyan (Deep Signal / Day Ink by day) for every actionable thing, and the 2px signal focus ring with ground offset everywhere.
- (+4 more)
Components (16): Buttons, Chips, Navigation, Current Stop, Portrait, Company Mark, Contact Channels, Map Key (signature), Route (signature), Skill Lines (signature), Ticket Button, Platform Button, Primary Navigation, Station Sign, Tech Tag, Skill Line
Full: .impeccable/design-full.md (read a section when you need its detail)
