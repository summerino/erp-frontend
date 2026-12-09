---
name: Laras
description: Selaras · ERP Distribusi. A back-office ERP for Indonesian distributors, set like a state-enterprise identity manual.
colors:
  primary: "#0E4D3A"
  secondary: "#4A5A52"
  accent: "#C9A227"
  error: "#B53A22"
  vermilion: "#D9462B"
  info: "#1F5F8B"
  success: "#2E7D4F"
  warning: "#8A6400"
  ink: "#15201B"
  ground: "#F4F3EF"
  surface: "#FFFFFF"
  rule: "#E3E5E0"
  rule-strong: "#D5D8D2"
  row-hover: "#F1F5F2"
  row-active: "#E3EFE9"
  rail-text: "#E7EFEA"
  rail-label: "#CFE0D7"
  rail-muted: "#9FC2B2"
  quiet: "#9DAEA5"
  wait-tint: "#F6EEC8"
  wait-ink: "#6E5810"
  late-tint: "#FBE5DF"
typography:
  display:
    fontFamily: "Archivo, Segoe UI, Arial, sans-serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0em"
    fontFeature: "tnum"
  headline:
    fontFamily: "Archivo, Segoe UI, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: 1.2
  title:
    fontFamily: "Archivo, Segoe UI, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: "Archivo, Segoe UI, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
  small:
    fontFamily: "Archivo, Segoe UI, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
    fontFeature: "tnum"
  label:
    fontFamily: "Archivo, Segoe UI, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: "0.12em"
rounded:
  none: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.none}"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.none}"
  button-error:
    backgroundColor: "{colors.error}"
    textColor: "{colors.surface}"
    rounded: "{rounded.none}"
  nav-rail:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.rail-text}"
    width: "248px"
  top-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    height: "64px"
  division-mark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.label}"
    size: "32px"
  division-mark-page:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.headline}"
    size: "52px"
  kpi-tile:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    padding: "18px 20px"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    padding: "20px"
  status-wait:
    backgroundColor: "{colors.wait-tint}"
    textColor: "{colors.wait-ink}"
    typography: "{typography.label}"
    width: "84px"
  status-late:
    backgroundColor: "{colors.late-tint}"
    textColor: "{colors.error}"
    typography: "{typography.label}"
    width: "84px"
---

# Design System: Laras

## Overview

**Creative North Star: "The State-Enterprise Identity Manual"**

Laras is set like a 1970s Indonesian state-enterprise identity programme: one committed green owns the shell, a strict grid holds every figure, and every module wears its own square two-letter division mark. Screens are light, for daytime office work, dense enough for back-office staff who scan figures and act on documents all day.

Depth comes from rules, not shadows. White work sheets sit on a warm off-white ground, each ruled across the top in green; tables are headed by an ink rule and divided by hairlines. Corners are square everywhere. Colour is rationed: green is the house, vermilion is spent only on what is overdue or wrong, gold is the second data series.

The look refuses the stock blue Material admin template: no grey lifted cards, no rounded chips, no gradients, no illustrated sign-in.

**Key Characteristics:**
- One green (#0E4D3A) for the rail, rules, primary actions, focus and selection.
- Square corners (radius 0) on every component, set once in Vuetify.
- Archivo variable (400-800) on a five-step scale, tabular figures app-wide.
- Labels rank by weight, case and tracking, never by size.
- Square division marks identify modules on the rail, in the top bar and at the page head.

## Colors

A green house on warm paper, with vermilion held back for alarm and gold for the second series.

### Primary
- **Laras Green** (primary): the rail, the 4px rule on cards and KPI tiles, the 2px rule under the top bar, division marks, primary buttons (save, new, search, dialog bars), focus outline, text selection, the first chart series. White on it is 9.8:1.

### Secondary
- **Moss Slate** (secondary): muted text (labels, meta lines, periods, table heads) and secondary buttons (edit, print). 7.3:1 on white, 6.6:1 on the ground.
- **Gamelan Gold** (accent): the second data series (purchases, not-yet-due) and the waiting-state tint. Never carries white text (2.4:1); ink on gold is 6.9:1.

### Tertiary
- **Vermilion** (vermilion): fills and rules only: the third bar of the mark, the overdue KPI tile's top rule, the overdue chart slice. White text on it is 4.3:1, so it never carries small text.
- **Brick** (error): the text-safe vermilion. Error state, delete and cancel buttons, the overdue KPI note, the late status pill text. 5.8:1 on white, 4.8:1 on its tint.
- **Ledger Green** (success), **Harbour Blue** (info), **Turmeric** (warning): Vuetify state roles; success marks active toggles, info marks upload. All carry white text at 5:1 or better.

### Neutral
- **Ink** (ink): headings, figures, crumbs, the 2px rule under table heads. 15:1 on the ground.
- **Kertas** (ground): the app background and the html background before load.
- **Sheet** (surface): cards, tiles, panels, top bar.
- **Hairline** (rule): row dividers, Vuetify dividers, chart grid. **Page rule** (rule-strong): the line under the page head.
- **Row tints** (row-hover, row-active): table row hover and selected rows.
- **Rail tones** (rail-text, rail-label, rail-muted): menu items, group labels, tagline and version on the green rail; 8.4, 7.1 and 5.1:1 on green.
- **Quiet** (quiet): scrollbar thumb and breadcrumb separators only; decorative, 2.3:1, never for text.
- **Status tints** (wait-tint with wait-ink, late-tint with error): the two status pills; the wait tint also backs the demo bar.

### Named Rules
**The One Green Rule.** Green is the only brand colour in the shell. Any page reaches for `primary` before anything else; there is no second accent.

**The Vermilion Rationing Rule.** Vermilion appears only where something is overdue, late, failing or destructive. Fills use #D9462B; any text in that hue uses error #B53A22.

## Typography

**Body Font:** Archivo (self-hosted variable woff2, weights 400-800, latin and latin-ext subsets, with Segoe UI, Arial fallback)

**Character:** One grotesque family does everything, from the 800-weight uppercase wordmark to 13px meta lines; rank is carried by weight and case. Figures are tabular across the whole application.

### Hierarchy
- **Display** (700, 30px, 1.15): page titles, KPI values, the sign-in title and lede. The wordmark is the same size at 800, uppercase, 0.02em.
- **Headline** (800, 20px): the page-head division mark letters and the compact wordmark on narrow sign-in.
- **Title** (700, 15px): panel titles; body text at the 15px root size is 400.
- **Small** (400-600, 13px): meta lines, periods, KPI notes, breadcrumbs, company name, queue rows.
- **Label** (700, 11px, 0.1-0.14em, uppercase): KPI labels, table heads (0.1em), rail group labels, division-mark letters, tagline (600, 0.14em), status pills (0.06em).

### Named Rules
**The Weight-and-Case Rule.** A label is distinguished by weight, case and tracking at 11px, never by a bigger size.

**The Tabular Rule.** Every figure sits on a fixed-width grid (`font-variant-numeric: tabular-nums` on the app root); money columns are right-aligned, and amounts read "Rp" plus a comma-grouped integer with no decimals.

## Layout

A 248px green rail on the left that the top-bar menu button collapses to 72px (marks and icons only, expanding on hover; remembered per browser), a temporary drawer below 1264px, a 64px white top bar ruled 2px green, and content padded 24px 28px (16px 12px under 600px). Every mark and icon sits 36px from the rail edge in both widths, so nothing re-centres while the rail, top bar and page padding move together (240ms, cubic-bezier(0.2, 0.8, 0.2, 1), off under reduced motion); labels fade. Submenu kinds keep one icon each across modules: Data Master `mdi-database-outline`, Transaksi `mdi-file-document-edit-outline`, Laporan `mdi-chart-box-outline`, Utilitas `mdi-cog-outline` (`menuIcon` in `src/configs/divisions.js`).

Each page opens with a head: a square division mark beside the title and a 13px period or context line, closed by a 1px rule. Below it, a 12-column grid with 20px gaps (12px on phones): four KPI tiles at 3 columns each (6 below 1264px, 12 below 600px), then wide 8-column and narrow 4-column panels (both full width below 960px). List and form pages use Vuetify cards on the same ground.

Spacing runs on the Vuetify 8px spacer; observed rhythm is 4, 8, 12, 16, 20, 24. Breakpoints are Vuetify's: 600, 960, 1264, 1904.

## Elevation & Depth

Flat. Content in the main area carries no shadow: cards and data tables have their Vuetify shadows removed and are separated by the ground colour and rules instead. A fixed table header draws its 2px ink rule as an inset box-shadow, which is a rule, not elevation. Floating layers outside the page (menus, dialogs, snackbars) keep Vuetify's default elevation.

### Named Rules
**The Ruled-Not-Lifted Rule.** A sheet is marked by a 4px green top rule, never by a shadow. Nested cards drop the rule.

## Shapes

Square. `$border-radius-root` is 0, so buttons, fields, alerts, menus, chart bars and chart tooltips are all square-cornered. The recurring silhouette is the square tile: the brand mark, the favicon, division marks, the 36px initials avatar, status pills.

## Components

### Laras Mark
A 36x36 green-framed tile on a ground-coloured field holding three horizontal bars: two green, the bottom one vermilion. Sizes in use: 36 (rail, narrow sign-in), 40 (sign-in brand panel), 56 and 64 (overlays). The favicon is the same drawing on a 32 grid.
- **Tuning state:** the one authored motion. While waiting (the server wake-up screen and the load overlay), each bar scales horizontally from its left edge to 40% and back over 1.4s, `cubic-bezier(0.65, 0, 0.35, 1)`, infinite, staggered 0.14s per bar. Off under `prefers-reduced-motion`.

### Division Mark
A square two-letter module code (PJ Penjualan, PB Pembelian, PS Persediaan, AK Akuntansi, and so on; unknown modules fall back to their initials) in 800-weight 11px, 0.04em tracking.
- **On the rail:** a 32x24 outlined box (1px rail-label) beside the uppercase group label. The module that holds the current page is lit: ground fill, green letters, white label.
- **In the top bar:** a 32px green square before the breadcrumb (hidden on the dashboard).
- **At the page head:** a 52px green square, 20px letters.

### Navigation
Rail items are rail-text on green; icons rail-muted. The active item becomes a ground-coloured plate with green text and icon, no ripple tint. The rail opens with the mark, the 30px uppercase wordmark and the tracked tagline, and closes with the version line. The top bar reads `Laras / Module / ... / Page`, the last crumb bold ink, separators quiet; the company name and the initials avatar (36px green square, 800 11px) sit right.

### Buttons
- **Shape:** square (0), weight 700, sentence case, no tracking.
- **Roles by colour:** primary for save, new, search and dialog action bars; secondary for edit and print; error for delete and cancel; success for active toggles; info for upload. Sign-in uses a full-width x-large depressed primary.
- **Text buttons** (e.g. "Buka antrean persetujuan", "Muat ulang") take the role colour on no fill.

### Cards / Containers
- **Card:** white, square, no shadow, 4px green top rule; titles use the card-title class (700, ink, 0 tracking).
- **KPI tile:** white, 18px 20px padding, 4px green top rule (vermilion for an alert tile such as overdue receivables). Label, then a 30px figure with a 13px "Rp" prefix in moss, then a 13px note (brick and 600 on an alert tile). Shows "–" and "Memuat…" while loading.
- **Panel:** white, 20px padding, no rule. Title row is a 15px bold title with a 13px moss qualifier pushed right.

### Tables
Heads: 11px 700 uppercase, 0.1em, moss, 2px ink rule beneath. Rows: 1px hairline dividers, row-hover tint on hover (0.15s). Clickable rows show a pointer and open on Enter.

### Approval Queue and Status Pill
Each queue row is an identity plate: bold document code over a 13px meta line (source · partner, ellipsised), status at the right in one fixed-width column. The pill is 84px wide, 11px 700 uppercase, 0.06em, centred, square: **wait** in wait-tint with wait-ink, **late** (7 days or more) in late-tint with brick text. Text reads "HARI INI" or "N HARI".

### Inputs / Fields
Vuetify text fields at 14px; outlined on sign-in. Focus takes primary; errors take error with Indonesian messages ("Wajib diisi"). Global `:focus-visible` is a 2px green outline offset 2px.

### Charts
Chart.js in Archivo 12px, moss ticks, hairline grid, no axis border. Series order: green, gold, vermilion (vermilion only for overdue). Square bars (max 48px, 22px horizontal), square ink tooltips formatted as Rupiah, legend bottom-left with 12px square keys. Compact axis ticks ("30 jt").

### Overlays
Server wake-up: full green overlay, mark at 64px tuning, one Indonesian status line. Load overlay: ink at 40% with the mark at 56px tuning. Demo bar: wait-tint system bar, wait-ink 600 text.

## Do's and Don'ts

### Do:
- **Do** open every new page with its division mark, title and a 13px context line over a 1px rule.
- **Do** colour buttons by role: primary save/new/search, secondary edit/print, error delete/cancel, success active, info upload.
- **Do** put new cards on the ground with the 4px green top rule; use the card-title class for their titles.
- **Do** right-align money and keep tabular figures; prefix amounts with "Rp".
- **Do** use the 84px status pill for document state so a column of states lines up.
- **Do** use the tuning mark for any waiting state, and honour reduced motion.

### Don't:
- **Don't** add shadows, gradients or rounded corners to anything in the page.
- **Don't** use vermilion for anything that is not overdue, late, failing or destructive, and never set small text in #D9462B.
- **Don't** put white text on gold, or use quiet (#9DAEA5) for text.
- **Don't** raise a label's size to rank it; use weight, case and tracking.
- **Don't** introduce a second typeface or a Material colour name (blue, grey darken-2) in place of a theme role.
