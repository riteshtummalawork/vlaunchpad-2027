# V-LaunchPad 2027 design spec (`DESIGN.md`)

**This file is the gospel.** It is the single source of truth for how the V-LaunchPad 2027 site looks and moves.
Every agent and every human reads it before any UI change. If code and this file disagree, the code is wrong.
If this file is silent on something, choose the calmest option and ask; don't invent a new pattern.
Changes to this file need the project owner's explicit OK and a dated entry in the changelog at the bottom.

**Direction: soft grotesk.** The visual reference is [vs-goods.store](https://vs-goods.store): one tight grotesk typeface at very large sizes, a warm sand page, content set in big rounded panels, full-bleed photos with white type over them, dark charcoal bands for emphasis, and a near-empty footer built around a giant wordmark. We take its **structure, type and shape**, not its colours, its motion overload or its pop-up clutter. Colours stay the site's own (§2).

The VIT-AP spec (`/Users/anshulshah/vitap/DESIGN.md`) still supplies the philosophy: one accent, no decorative gradients or glass, sentence case, one orchestrated motion moment, reduced motion respected.

---

## 0. Ground rules

1. **Less on every screen.** The landing page shows the headline idea of each section, not its full content. Detail lives on the inner pages. If a homepage section needs more than ~40 words of body copy, it's doing an inner page's job.
2. **Colours are the site's existing palette only** (§2). No new hues.
3. **Header and footer are kept from the original site.** Only the minimal changes listed in §5.1 and §5.9 are allowed.
4. **Content lives in `src/data/*`.** Components never invent facts. Copy changes need the owner's OK. Leaving a field out of the homepage is fine; deleting it from the data is not.
5. **Never touch backend logic while styling.** `src/lib/supabase.ts`, `src/services/launchpadDb.ts`, `src/contexts/AuthContext.tsx` and the handlers in Register, Portal and Admin are off limits. Change class names and wrappers only.
6. **Accessibility is the floor.** Visible focus, 44px touch targets, AA contrast (including white text on photos), real labels, `prefers-reduced-motion` respected.

## 1. Banned

- `backdrop-filter`, frosted or translucent panels (the original header's light blur is the one grandfathered exception)
- decorative gradients and glows; the only gradient allowed is a bottom fade on a photo where text sits on it
- shadows on cards and panels (a dropdown may have one soft shadow)
- pop-ups, sticky promo bars, cookie-style overlays as decoration
- hairline-ruled "spreadsheet" grids and heavy black borders (the brutalist pass is retired)
- serif display faces; monospace for data (use tabular figures)
- ALL-CAPS eyebrow labels above headings; accenting one word of a headline
- `01 / 02 / 03` numbering on non-sequences
- hover lift or scale on cards, nudging arrows, pulsing dots, scroll-triggered fades
- new marquees (the original header ticker is grandfathered, §5.1)

## 2. Colour tokens (`src/styles/tokens.css`)

Existing hex values only. Use token names; never hard-code hex in components (official third-party logo colours excepted).

| Token | Value | Role |
|---|---|---|
| `--sand` | `#e7e5df` | **Page background.** The ground everything sits on, like the reference's warm grey |
| `--paper` | `#fafaf8` | Main panel surface |
| `--white` | `#fdfcfa` | Cards inside panels, inputs |
| `--stone` | `#f2f1ed` | Secondary card surface inside a paper panel |
| `--ink` | `#14161a` | Text; dark buttons |
| `--muted` | `#525866` | Secondary text |
| `--rule` | `#e2e1dc` | Hairlines and card outlines (rarely needed) |
| `--rule-strong` | `#c8c6bf` | Outlined buttons and chips |
| `--charcoal` | `#16191f` | Dark panels (stats, closing call to action) and footer |
| `--on-dark` / `--on-dark-muted` | `#f5f5f3` / `#a1a7b3` | Text on charcoal and on photos |
| `--accent` | `#a6192e` | The **only** accent: the primary button, the active nav state, focus ring, one highlight figure |
| `--accent-deep` | `#8b1426` | Hover/active of accent elements |

- **Accent budget:** one crimson thing per screen, usually the Register button.
- The navy `#1e3a5f` is retired; its legacy token resolves to ink.
- Red only for errors and green only for success, in forms and the admin desk.

## 3. Type

**One family: Plus Jakarta Sans** (400, 500, 600, 700), loaded in `index.html`. It is the closest free match to the reference's grotesk and the site's original face.

| Role | Size | Weight / tracking / leading |
|---|---|---|
| Display (hero, footer wordmark) | `--text-hero` = `clamp(44px, 10vw, 152px)` | 600, `-0.045em`, line-height 0.92 |
| Section heading (h2) | `--text-h2` = `clamp(36px, 5vw, 72px)` | 600, `-0.035em`, 1.0 |
| Card heading (h3) | `--text-h3` = `clamp(20px, 1.8vw, 26px)` | 600, `-0.02em`, 1.15 |
| Lead | 19px | 400, 1.45 |
| Body | 16–17px | 400, 1.55, max ~60 characters per line |
| Small / meta / chip | 13–14px | 500, normal tracking, sentence case |
| Figures | any | `tabular-nums`, 600, tight tracking |

- Headlines are big and short: aim for 2–6 words. Size, not colour or weight swaps, creates hierarchy.
- Sentence case everywhere; official names keep their casing ("V-LaunchPad", "VIT-AP").

## 4. Shape, layout and spacing

- **Radius scale** (Tailwind's `rounded-*` maps to these): `sm` 6px (chips), `md` 12px (buttons, cards, images), `lg` 12px, `xl` 16px, `2xl` and `--radius-panel` **24px** (panels and the hero).
- **Panels:** every homepage section is a rounded panel (`.panel`) inset from the viewport by `--frame` = 12px (16px ≥ 900px) with the same 12px gap between panels, so the sand page shows as a frame around and between them. Panels are `--paper` or `--charcoal`. No borders, no shadows.
- Inside a panel: container max width 1240px, padding `clamp(28px, 5vw, 72px)`.
- **Cards** (`.card`) sit inside panels: `--white` or `--stone` fill, 12px radius, no border, no shadow.
- Default alignment is left. A single short closing statement may be centred.
- Breakpoints: 600px (phone), 900px (two columns), 1280px (desktop nav, from the original header).

```
 sand ┌───────────────────────────────── 24px radius ─┐
      │  [photo, full bleed]                           │  ← hero panel
      │  V-LaunchPad 2027                (white, huge) │
      │  one line          [Register] [Explore]        │
      └────────────────────────────────────────────────┘
 sand ┌────────────────────────────────────────────────┐
      │  Heading, big        │  short body + one link  │  ← paper panel
      │  [card] [card] [card]   (12px radius, no border) │
      └────────────────────────────────────────────────┘
 sand ┌────────────────────────────────────────────────┐
      │  5        600+        200+      (charcoal)     │  ← dark band
      └────────────────────────────────────────────────┘
```

## 5. Components

### 5.1 Header (kept from the original)
- The original `Navbar.tsx` stays: ticker strip, logo, nav links, dropdowns, VIT-AP logo, Register button, mobile drawer.
- Allowed minimal changes: token colours and font follow §2–3 automatically; fix overlaps or broken states. Nothing else without the owner's OK.

### 5.2 Buttons and links
- `.btn` is 48px tall, 12px radius, 600 weight, padding 0 22px, `white-space: nowrap`.
  - `.btn-primary`: crimson fill, white text. Hover `--accent-deep`.
  - `.btn-dark`: ink fill, white text (secondary on light panels).
  - `.btn-light`: white fill, ink text (on photos and charcoal).
  - `.btn-ghost`: transparent with a 1px `--rule-strong` outline.
- One primary per view. Text links: ink, 600, underline with `underline-offset: 4px`.
- No appended arrows; the external-link icon in the Register button is allowed because it signals a new tab.

### 5.3 Hero
- A full-bleed rounded panel (24px) with the campus photo filling it; a bottom fade to `--charcoal` for legibility.
- Top-left: the host logos (VSB, IIEC, V-TBIF) on a small white rounded plate.
- Bottom-left: the event name in display size in white, one line of supporting text, Register (`.btn-primary`) and Explore (`.btn-light`).
- Height: `min(88svh, 860px)` desktop, `82svh` phone.
- The one load moment: the headline fades in (400ms).

### 5.4 Section heading pattern
- Two columns on desktop: big heading left (h2), a short body (≤ 40 words) and one link or button right, aligned to the heading's baseline area. One column on phone.

### 5.5 Cards and media
- Media frames: fixed ratios (3:2 content, 4:5 portraits, 16:10 gallery), `object-fit: cover`, 12px radius, overflow hidden.
- Hover on a linked media card: the image scales to 1.03 inside its frame (300ms); the card itself doesn't move.
- Missing portrait: `--stone` frame with the person's initials, large, in `--muted`.
- A tag on a card is a small `.chip`: 13px, 6px radius, 1px outline, sentence case.

### 5.6 Figures (stats, countdown)
- Big tabular numbers with a short label under them. No boxes around each number. On charcoal for the stats band; on paper for the countdown.

### 5.7 Lists (editions, schedule)
- Rows, not boxes: year or date large on the left, title and one line on the right, a 1px `--rule` between rows.

### 5.8 Forms (register, portal, admin)
- Labels above fields, 14px 600. Inputs 48px tall, 16px text, `--white` fill, 1px `--rule-strong` border, 12px radius; focus: 3px crimson outline.
- Errors in words, not colour alone.

### 5.9 Footer (kept from the original, decluttered)
Structure taken from the reference; information cut to what a visitor needs:
1. A giant "V-LaunchPad 2027" wordmark in display size, between two hairlines (`--border-footer`).
2. Three short columns: **Contact** (official email, office hours), **Venue** (one line), **Follow** (social links).
3. A bottom line: copyright on the left; Privacy policy and Contact organisers on the right.
- Removed from the footer: the five link columns (they duplicate the header), the unit chips and the subtitle paragraph.

## 6. Images

- Real photos fill their frames, rounded 12px (24px when they are a panel). No tint is required; keep photos natural.
- Text on a photo always sits on the bottom fade and must pass AA.
- Logos: `object-fit: contain`, on `--white`.

## 7. Responsive

| Width | Behaviour |
|---|---|
| ≥ 1280px | Desktop header, two-column section heads, 3–4 card columns |
| 900–1280px | Mobile header (drawer), two-column grids |
| 600–900px | Two-column small cards, single-column text |
| < 600px | One column; 12px panel frame; buttons full width; never any horizontal overflow |

`theme-color` is `#e7e5df` (sand). Respect `env(safe-area-inset-*)`.

## 8. Motion

- One orchestrated moment: the hero headline fade (400ms, `--ease`).
- Hover: image scale 1.03 inside its frame; buttons change colour (150ms).
- Allowed: dropdowns, drawer, tabs, accordion (≤ 250ms), page change (150ms opacity), the countdown's ticking numbers, the original header ticker.
- `RevealText`, `MagneticButton` and `AnimatedCounter` render static.
- `@media (prefers-reduced-motion: reduce)` turns everything off, including the ticker.

| Token | Value |
|---|---|
| `--ease` | `cubic-bezier(.2,.7,.2,1)` |
| `--duration-fast` | 150ms |
| `--duration-base` | 250ms |

## 9. Copy

- Plain, direct, sentence case. Short headings. No exclamation marks, no hype.
- Buttons say what happens ("Register your team", "Explore V-LaunchPad").
- No invented facts or figures. Unknown values are marked `TODO` in `src/data/*` and listed in `AGENT_LOG.md`.

## 10. Code rules

- Use the utilities in `src/styles/global.css`: `.panel`, `.panel-dark`, `.panel-inner`, `.card`, `.media`, `.chip`, `.btn` + variants, `.display`, `.h2`, `.tabular`, and `src/components/ui/SectionHead.tsx`.
- Only Track A (see `AGENT_LOG.md`) edits `tokens.css` and `global.css`; others request changes through the hand-off queue.
- Checks before logging a change: `npm run lint`, `npm run build`, screenshots at 1440px and 390px (capture with reduced motion on, because `html` scrolls smoothly).

## 11. Review checklist

- [ ] Nothing from §1 (grep: `backdrop-` outside `Navbar.tsx`, `gradient` outside the hero fade, `shadow-`, `uppercase`, `font-serif`, `font-mono`)
- [ ] Only §2 colours; one crimson element per screen
- [ ] One typeface; big short headings; ≤ 40 words of body per homepage section
- [ ] Sections are rounded panels on sand; cards have no borders or shadows
- [ ] Focus visible; targets ≥ 44px; white-on-photo text passes AA
- [ ] No horizontal overflow at 390px
- [ ] Reduced motion leaves nothing moving

## 12. Passes

| Pass | Scope | Status |
|---|---|---|
| 1 | Minimal + brutalist reskin | Retired 2026-12-07 at the owner's request ("looks bad") |
| 2 | Soft grotesk (this file), header kept, footer decluttered, homepage decluttered | In progress |
| 3 | Inner pages and portal in the same system (Track B) | Not started |
| 4 | YC-inspired structure (edition outcomes, participant quotes, jury grid) | Parked; needs the owner's OK |

## Changelog

- **2026-12-07:** created (pass 1, minimal + brutalist).
- **2026-12-07:** rewritten for the soft-grotesk direction from vs-goods.store; header restored to the original; footer decluttered; Caslon and ink rules dropped; rounded panels and Plus Jakarta Sans adopted.
