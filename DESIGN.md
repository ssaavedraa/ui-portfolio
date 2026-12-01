---
name: Santiago Saavedra — Collider
description: A personal engineering portfolio rendered as a live particle event-display instrument on a near-black detector vacuum.
colors:
  ground: "#08080a"
  panel: "#0e1014"
  ink: "#eef1f5"
  gray: "#c6c6c5"
  muted: "#8893a3"
  ring: "#27394f"
  cyan: "#5ad1ff"
  gold: "#ecc14a"
  steel: "#5b7fb0"
  energy: "#e5484d"
  rule: "rgba(170,196,228,0.12)"
  rule-strong: "rgba(170,196,228,0.22)"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "58px"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 400
    lineHeight: 1.18
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "Spline Sans Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0.06em"
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "24px"
  lg: "40px"
  section: "96px"
components:
  button-cta:
    backgroundColor: "transparent"
    textColor: "{colors.cyan}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 20px"
  button-cta-hover:
    backgroundColor: "rgba(90,209,255,0.10)"
    textColor: "{colors.cyan}"
  chip-tag:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 10px"
  card-readout:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.gray}"
    rounded: "{rounded.none}"
    padding: "36px"
  section-label:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
---

# Design System: Santiago Saavedra — Collider

## Overview

**Creative North Star: "The Detector Readout"**

The site is a particle-physics event display, not a portfolio page. One engineer's work is rendered as a single collision event: threads fire from a central "now" core outward through concentric detector rings, each track colour-coded by the *type* of work it represents. Everything on the surface behaves like instrument chrome — hairline detector rings, tabular readout panels, leader-line labels, a calorimeter energy bank — and the one human mark in the whole machine is the handwritten signature at the top left.

The personality is precise, cool, and legible: a near-black vacuum lets a handful of saturated signal colours do all the talking, and monospace carries every real measurement (years, stack, figures, labels) the way a readout panel would. It is deliberately *not* the flat dark developer portfolio, and deliberately *not* a single-accent-on-slate template. The composition refuses a centred hero: the hero is a two-column split with the statement and signature on the left and the firing instrument on the right. Confirmed anti-references: the generic dark portfolio, one-accent-on-neutral "tasteful AI" minimalism, and anything that reads as template or AI-authored.

Depth is earned, never faked: there are no drop shadows anywhere. Layering comes from tonal panels, hairline rules, a soft radial vacuum glow, and the SVG's own Gaussian bloom on live tracks and the core.

**Key Characteristics:**
- Near-black detector vacuum with multiple signal colours *by type*, never one accent.
- Monospace reserved for real data and labels; grotesque for everything human-readable.
- Zero border radius — sharp corners, square markers, hairline borders throughout.
- A live, interactive SVG event display as the centrepiece; the signature as the sole organic mark.
- Flat by construction: depth from tone, rules, and glow, not shadow.

## Colors

A monochrome near-black ground carrying four saturated signal colours that each encode a *type* of work, plus a cool steel neutral family for structure and text.

### Primary
- **Signal Cyan** (`#5ad1ff`): The arquitectura signal and the system's live/primary accent — the "now" core, the Escríbeme CTA, active nav, primary tracks, focus rings, and text selection. The brightest voice on the vacuum.

### Secondary
- **Signal Gold** (`#ecc14a`): The pagos/ledger and plataforma signal — track family, principle and work markers for payments and platform work.
- **Signal Steel** (`#5b7fb0`): The legacy signal and secondary track blue — leader-line nodes, echo rings, steel tracks, older career stations.
- **Signal Energy Red** (`#e5484d`): The equipo/estándares signal and the *present* marker — the calorimeter energy bank and the "RESIL" principle. Rare and hot.

### Neutral
- **Ink** (`#eef1f5`): Primary reading colour — statement, headings, emphasised values.
- **Signature Gray** (`#c6c6c5`): The signature's own gray; secondary body prose and supporting lines.
- **Cool Muted Steel** (`#8893a3`): Readout labels, mono metadata, inactive nav, captions.
- **Ring Steel** (`#27394f`): Detector rings, modules, ticks — the instrument's structural lines.
- **Detector Vacuum** (`#08080a`): The page ground and header — a true near-black, carrying a faint radial steel glow (`rgba(70,86,112,0.09)`) at top-right.
- **Readout Panel** (`#0e1014`): The one surface a shade above the vacuum, for readout cards.
- **Hairline Rule** (`rgba(170,196,228,0.12)`) / **Rule Strong** (`rgba(170,196,228,0.22)`): Cool-tinted dividers and borders at two weights; the stronger weight marks section breaks and the detector decoration.

### Named Rules
**The Signal-By-Type Rule.** Colour is never decoration — each signal colour names a *type* of work (cyan = arquitectura, gold = pagos/plataforma, steel = legacy, red = equipo/present). A single surface may show all four at once *because each one carries meaning*. Never introduce a colour that doesn't encode a domain, and never recolour a domain for variety.

**The Vacuum Rule.** The ground is a true near-black detector vacuum (`#08080a`), not a slate or charcoal. Signal colours read as light against emptiness; a lifted grey ground would kill them.

## Typography

**Display / Body Font:** Archivo (variable 100–900), with `ui-sans-serif, system-ui, sans-serif` fallback.
**Label / Data Font:** Spline Sans Mono (300–700), with `ui-monospace, SFMono-Regular, monospace` fallback.

**Character:** A tight grotesque set at negative tracking for the human voice (statements, prose, headings), paired with an even monospace that behaves like a measurement readout. The pairing reads as an instrument panel: prose you read, data you scan.

### Hierarchy
- **Display** (600, 36→58px, line-height 1.02, tracking −0.03em): The hero statement only. One per page.
- **Headline** (400, 24→32px, line-height 1.18, tracking −0.025em): The Principios statements — large, quiet, ink.
- **Title** (500, 20→27px, line-height 1.1, tracking −0.02em): Work titles and trajectory station roles.
- **Body** (400, 15→19px, line-height 1.5–1.55): Supporting prose in gray or muted; constrained to ~48–64ch.
- **Label** (400 mono, 11–13px, tracking 0.02–0.08em, tabular): Every readout — section labels, years, stack tags, domain codes, the EVENTO ACTUAL panel, footer. Numbers use `tabular-nums` (`.tnum`).

### Named Rules
**The Readout Rule.** Spline Sans Mono appears *only* on real data and its labels — years, stack, figures, domain codes, section labels, panel keys. It is the measurement grammar, never decorative chrome, and never body prose. Prose is always Archivo.

**The Section-Label Rule.** Section headings are mono, muted, lowercase, prefixed with a slash (`/ trayectoria`). They are the true `<h2>` for their section — a readout tag, not a decorative eyebrow over a separate headline.

## Layout

A single centred column, `max-width: 1180px`, side padding `24px` (mobile) → `40px` (≥768px). The fixed header shares the same gutters.

The hero is a two-column grid (`0.82fr / 1fr` at ≥1024px): statement + signature + EVENTO ACTUAL readout on the left, the firing event display and its DOMINIOS legend on the right. On mobile the instrument stacks above the text (`order` swap). No centred hero.

Vertical rhythm is section-based: `64px` (mobile) → `96px` (≥768px) top-and-bottom per section, with a full-width hairline `rule-strong` rule between sections. Content lists (principios, trayectoria, trabajo) are stacked rows separated by hairline `rule` borders — a single-column ledger, not a card grid. Trajectory rows hang off a vertical rail (`66→128px`) with a square node per station. Line length is held short: statements ~15ch, prose ~48–64ch.

## Elevation & Depth

**No drop shadows anywhere.** The system is flat by construction; depth is tonal and optical. Four devices carry it: (1) a single panel tone (`#0e1014`) lifted one step above the vacuum for readout cards; (2) cool hairline rules at two weights; (3) a faint radial steel glow on the body ground and a `panel-glow` gradient wash on readout cards; (4) the event display's own Gaussian bloom (`feGaussianBlur stdDeviation=3`) on live tracks, the core, and the pulse.

### Named Rules
**The No-Shadow Rule.** Surfaces never cast a shadow. If something must separate from the ground, it does so with a hairline rule, a one-step tonal panel, or glow — never a box-shadow.

**The Glow-Is-Alive Rule.** Bloom belongs only to things that are "live" — the core, firing tracks, the CTA on selection. Static chrome (rings, modules, rules) stays crisp and unglowed.

## Shapes

Zero border radius, everywhere — buttons, panels, chips, and the page all have sharp 90° corners (`border-radius: 0`). Markers are small **squares**, not dots: domain and principle swatches are `9–10px` filled squares; the CTA carries a `7px` cyan square. Borders are hairline (`1px`) in the cool rule tints. The one curved geometry in the system is the SVG event display — concentric circles, curved Bézier tracks, and the circular core — which is allowed precisely because it is the instrument, a world unto itself.

### Named Rules
**The Sharp-Corner Rule.** Nothing in the chrome is rounded. Radius is `0`; "dots" are squares. Curvature exists only inside the event-display SVG.

## Components

### Buttons
- **Shape:** Sharp (`0` radius), outlined.
- **CTA (Escríbeme):** `1px` border in `cyan/60`, cyan text, mono 13px, padding `10px 20px`, with a leading `7px` cyan square. Transparent fill at rest.
- **Hover / Focus:** Fill shifts to `cyan/10` (`background 0.2s`). Focus-visible draws a `2px` cyan outline offset `3px` (global rule).
- There is one button style; links elsewhere are underlined text (see Navigation).

### Chips (stack tags)
- **Style:** Hairline `rule` border, no fill, muted mono 11px, padding `4px 10px`, sharp corners.
- **State:** Static; they label, they don't toggle.

### Cards / Containers (readout panels)
- **Corner Style:** Sharp (`0` radius).
- **Background:** `panel-glow` — a faint cyan→transparent gradient over the `#0e1014` panel tone.
- **Shadow Strategy:** None (see Elevation).
- **Border:** Hairline `rule`, shifting to `rule-strong` on hover. A `3px` domain-colour bar sits flush in the top-left corner (`width: 56px`) marking the card's signal type.
- **Internal Padding:** `24px` (mobile) → `36px` (≥768px).

### Navigation
- **Style:** Fixed top bar on the vacuum ground with a bottom hairline `rule`. Height `72px`. Wordmark (Archivo semibold 14px, hidden < 640px) left; links right.
- **Links:** Archivo 14px. Default muted, hover ink, active cyan — active state carries `aria-current="page"`.
- **Mobile:** Wordmark hides; the nav links remain.

### Event Display (signature component)
The centrepiece: an SVG particle event display (`viewBox 0 0 770 660`). Concentric detector **rings** with a 72-tick dial and rectangular **modules**; a dense spray of curved **tracks** fired from a bright central **core**, each stroked in its domain's signal colour; a red **calorimeter** energy bank on the outer arc; and **leader-line readouts** labelling domains in mono. It is interactive: hovering or focusing a domain in the DOMINIOS legend isolates that domain's tracks (`opacity 1`) and dims the rest (`opacity 0.07`), with a reciprocal square-swatch scale on the legend. A pointer-parallax translates the track layer up to `±16px / ±11px`. It fires on load and breathes ambiently at rest (see sidecar `motion`); every state is disabled under `prefers-reduced-motion`, and all page text renders without JS.

### Named Rules
**The One Human Mark Rule.** The handwritten signature SVG is the single organic, human gesture in the whole instrument. Nothing else is allowed to be hand-drawn, playful, or decorative; the contrast is the point.

## Do's and Don'ts

### Do:
- **Do** keep the ground a true near-black vacuum (`#08080a`) and let signal colours read as light against it.
- **Do** use a signal colour only to encode a work *type* (cyan/gold/steel/red), and show several at once when several types are present.
- **Do** set every real datum — years, stack, figures, labels, section headings — in Spline Sans Mono with tabular numerals.
- **Do** separate content with hairline rules and tonal panels; keep corners sharp (`0` radius) and markers square.
- **Do** reserve glow and motion for things that are "live"; disable all motion under `prefers-reduced-motion` and keep every text legible without JS.

### Don't:
- **Don't** collapse the palette to one accent on neutral, or recolour a domain for variety — that breaks the Signal-By-Type Rule.
- **Don't** add drop shadows, rounded corners, or round "dot" markers; depth is tonal and corners are sharp.
- **Don't** set body prose in the mono face, or set data/labels in Archivo — the two faces have fixed jobs.
- **Don't** add a theme switcher or a light mode; this world is dark-only by construction.
- **Don't** introduce a second hand-drawn or decorative element to compete with the signature.
