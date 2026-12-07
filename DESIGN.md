# V-LaunchPad 2027 design spec (`DESIGN.md`)

**This file is the gospel.** It is the single source of truth for how the V-LaunchPad 2027 site looks and moves.
Every agent and every human reads it before any UI change. If code and this file disagree, the code is wrong.
If this file is silent on something, choose the most minimal option and ask; don't invent a new pattern.
Changes to this file need the project owner's explicit OK and a dated entry in the changelog at the bottom.

Lineage: the philosophy comes from the VIT-AP spec (`/Users/anshulshah/vitap/DESIGN.md`). The colours are this site's own. The YC-inspired structure is staged for a later pass (§12).

---

## 0. Ground rules

1. **Current pass: minimal + brutalist.** Type, ink rules and a visible grid carry the design. Nothing is added for decoration.
2. **Colours are the site's existing palette only** (§2). No new hues, no tints of new hues, no gradients.
3. **Skin first, structure later.** In pass 1, restyle existing elements; don't add, remove or reorder sections, pages, routes, links or data. Structural changes happen only when a pass in §12 is approved by name.
4. **Content lives in `src/data/*`.** Components never hard-code event copy. Copy changes need the owner's OK.
5. **Never touch backend logic while styling.** `src/lib/supabase.ts`, `src/services/launchpadDb.ts`, `src/contexts/AuthContext.tsx` and the handlers in Register, Portal and Admin are off limits for a reskin. Only change class names and markup wrappers there.
6. **Respect `prefers-reduced-motion` everywhere** (§8).
7. **Accessibility is the floor, not a feature.** Visible focus, 44px touch targets, AA contrast, real labels.

## 1. Banned (the "do not" list)

- `backdrop-filter`, frosted or translucent panels, glass cards
- gradients of any kind as decoration (including radial "glow" washes over photos)
- shadows (`shadow-*`, `box-shadow`) on anything except a floating menu, and even there prefer a 2px ink border
- border radius other than `0`; `rounded-full` only for avatars, status dots and toggles
- marquees, tickers, auto-scrolling rows, auto-rotating carousels and slideshows
- ALL-CAPS eyebrow labels, wide letter-spacing on small labels, `A · B · C` meta strings as decoration
- accenting one word of a headline in a different colour, italic or weight
- `01 / 02 / 03` numbering on things that are not a real sequence
- icons in coloured circles, hover lift or scale on cards, nudging arrows, pulsing dots
- scroll-triggered fade or slide on text and sections
- monospace fonts; use Public Sans with tabular figures for numbers
- the retired navy (`#1e3a5f`) or any colour not in §2

## 2. Colour tokens (`src/styles/tokens.css`)

Use the token names; never hard-code hex values in components (official third-party logo colours excepted).

| Token | Value | Role |
|---|---|---|
| `--paper` | `#fafaf8` | Page background |
| `--white` | `#fdfcfa` | Raised surfaces (inputs, panels) |
| `--stone` | `#f2f1ed` | The one alternate band. At most one stone band per page section run |
| `--ink` | `#14161a` | Text and **all structural rules** |
| `--muted` | `#525866` | Secondary text, captions, meta |
| `--rule-soft` | `#e2e1dc` | Only for dense data (table zebra lines, form dividers inside a panel) |
| `--accent` | `#a6192e` | The **only** accent: primary button fill, link underline, active nav marker, focus ring |
| `--accent-deep` | `#8b1426` | Hover and active state of accent elements |
| `--deep` | `#16191f` | Footer background |
| `--text-footer` / `--text-footer-muted` | `#f5f5f3` / `#a1a7b3` | Text on `--deep` |

- **Accent budget:** about 5% of any screen. If crimson is on more than a button, a marker and links, cut it.
- Red only for errors and green only for success messages, in forms and the admin desk; never decorative.
- Legacy names (`--bg-*`, `--text-dark*`, `--brand-accent*`, `--border-*`) are aliases kept so old classes keep working. New code uses the role names.

## 3. Type

| Role | Face | Size | Notes |
|---|---|---|---|
| Hero headline | Libre Caslon Text 400 | `var(--text-hero)` = `clamp(48px, 9vw, 140px)` | line-height 0.95, letter-spacing -0.02em, left-aligned. The type is the image. |
| Page title (h1) | Caslon 400 | `var(--text-h1)` = `clamp(40px, 6vw, 80px)` | |
| Section heading (h2) | Caslon 400 | `var(--text-h2)` = `clamp(30px, 3.6vw, 44px)` | |
| Cell/card heading (h3) | Caslon 400–700 | `var(--text-h3)` = 20–26px | |
| Body | Public Sans 400 | 17px, line-height 1.6 | max ~60 characters per line (`max-w-[60ch]`) |
| UI, buttons, nav | Public Sans 500–600 | 15–16px | |
| Meta, captions | Public Sans 400–500 | 13–14px, `--muted` | sentence case, normal tracking |
| Numbers | Public Sans 600 or Caslon | any | `tabular-nums` always |

- Two families only. Caslon italic is allowed for a pull quote only.
- Sentence case everywhere. Logos and official names keep their own casing (e.g. "V-LaunchPad", "VIT-AP").
- Headings are weight 400 by default. Bold Caslon is reserved for small headings (h3 and below).

## 4. Layout and grid

- Container: `.container-editorial`, max width **1240px**, side padding `max(5vw, 16px)`.
- **12-column grid**, left-aligned. Content never centres by default; centre only a single short closing line if the section has nothing else.
- Section padding: `.section-pad` = `clamp(48px, 7vw, 112px)` top and bottom. Generous empty space is the "minimal" half of the style.
- **Rules are the "brutalist" half:**
  - Sections are separated by a 2px `--ink` rule (`.rule-t` / `.rule-b`), not by background colour changes.
  - Groups of items sit in a **ruled grid** (`.rule-grid`): cells share 1px ink lines inside a 2px ink frame. No gaps with floating cards.
  - Section headings sit on the grid with a short label column on the left (desktop): `[ label 3 cols | content 9 cols ]`.
- Breakpoints: **600px** (phone), **900px** (one column ↔ two columns), **1180px** (desktop nav).
- No overlap tricks, no offset/staggered cards, no masonry.

```
┌──────────────────────────────────────────────────────────── 2px ink ─┐
│ Section label   │ Big Caslon heading                                  │
│ (muted, 14px)   │ Body ≤ 60ch                                         │
├─────────────────┴──────────┬──────────────────────┬───────────────────┤ 1px ink
│ cell                       │ cell                 │ cell              │
│ Caslon h3 / body / link    │                      │                   │
└────────────────────────────┴──────────────────────┴───────────────────┘
```

## 5. Components

### 5.1 Buttons and links
- `.btn` + `.btn-primary`: crimson fill, white text, 600, **48px** tall, 0 radius. Hover: `--accent-deep`.
- `.btn` + `.btn-outline`: 2px ink border, ink text, transparent. Hover: inverts (ink fill, paper text).
- One primary button per view. Everything else is outline or a text link.
- Text links: ink or crimson, 600, underlined (`underline-offset: 3px`, 1–2px thickness). Hover: crimson.
- No arrows appended to button text; an existing icon stays the text colour and does not move.

### 5.2 Cells (replaces "cards")
- A cell is a region of a `.rule-grid`: paper fill, ink rules, 0 radius, no shadow.
- Hover/focus (only if the whole cell is a link): `.cell-invert`, an **instant** inversion to ink with paper text. No lift, no scale, no transition.
- Photos inside cells sit in fixed-ratio frames (§6).

### 5.3 Navbar
- White bar, 2px ink bottom rule. Logo left, links right, one primary "Register" button.
- Active link: a 3px crimson bar under the item. Hover: underline.
- Dropdowns: flat paper panel, 2px ink border, no shadow, no blur. Items separated by 1px rules.
- The announcement line is **static text** in a thin ink-ruled strip (no ticker). Link out if there is a target.
- Phone: hamburger stays as built; the drawer is a full-width paper panel with 1px ruled rows.

### 5.4 Hero
- Oversized Caslon event name, one supporting line, date and venue as plain text in a ruled row, one primary + one outline button.
- Image: the tinted campus photo in a framed cell (2px ink border). No 3D scene, no glass, no gradient overlay, no glow.
- One load moment allowed (§8).

### 5.5 Countdown
- One ruled row: four cells, large tabular numbers, muted 14px unit under each. Ticking numbers are the only motion.

### 5.6 Sequences (startup journey, schedule, application steps)
- Real sequences keep their numbers: number in Caslon, cells on a ruled row, connected by the grid rules themselves. No chevrons, no arrows.

### 5.7 Lists of people, sponsors, editions, gallery
- Static ruled grids. Equal frames per row. No carousel, no autoplay, no marquee. If there are more items than fit, they wrap.
- Missing photo: the frame keeps its ratio and shows a `--stone` fill with the person's initials in Caslon.

### 5.8 Page header (`PageHeader.tsx`)
- Paper background, breadcrumb (13px muted, `/` separators), big Caslon h1, one supporting line ≤ 60ch, 2px ink rule below.

### 5.9 Forms (register, portal, admin)
- Labels above fields, Public Sans 14px 600. Inputs 48px tall, 16px text, `--white` fill, 1px ink border, 0 radius. Focus: 3px crimson outline.
- Errors in text (with an icon), not colour alone. Required fields marked in words.
- Status badges: 1px ink outline, 13px text, 0 radius; meaning carried by the words.

### 5.10 Tables and accordions
- Tables: 2px ink header rule, 1px `--rule-soft` row lines, numbers right-aligned and tabular; scroll horizontally on phone inside a 2px-ink frame.
- Accordions (FAQ): ruled rows, Caslon question, `+` rotating to `×` (200ms), height via `grid-template-rows: 0fr → 1fr`.

### 5.11 Footer
- `--deep` background, footer text tokens. Link columns on a grid separated by 1px rules in `--border-footer`. Copyright and legal line at the bottom on its own ruled row.

### 5.12 Loader
- `LaunchLoader` shows only if the app isn't ready within 400ms, once per session, and never delays a ready page. Mark + wordmark, fade out ≤ 300ms.

## 6. Images

- Every photo is in a **fixed-ratio frame** (`aspect-ratio` + `object-fit: cover`): 3:2 content, 4:5 portraits, 16:9 banners.
- Frames have a 2px ink border when they stand alone, or sit flush inside a ruled cell.
- Photos get the `.tinted` wrapper (grayscale 0.3, contrast 1.05, crimson multiply at 0.18). Never on logos or posters with text.
- Logos: `object-fit: contain` on a `--paper` or `--white` frame. The official logo background colours in `LogoMark.tsx` are allowed.

## 7. Responsive

| Width | Behaviour |
|---|---|
| ≥ 1180px | Desktop nav inline, label/content split, 3–4 column ruled grids |
| 900–1180px | Two-column grids |
| 600–900px | Two-column grids for small cells; prose single column |
| < 600px | One column; the hero headline still dominates; buttons full width; no horizontal overflow, ever |

Use `env(safe-area-inset-*)` on iOS. `theme-color` is `#a6192e`.

## 8. Motion

- Animate only `opacity` and `transform`.
- **One orchestrated moment per page load:** the hero headline fades in (400ms, `--ease`). Nothing else animates on load or on scroll.
- Hover states are **instant** (brutal): colour swaps, no transitions on cells and buttons.
- Allowed motion that answers an action: dropdown open (150ms opacity), drawer, accordion (200ms), page change (150ms opacity).
- `RevealText` and `MagneticButton` are kept for API compatibility but render static.
- Removed: 3D hero scene, magnetic buttons, scroll reveals, ticker and gallery marquees.
- `@media (prefers-reduced-motion: reduce)` turns everything off, including the countdown's tick transitions.

| Token | Value |
|---|---|
| `--ease` | `cubic-bezier(.2,.7,.2,1)` |
| `--duration-fast` | 150ms |
| `--duration-base` | 200ms |

## 9. Copy

- Plain, direct, sentence case. Facts over adjectives. No exclamation marks.
- Buttons say exactly what happens: "Register your team", "Upload pitch deck", not "Submit" or "Get started".
- Errors say what went wrong and how to fix it; they don't apologise.
- No invented facts or figures. Unknown values are marked `TODO` in `src/data/*` and listed in `AGENT_LOG.md`.

## 10. Code rules

- Tailwind classes with token variables (`text-[var(--ink)]`) or the utilities in `src/styles/global.css` (`.btn`, `.rule-grid`, `.cell-invert`, `.rule-t`, `.tinted`, `.tabular`).
- Only **Track A** (see `AGENT_LOG.md`) edits `tokens.css` and `global.css`. Others request changes through the hand-off queue.
- When you touch a file, remove dead classes and marketing-style comments; don't change behaviour.
- Checks before you log a change: `npm run lint`, `npm run build`, `npm run test:qa`, and screenshots at 1440px and 390px.

## 11. Review checklist (run before every commit)

- [ ] No banned item from §1 (grep: `backdrop-`, `gradient`, `shadow-`, `rounded-` other than `rounded-full`, `uppercase`, `tracking-wide`, `animate-`)
- [ ] Only §2 colours; one primary button per view
- [ ] Caslon headings, Public Sans body, tabular numbers
- [ ] Sections divided by ink rules; groups in ruled grids
- [ ] Focus visible on every interactive element; targets ≥ 44px
- [ ] Phone (390px) has no horizontal overflow
- [ ] Reduced motion leaves nothing moving

## 12. Passes (roadmap)

| Pass | Scope | Status |
|---|---|---|
| 1 | Minimal + brutalist reskin of every page (this file) | In progress |
| 2 | YC-inspired structure: hero footnote quote, single stat line, then-and-now edition cards with edition codes, participant quotes, "jury were founders first" grid, sponsor logo wall, plain closing CTA, directory-style menu, footer tagline | Not started; needs the owner's OK |
| 3 | To be decided with the owner | — |

## Changelog

- **2026-12-07:** created. Pass 1 rules: existing palette, Caslon + Public Sans, 0 radius, ink rules, no decorative motion.
