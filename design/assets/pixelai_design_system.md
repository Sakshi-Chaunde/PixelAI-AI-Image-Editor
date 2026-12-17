---
name: "PixelAI Design System"
description: "Dark-first, precision-crafted SaaS design system for PixelAI, an AI-powered image editing platform."
---

# PixelAI Design System

## Overview

PixelAI is a dark-first, precision-crafted AI image editing SaaS platform built for creators, designers, marketers, and product teams. The interface pairs deep obsidian canvases (`#09090F`, `#10101A`, `#141421`) with electric violet (`#8B5CF6`) and indigo (`#6366F1`) accents so user photography and visual edits remain the undisputed focal point.

- **Design Style:** Minimalist dark-first SaaS with selective glassmorphism on floating toolbars and modal overlays, crisp 1px hairline borders, and smooth rounded corners.
- **Target Audience:** Digital creators, e-commerce sellers, UI designers, and marketing teams who need fast, studio-grade AI image transformations.
- **Emotional Response:** Focused, capable, fast, and uncluttered—like a modern creative studio rather than a generic web template.

## Colors

PixelAI preserves the brand's exact dark-first palette while pairing every interactive surface with WCAG AA compliant foreground roles.

- **Brand Surfaces:** Main background `#09090F`, sidebar `#10101A`, and card surface `#141421` create a quiet, low-glare studio environment where edited images pop naturally.
- **Brand Accents:** `primary-purple` (`#8B5CF6`), `secondary-blue` (`#6366F1`), and `accent` (`#A78BFA`) highlight active tools, AI actions, and focus rings.
- **Accessible Interactive Roles:** `primary` (`#7C3AED`) with `on-primary` (`#FFFFFF`) ensures >= 4.5:1 text contrast on primary buttons, while `on-surface` (`#F8FAFC`) and `on-surface-variant` (`#94A3B8`) keep body and metadata crisp on dark cards.
- **Semantic Status:** `success` (`#22C55E`) is reserved strictly for completed operations, compression savings, and positive status indicators.

```yaml
colors:
  primary-purple: "#8B5CF6"
  secondary-blue: "#6366F1"
  accent: "#A78BFA"
  main-background: "#09090F"
  sidebar-background: "#10101A"
  card-background: "#141421"
  main-text: "#F8FAFC"
  secondary-text: "#94A3B8"
  success: "#22C55E"
  on-success: "#052E16"
  warning: "#F59E0B"
  on-warning: "#451A03"
  error: "#EF4444"
  on-error: "#1C1C1C"
  primary: "#7C3AED"
  on-primary: "#FFFFFF"
  primary-container: "#23005C"
  on-primary-container: "#E9DDFF"
  secondary: "#4F46E5"
  on-secondary: "#FFFFFF"
  secondary-container: "#1E1B4B"
  on-secondary-container: "#E1E0FF"
  surface: "#09090F"
  on-surface: "#F8FAFC"
  surface-container-low: "#10101A"
  surface-container: "#141421"
  surface-container-high: "#1C1C2E"
  surface-container-highest: "#26263B"
  on-surface-variant: "#94A3B8"
  outline: "#33334D"
  outline-variant: "#1F1F33"
  scrim: "#000000"
```

## Typography

PixelAI uses **Inter** across all display, headline, title, body, and UI label roles for crisp legibility at dense studio scales, paired with **Source Code Pro** for pixel dimensions, file sizes, zoom percentages, and credit counters.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 64px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Inter"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.8px
  display-md-mobile:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.3px
  headline-sm:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

PixelAI uses a **4px base grid** with an **8px primary rhythm**.
- **Marketing & Landing:** Fixed max-width container (`1280px`) with generous section spacing (`64px`–`96px`) and clean 12-column grids.
- **SaaS Dashboard & Workspace:** Full-bleed application shell with a `240px` left navigation sidebar (`#10101A`) on desktop, collapsible drawer on tablet, and compact bottom/top navigation on mobile.
- **Image Editor Workspace:** Three-pane studio layout with a compact left tool rail (`220px`), expansive central canvas (`flex-1`), and right inspector panel (`280px`), plus a docked bottom action bar.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved primarily through **tonal surface stepping** (`#09090F` -> `#10101A` -> `#141421` -> `#1C1C2E`) paired with **1px hairline borders** (`outline-variant` `#1F1F33` or `outline` `#33334D`). Selective glassmorphism (`backdrop-blur-md` with semi-transparent dark surfaces) is reserved for floating editor toolbars, sticky headers, and modals. Heavy drop shadows are avoided.

## Shapes

Smooth, modern rounded corners unify cards, inputs, and buttons:
- Small badges, chips, and icon buttons use `6px`–`8px` (`DEFAULT`).
- Cards, inspector panels, and dropdowns use `12px` (`md`) to `16px` (`lg`).
- Hero visual frames and pricing cards use `16px` (`lg`) to `24px` (`xl`).
- Pills, avatars, and toggles use `full`.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel crisp, immediate, and studio-grade. Buttons and tool items respond in `120ms` (`state-change`), while panels and drawers enter with a smooth deceleration curve (`220ms`). Only `transform`, `opacity`, and color properties are animated.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Confident, concise, and creator-focused. Speak directly to visual outcomes ("Remove background", "Compress to 142 KB") rather than marketing fluff.
- **Capitalisation:** Sentence case for body copy, labels, and tooltips; Title Case for navigation items, tool names, and primary CTAs.
- **Action Labels:** Always use clear verb-object pairs (`Start Editing Free`, `Remove Background`, `Download PNG`, `Apply Changes`, `Buy Credits`).
- **Numbers & Units:** All credit counts, pixel dimensions, file sizes, and percentages use `tabular-nums` (`mono-md` / `mono-sm`) for effortless scanning.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
