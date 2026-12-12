# V-LaunchPad 2027 design spec (`DESIGN.md`)

**This file is the gospel.** It is the single source of truth for how the V-LaunchPad 2027 site looks and moves.
Every agent and every human reads it before any UI change. If code and this file disagree, the code is wrong.
If this file is silent on something, choose the calmest option and ask; don't invent a new pattern.
Changes to this file need the project owner's explicit OK and a dated entry in the changelog at the bottom.

**Direction: calm, flush, photo-led** (pass 3, 2026-12-07). Layout and sizes follow the VIT-AP University site (localhost:3000, source `/Users/anshulshah/vitap`): full-width sections that sit flush against each other, alternating paper and white with a 1px rule between them, modest headings (30–44px), small radii, crisp photos with no text over them. From [vs-goods.store](https://vs-goods.store) we keep only the tight grotesk typeface and the full-bleed photo hero. Colours stay the site's own (§2).

**Signature: one moving element.** The page is quiet and even; two things move on their own: the hero's rolling photo columns (§5.3, owner 2026-12-08) and the countdown band's rolling digits. Everything else moves only when someone acts: the gallery expanding, a photo opening. **Big fonts and big sizes are off the table** (owner, 2026-12-07): no heading above 44px except the hero (72px max).

The VIT-AP spec (`/Users/anshulshah/vitap/DESIGN.md`) still supplies the philosophy: one accent, no decorative gradients or glass, sentence case, one orchestrated motion moment, reduced motion respected.

---

## 0. Ground rules

1. **Less on every screen.** The landing page shows the headline idea of each section, not its full content. Detail lives on the inner pages. If a homepage section needs more than ~40 words of body copy, it's doing an inner page's job.
   - **Homepage budget (pass 4):** nine sections at most: hero, countdown, about + figures, journey, why participate, editions, speakers, partners, gallery. Each carries one idea and at most one link. No summaries or descriptions where an inner page already has them.
2. **Colours are the site's existing palette only** (§2). No new hues.
3. **Header and footer are kept from the original site.** Only the minimal changes listed in §5.1 and §5.9 are allowed.
4. **Content lives in `src/data/*`.** Components never invent facts. Copy changes need the owner's OK. Leaving a field out of the homepage is fine; deleting it from the data is not.
5. **Never touch backend logic while styling.** `src/lib/supabase.ts`, `src/services/launchpadDb.ts`, `src/contexts/AuthContext.tsx` and the handlers in Register, Portal and Admin are off limits. Change class names and wrappers only.
6. **Accessibility is the floor.** Visible focus, 44px touch targets, AA contrast (including white text on photos), real labels, `prefers-reduced-motion` respected.

## 1. Banned

- `backdrop-filter`, frosted or translucent panels (the header's blur was removed on 2026-12-07; there are no exceptions)
- decorative gradients and glows; the only gradient allowed is a bottom fade on a photo where text sits on it
- shadows on cards and panels (a dropdown may have one soft shadow)
- pop-ups, sticky promo bars, cookie-style overlays as decoration
- hairline-ruled "spreadsheet" grids and heavy black borders (the brutalist pass is retired)
- serif display faces; monospace for data (use tabular figures)
- eyebrow labels of any case above or beside headings (status tags, numbering, kickers; owner, 2026-12-08: put real details such as a role or team code under the heading in muted text instead); accenting one word of a headline
- `01 / 02 / 03` numbering on non-sequences
- hover lift or scale on cards, nudging arrows, pulsing dots, scroll-triggered fades
- new marquees, except the original header ticker (§5.1), the hero's rolling photo columns (§5.3) and the gallery's photo marquee (§5.11)
- carousel arrow or dot buttons; a carousel moves by itself and offers only a pause toggle
- summaries, descriptions or second buttons in homepage sections (pass 4)
- card grids on the homepage where a type list would do (titles, names, partners); see §5.7
- poster-scale or "giant" headings (retired in pass 3); any heading above 44px except the hero
- rounded panels floating on a coloured page with gaps between them (retired in pass 3); sections are flush

## 2. Colour tokens (`src/styles/tokens.css`)

Existing hex values only. Use token names; never hard-code hex in components (official third-party logo colours excepted).

| Token | Value | Role |
|---|---|---|
| `--sand` | `#e7e5df` | Retired as the page background in pass 3 (the page is `--paper`). Kept as a token only |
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
| Hero headline | `--text-hero` = `clamp(40px, 5vw, 72px)`, class `.display` | 600, `-0.035em`, 1.02 |
| Section title (h2) | `--text-h2` = `clamp(30px, 3.2vw, 44px)`, class `.h2` | 600, `-0.025em`, 1.1 |
| Card or item heading (h3) | `--text-h3` = 22px, class `.h3` | 600, `-0.015em`, 1.25 |
| List line (why participate, edition titles, journey tabs) | `--text-list` = `clamp(18px, 1.4vw, 22px)`, class `.list-line` | 600, `-0.015em`, 1.3 |
| Lead | 19px | 400, 1.45 |
| Body | 17px | 400, 1.55, max ~60 characters per line |
| Caption / meta / chip | `--text-caption` = 13px (labels 13–15px) | 500, normal tracking, sentence case |
| Stat figures | `clamp(40px, 4.5vw, 56px)` | `tabular-nums`, 600 |
| Countdown digits | `clamp(32px, 4vw, 48px)` | `tabular-nums`, 600 |
| Footer wordmark | `clamp(32px, 6vw, 80px)` | 600 |

- The scale runs caption 13 → body 17 → lead 19 → list 18–22 → h3 22 → h2 30–44 → hero 40–72. Size, not colour or weight swaps, creates hierarchy.
- `--text-poster` and `.poster` are retired: both now resolve to the h2 style so older markup doesn't break. Don't use them in new code.
- Headings stay short (2–8 words) and use `text-wrap: balance`.
- Sentence case everywhere; official names keep their casing ("V-LaunchPad", "VIT-AP").

## 4. Shape, layout and spacing

- **Radius scale:** `sm` 6px (chips, buttons), `md` and `lg` 6px (cards, images, inputs), `--radius-panel` **0** (sections and the hero are square and flush).
- **Sections are flush.** `.panel-stack` has no gap or padding; each `.panel` is full width with a 1px `--rule` top border, alternating `--paper` and `--white` (`.panel:nth-child(even)`). `.panel-dark` is charcoal. The countdown is the one crimson band.
- **Section padding:** `--section-y` = `clamp(36px, 5vw, 72px)` top and bottom (the VIT-AP site's value). Slim bands (countdown, partners) use less.
- **One content edge.** `.panel-inner` uses the same `max-width: var(--container-max)` and `padding-inline: var(--gutter)` as the header's `.container-editorial`, so the header logo, every heading and every list start at the same x. The hero's content uses `.container-editorial` too.
- **Cards** (`.card`) have a `--white` or `--stone` fill, 6px radius, no border, no shadow. On the homepage the only card left is the journey's detail panel.
- Default alignment is left. A single short closing statement may be centred.
- Breakpoints: 600px (phone), 900px (two columns), 1280px (desktop nav, from the original header).

```
┌──────────────────────────────────────────────────────┐
│ [campus photo, full bleed, square edges]             │ ← hero
│ V-LaunchPad 2027 (72px)      [Register] [Explore]    │
├──────────────────────────────────────────────────────┤
│ Countdown to the summit    100 │ 10 │ 42 │ 27  (crimson, rolling)
├──────────────────────────────────────────────────────┤
│ Section title (44px)                      [Action]   │ ← paper
│ short intro                                          │
├──────────────────────────────────────────────────────┤ 1px rule
│ Section title                             [Action]   │ ← white
└──────────────────────────────────────────────────────┘
```

## 5. Components

### 5.1 Header (kept from the original)
- The original `Navbar.tsx` stays: ticker strip, logo, nav links, dropdowns, VIT-AP logo, Register button, mobile drawer.
- Allowed minimal changes: token colours and font follow §2–3 automatically; fix overlaps or broken states. Nothing else without the owner's OK.
- Changes made so far (each one is a minimal change):
  - 2026-12-07: background is solid `--sand` instead of translucent white with blur, so the header reads as part of the page frame. A 1px `--rule-strong` bottom line appears only after scrolling, to separate it from content passing under.
  - 2026-12-07: ticker text "VIT-AP UNIVERSITY" set in sentence case ("VIT-AP University").
  - 2026-12-07: content edge confirmed equal to the panels' edge (§4).
  - 2026-12-07 (pass 3): background changed from `--sand` to `--paper` to match the flush page; a 1px `--rule` bottom line always, `--rule-strong` after scrolling.
  - 2026-12-07 (pass 4, owner asked to declutter): five items only: **About▾** (About V-LaunchPad, Organisers, FAQs, Contact), **Competition▾** (tracks, eligibility, prizes, team portal, verification desk), **Schedule**, **Speakers**, **Editions**. Portal, Sponsors, Team, Contact, Mentors and Gallery left the top bar; Sponsors, Team, Mentors and Gallery are reached from the footer, Portal and Contact from the dropdowns.
  - 2026-12-07 (pass 4): the bar uses the full width: V-LaunchPad logo at the left, the five items spread evenly (`flex-1 justify-evenly`) across the middle, the VIT-AP logo and Register together at the right. Link text 15px. The mobile drawer reads the same list.
  - 2026-12-07 (pass 5, owner: "break the justification", chose edge to edge): the five items use `justify-between`: the first starts 24px after the V-LaunchPad logo and the last ends 24px before the VIT-AP logo.
  - 2026-12-08 (pass 6, owner: "edge to edge still not followed", confirmed full screen width): the bar no longer sits in the 1240px column. It runs the full screen width, 40px from each edge at ≥ 1280px (`--gutter` below). The links keep `justify-between` with 48px clear of both logos.
  - 2026-12-08 (pass 6, owner: "separate the jointness between VIT-AP University and Register Now"): the right cluster is the VIT-AP logo, a 1px × 32px `--rule-strong` divider, a **Sign in** text link (15px, ink; **Dashboard** when signed in) and Register, with 32px gaps. The mobile drawer shows Sign in / Dashboard as a ghost button above Register.
  - 2026-12-08 (owner: "revamp the navbar and work on animations when switching pages"): motion only, layout unchanged. On desktop a `--stone` pill follows the pointer between the five items, and the active item loses its soft crimson fill for a 2px crimson underline; both glide between items (shared `layoutId`, spring). Dropdowns fade and drop 6px (200ms, `--ease`) with their links staggered, keep one soft shadow (§1), and show a 2px ink edge on the hovered link. The mobile drawer slides in from the right (250ms) with its rows staggered, groups open by height (250ms) and the chevrons rotate. No header shadow, no blur.

### 5.2 Buttons and links
- `.btn` is 48px tall, 6px radius, 600 weight, padding 0 22px, `white-space: nowrap`.
  - `.btn-primary`: crimson fill, white text. Hover `--accent-deep`.
  - `.btn-dark`: ink fill, white text (secondary on light panels).
  - `.btn-light`: white fill, ink text (on photos and charcoal).
  - `.btn-ghost`: transparent with a 1px `--rule-strong` outline.
- One primary per view. Text links: ink, 600, underline with `underline-offset: 4px`.
- No appended arrows; the external-link icon in the Register button is allowed because it signals a new tab.

### 5.3 Hero
**Rework, 2026-12-08 (owner's sketch, motion after vs-goods.store).** `HeroSection.tsx`.
- The photo field on `--charcoal` runs the full width; a slim white **host strip** sits directly under it (2026-12-12).
- **Photo field:** nine photos (`src/data/heroImages.ts`; placeholders are crops of the campus photo until the real ones arrive) in a 3×3 field: three columns, each tile sized so exactly three fill the height (`calc((100cqh − 40px) / 3)`), 6px radius, 10px charcoal gaps. **On load** the columns race upward like film through a gate and settle into the aligned grid (1.6–1.9s, staggered). **At rest** the grid is still and aligned. **Only when scrolling down** the columns roll, tied to the scroll position: left and right up (1.1 and 1.4px per px scrolled), middle down (0.9px); back at the top the grid is aligned again. A flat charcoal dim plus the bottom fade keeps the white text legible.
- **On the photos, bottom-left:** the event name at hero size (72px max) in white, one line of supporting text ("Pitch your venture in one of 5 tracks at VIT-AP University, Amaravati. March 18–19, 2027.", track count from `COMPETITION_TRACKS`, city and dates from `EVENT_CONFIG`), then two **button cards** side by side (stacked on phones), title only: crimson "Register Now" (label from `LINKS_CONFIG.registration`) and white "Explore V-LaunchPad". 6px radius, 18px semibold, 64px tall. **Hover/focus** (generated with AnimatedWebs, ported): a deeper fill sweeps in from the left, the title rolls up to a second line ("Start your application" / "See tracks and prizes"), and an arrow eases in at the right; 350ms, no lift, scale or glow. Reduced motion: the line swaps without sliding.
- **Host strip** (`HostStrip.tsx`, 2026-12-12, owner, settled in Duet): the three host logos (`HOST_LOGOS`: VSB, IIEC, V-TBIF) in full brand colour (no white or filtered versions, no ticker) in three equal ruled cells on `--white`, on the `.container-editorial` width, under a 1px `--rule-strong` top line. From sm the strip is one row: a plain sentence-case "Co-hosted by" (15px, `--muted`, vertically centred, on the same left edge as the hero title), then the three logos, with full-height 1px `--rule` lines between all four cells. On phones the label sits on its own line (13px) above the three logos. (2026-12-12, owner: the first version's small-caps label sitting on the top rule "looks bad".) Cell height 72 / 80 / 94px (phone / sm / lg). Logo heights, VSB / IIEC / V-TBIF: 24 / 28 / 38px on phones, 32 / 36 / 48px from sm, 40 / 46 / 62px from lg, set in each logo's `className` in `src/data/hostLogos.ts`. No motion. The hero and the strip share one wrapper element so the homepage's paper/white alternation (`.panel:nth-child(even)`) is unchanged.
- Top-left: nothing (edition label removed 2026-12-08 with all eyebrows).
- Height: `min(100svh − nav − 95px, 820px)` desktop (95px = the 94px strip plus its top rule) (2026-12-12: so the host strip lands on the first screen of short laptops such as 1366×768 and 1440×900), `min(78svh, 100svh − nav − 98px)` (min 560px) below lg, so the strip with its label line shows on phones too.
- **Reduced motion:** the columns stand still as a 3×3 grid.
- The one load moment: the headline fades in (400ms).

### 5.4 Section heading pattern (`SectionHead.tsx`)
- Left block: the title (`.h2`, max 24ch) with the intro (≤ 40 words, muted, max 60ch) under it.
- Right: the actions, aligned to the bottom of the left block.
- On phones: title, intro, then actions.
- On charcoal panels pass `dark` for the muted intro colour.

### 5.5 Cards and media
- Media frames: fixed ratios (3:2 content, 4:5 portraits, 16:10 gallery), `object-fit: cover`, 6px radius, overflow hidden.
- Hover on a linked media card: the image scales to 1.03 inside its frame (300ms); the card itself doesn't move.
- **Speakers are photo cards** (pass 3): four columns (two on phones), each a 4:5 `.media` frame, then the name (18px, 600) and the organisation (15px, muted). The homepage shows the first four.
- Until a photo exists, the frame shows a `--stone` fill with a thin lucide `User` glyph in `--rule-strong`. No initials. To add a photo, put the file in `public/assets/speakers/<id>.jpg` and set `photoSrc` in `src/data/speakers.ts`; alt text is the person's name.
- A tag on a card is a small `.chip`: 13px, 6px radius, 1px outline, sentence case.

### 5.6 Figures (stats, countdown)
- **About figures (pass 4, official-only since pass 6):** one row of three figures under the About title, spread across the full width with 1px `--rule` dividers: **5** editions completed, **600+** 5th-edition teams (both from `EVENT_CONFIG.stats`) and **5** venture tracks (counted from `COMPETITION_TRACKS`). Only official figures on the homepage: anything marked proposed or subject to confirmation (such as the prize pool) stays on its inner page. `clamp(36px, 4vw, 52px)`, tabular, label 15px muted. **Count-up (owner, 2026-12-08):** when the row is 60% on screen, each figure counts from 0 to its value once (1.4s, fast start, soft landing; suffix such as `+` stays); screen readers get the final value; reduced motion shows the value at once (`CountUp`). The countdown has its own band (§5.10).

### 5.7 Lists (type-led, replaces card grids)
- **Editions (pass 4):** one strip of six years across the full width (3×2 on phones), 2022 → 2027: the year (22px, tabular) and the edition label (13px, muted); 2027 in crimson as "upcoming". Titles live on `/previous-editions`. 2026-12-08 (owner: "why 6 editions of founders? senseless"): heading is **"V-LaunchPad since 2022"**. **Photo on hover (owner, 2026-12-08):** on devices that can hover, hovering or focusing a year raises a 260px 4:3 photo from that edition (radius `--radius-md`) above it, and moving along the strip slides it across (shared `layoutId`, spring); it may sit over the heading while shown. Until an edition has `photos`, a crop of the campus photo stands in. Reduced motion: no slide or rise.
- **Why participate (index + feature panel, 2026-12-08, owner: "arrange the cards in a different manner not the … grid"):** on desktop (≥1024px) a two-part layout, 5:7. Left: a numbered index of the six benefits between 1px `--rule` lines (number 13px tabular, muted, crimson when open; title 17px 600, muted until open or hovered; a small crimson arrow slides in beside the open row). Right: one `--charcoal` feature panel (`--radius-md`, min-height 360px, 40px padding) showing the open benefit: its icon in a 56px crimson square, a large faint number top right, then at the foot the title (28px, 600, white), the `description` (16px, `--on-dark` at 80%) and the `status` with a crimson dot. Below 1024px there is no panel: each row shows its icon in a 36px square, and the open row expands in place with its description and status. **Progress line (2026-12-12, owner: "the red line should rep a progress line"):** a 2px crimson line on the open row's bottom rule fills left to right: linearly over the 2.6s while the list opens items in turn, and in 450ms (`--ease`) when a row is hovered or focused, then stays full while the cycle is held. Leaving restarts the line and the timer together on that row. Reduced motion: the line shows full, no fill.
- **Journey (pass 4, details added in pass 5):** a timeline across the full width: six numbered 27px ink dots on a 1px `--rule-strong` line, each with the stage title (17px, 600) and its date (13px, muted). One text link to `/competition`. **Hovering, keyboard-focusing or tapping a stage expands it in place**: on desktop its column grows (`flex-grow` 1 → 2.6) and the others narrow; on phones it grows downward. The open stage's dot turns crimson and its `summary` (15px, muted) and `deliverable` (13px) appear.
- **Expand-in-place rules (both lists):** one item open at a time; each item is a `<button>` with `aria-expanded` and `aria-controls`; pointer hover and keyboard focus (`:focus-visible` only) open it, a click or tap toggles it, leaving the list closes it. The detail uses the `grid-template-rows: 0fr → 1fr` technique with opacity, 300ms `--ease`; `motion-reduce:transition-none` makes it instant. Data comes from `src/data/competition.ts` and `src/data/event.ts`; no new copy.
- **2026-12-08 motion rework (owner: "make switching and hovering polished, smooth and clean"):** nothing changes size on hover any more.
  - *Journey, desktop:* six equal columns; the stages are tabs (`role="tab"`, arrow keys, Home/End). **Details show only on hover** (owner, 2026-12-08): at rest there is no panel. Hovering a stage (after a 90ms pause, so a sweep across doesn't flicker), keyboard-focusing or clicking it moves a 2px ink ring onto its dot (shared `layoutId`, spring), turns the dot crimson, and eases a `--stone` detail panel open under the timeline (350ms, `--ease`). Moving to another stage slides the panel's content 24px in the direction of travel while its height eases to fit; a notch on the panel follows the stage. The timeline and panel are one hover area, so the pointer can move onto the panel; leaving both (140ms grace) or tabbing out eases the panel shut. This replaces the `flex-grow` widening.
  - *Journey, red rush (owner, 2026-12-08):* on desktop, moving from one stage to another sends a 3px crimson streak along only that stretch of the line (quick start, hard brake, 0.19–0.32s by distance; owner 2026-12-08: "going to 2 to 3 … show the 3rd instantaneously", so the panel content swaps in 140ms and hovering a stage while one is open switches at once); once it lands it fades back to the line's usual colour (450ms), so red shows only during the move, never while resting on a stage. The new stage's dot fills crimson from the bottom up as the streak lands (160ms) and stays crimson while open; on phones the dot fill plays on tap. Reduced motion: no streak, the dot changes at once.
  - *Journey, phones:* an accordion; a tap opens one stage at a time (height 300ms), all closed at first.
  - *Why participate:* **opens itself in turn** (owner, 2026-12-08; kept through both rearrangements): while the section is at least 35% on screen, the benefits open one after another every 2.6s, looping; a 2px crimson line under the open row fills over that time. On desktop **hovering a row opens it at once** and the pointer anywhere over the section holds the cycle; leaving lets it carry on from the open item. Keyboard focus opens a row and holds the cycle; click, tap or Enter also opens one. The panel content swaps with a short rise and fade (300ms, `--ease`, wait mode); on phones the row expands (350ms). Reduced motion: no cycle, no transitions. Heading: **"What V-LaunchPad gives you"** (owner chose it, 2026-12-08). This is the page's third ambient motion (§8).
  - Reduced motion: `MotionConfig reducedMotion="user"` (SiteLayout) drops the slides and springs; content still swaps.
- **Ideate / Validate / Launch:** removed from the homepage in pass 4 (the hero's tagline already says it).
- **Partners:** a slim panel with a `.lead` label "Partners", the action on the right, and a row of logos (40px tall) or names (20px, 600) with the category muted under each. No cards.

### 5.8 Forms (register, portal, admin)
- Labels above fields, 14px 600. Inputs 48px tall, 16px text, `--white` fill, 1px `--rule-strong` border, 6px radius; focus: 3px crimson outline.
- Errors in words, not colour alone.

### 5.9 Footer (kept from the original, decluttered)
Structure taken from the reference; information cut to what a visitor needs:
1. A "V-LaunchPad 2027" wordmark at `clamp(32px, 6vw, 80px)` (reduced in pass 3), between two hairlines (`--border-footer`).
2. Three short columns: **Contact** (official email, office hours), **Venue** (one line), **Follow** (social links).
3. A bottom line: copyright on the left; Privacy policy and Contact organisers on the right.
- Removed from the footer: the unit chips.
- Pass 4: Sponsors & Partners and Organising Team (with Mentors and Gallery) are reached from the footer's link columns now that they've left the top bar. The footer's current layout is the owner's own edit; leave it alone unless asked.
- 2026-12-08 (owner asked): the watermark stays behind the columns as before. The "Official Portal" and "VIT-AP University" links left the brand column, where the watermark's strokes cut through them, and now sit in the bottom line before Privacy policy as plain text links with a small `ArrowUpRight` (they open a new tab).

### 5.10 Countdown (`CountdownBand.tsx`, `ui/FlipDigit.tsx`)
- A full-width crimson band (`--accent`, `--text-on-accent` text): the screen's one accent block and the page's one ambient motion.
- Left: "Countdown to the summit" (h3) and the date. Right: days, hours, minutes, seconds, separated by 1px white/25% dividers, 13px labels.
- Each digit rolls when it changes: the old digit slides up and out, the new one slides in from below (300ms, `--ease`, clipped to the digit's box). Only digits that change move.
- Screen readers get one `aria-label` with the full remaining time; `role="timer"`, `aria-live="off"`, so it never chatters.
- Reduced motion: plain numbers that update in place.

### 5.11 Gallery (`GalleryPreviewSection.tsx`, `ui/GalleryViewer.tsx`)
- **Marquee (pass 4):** one full-width row of 16:10 photos (72vw on phones, 40vw ≥ 640px, 30vw ≥ 1024px, max 460px) that moves left by itself in an endless loop (two copies of the row, `translateX(-50%)`, 45s, linear). No scrollbar, no arrows.
- **Pausing:** the loop pauses while the pointer is over it, while keyboard focus is inside it and while the viewer is open. **No Pause / Play toggle** (removed 2026-12-12 at the owner's request: it read as an eyebrow beside the heading; the owner accepted that touch users cannot stop the loop, which falls short of WCAG 2.2.2). The second copy is `aria-hidden` and its buttons are out of the tab order.
- **Viewer (the expansion):** clicking a photo opens a full-screen charcoal viewer; the photo grows out of its thumbnail (shared `layoutId`). Close button, Esc and backdrop close it; arrow keys and the side buttons step through every photo; focus moves to the close button, stays inside, and returns to the thumbnail on close. Page scroll is locked while open.
- **Reduced motion:** no marquee; the photos sit in a static grid (two columns, three ≥ 1024px) on the content edge, and the viewer opens instantly.
- The section head carries one "Open the gallery" text link and nothing else.

### 5.12 Inner pages (pass 5)
The owner allowed Track A to bring the inner pages in line. Rules for every page under `src/pages/`:
- **`PageHeader.tsx`:** a flush band (`--stone` or `--paper`) starting `--nav-height` + 40px from the top with `--section-y` below. Breadcrumb at 13px: muted links, the current page in ink (`aria-current="page"`). Title at `--text-h1` (36–56px), weight 600, `-0.03em`. Subtitle `.lead`, muted, max 60ch. No reveal animation.
- **Section padding:** `py-[var(--section-y)]`; no `py-20 md:py-28` style values.
- **Weights:** 600 for headings, 700 at most anywhere; no `font-extrabold` or `font-black`.
- **No appended arrows** on buttons or links; `ArrowUpRight` only where a link opens a new tab.
- **Radii:** cards and panels use `rounded-[var(--radius-md)]` (6px); no `rounded-xl/2xl/3xl`.
- No ALL-CAPS labels; nothing larger than the h1 except the homepage hero.
- Register, Portal and Admin: class names only; handlers and data flow are off limits (§0.5).
- **Status (pass 6):** done for every page: header, padding, weights, arrows, radii, casing. Still open: many inner-page cards keep a 1px border (§4 says cards have none) and some use crimson code labels ("TRK-01", "Phase 01"); left for a pass with the owner.

### 5.13 Sign in (demo, pass 6)
- **Placeholder auth.** At the owner's request sign-in uses two hardcoded demo accounts in `src/config/demoAuth.ts` (participant and organiser). They ship in the client bundle and are readable by anyone: never put a real password there, and replace them with the Supabase sign-in (already wired in `AuthPanel.tsx`) before launch. The Supabase `AuthProvider` is untouched; the demo uses its own `DemoAuthProvider` (`src/contexts/DemoAuthContext.tsx`) with the session in `localStorage` (`vlp-demo-session`).
- **`/sign-in`:** `PageHeader` ("Sign in"), then one form at most 420px wide: Email and Password labels above 48px inputs, a primary "Sign in" button. Error under the form, in crimson, announced (`role="alert"`): "That email and password don't match a team account. Check both and try again." Inputs get `aria-invalid` and `aria-describedby`. The demo accounts are listed under the form **only in development** (`import.meta.env.DEV`). Signed-in visitors go straight to the dashboard.
- **`/dashboard`:** replaced in pass 7 by the signed-in area (§5.14).

### 5.14 Signed-in area (pass 7)
- **Layout:** `AccountLayout` (`src/components/account/`) guards every `/dashboard/*` route (signed out → `/sign-in`; after Sign out → home). Desktop: a 220px side menu that stays in view (team name, team code, page links, a quiet "Sign out" text link) beside the page. Phones: the menu becomes a row of tabs above the page and Sign out a ghost button at the end. The active link has a `--stone` fill and semibold text. Page content has its own loading boundary so the menu never blanks.
- **Page title:** `AccountHeading`, an h2-sized h1 with one muted line under it and a `--rule` below. No `PageHeader` band in this area.
- **Overview (`/dashboard`):** one stone panel with the single next action (upload the deck, or "Pitch deck received" once it's in), then ruled rows: application status (`VERIFICATION_LABELS`), shortlist progress (the three `SHORTLIST_LABELS` stages as a numbered list, since it is a real sequence: done = ink check, current = crimson, later = outlined) and the summit date and venue. Then text links to the schedule and FAQs.
- **Team & venture (`/dashboard/team`):** read-only. Members as ruled rows (name, role and year, email), then the venture as label/value rows (track, category, venture, problem, solution). Changes go through the Contact page.
- **Pitch deck (`/dashboard/deck`):** empty state is a dashed panel with "Choose file". Once uploaded: file icon, name, size, upload time, "Waiting for review", with Replace and Remove. Files are checked with `validateDeckFile()` from `launchpadDb.ts`, and its message shows in crimson (`role="alert"`). The deadline is January 23, 2027, from the journey data.
- **Organiser:** Overview (a stone panel with the count of registrations to review and decks waiting, and a button to the desk, then the summit) and the Verification desk (§5.15); team pages redirect to Overview.
- **Demo data:** `src/data/demoTeam.ts` holds made-up registrations (the team account's is id 1) shaped like a real `registrations` row (every value says "Demo"), and `useDemoDeck` keeps only the deck's name, size and time in this browser. To go live, swap these for `getMyRegistration()` and `uploadTeamPitchDeck()`; the layouts need no change.

### 5.15 Verification desk in the signed-in area (pass 8)
- **Where:** `/dashboard/desk`, organisers only (others go to Overview), in the side menu as "Verification desk". The live `/admin` desk is untouched (Supabase reviewer sign-in, backend rules) and stays at its own address until the demo is swapped for real data.
- **Filters:** a row of status pills with counts (All, To review, Verified, Changes requested, Not eligible), 40px tall, full radius, ink when on (`aria-pressed`). Then a search field (team, code, venture, lead), a track menu and an "Export CSV" ghost button. A status line reads "Showing n of N teams." and announces saves.
- **List:** one ruled row per team (name, code, track, category; status with a dot: outlined = to review, ink = verified, crimson = changes requested, muted = not eligible; a chevron). The row expands in place to its review panel, the same pattern as §5.7. Empty result: "No teams match these filters." with Clear filters.
- **Review panel:** stone fill, two columns at ≥ 1024px. Left: venture, institution, lead, team size, problem, pitch deck, last reviewed. Right: Application (four radios), Pitch deck checked (disabled with no deck), Shortlist and Finale fee menus stacked, Note to the team, "Save decision". Choosing the finale shortlist with no fee shows "Finale teams owe the finale fee, so saving sets it to due." and saving applies it, as `reviewRegistrationAsAdmin()` does.
- **Closed loop:** decisions on Demo Team show on the team's own pages: application status, the note under it, the current shortlist step ("Not Advanced" replaces the steps), and "Checked by the organising team" on the deck. Demo decisions live in this browser (`useDemoRegistrations`, key `vlp-demo-reviews`).

## 6. Images

- Real photos fill their frames, rounded 6px (square when they are full bleed, like the hero). No tint is required; keep photos natural.
- Text on a photo always sits on the bottom fade and must pass AA.
- Logos: `object-fit: contain`, on `--white`.

## 7. Responsive

| Width | Behaviour |
|---|---|
| ≥ 1280px | Desktop header, two-column section heads, 3–4 card columns |
| 900–1280px | Mobile header (drawer), two-column grids |
| 600–900px | Two-column small cards, single-column text |
| < 600px | One column; sections flush to the screen edge; buttons full width; never any horizontal overflow |

`theme-color` is `#fafaf8` (paper). Respect `env(safe-area-inset-*)`.

## 8. Motion

- One orchestrated moment: the hero headline fade (400ms, `--ease`).
- Hover: image scale 1.03 inside its frame; buttons change colour (150ms).
- Allowed: dropdowns, drawer, tabs, accordion (≤ 250ms), page change (150ms opacity), the original header ticker.
- 2026-12-08 (owner asked): **page change** is now exit-then-enter: the old page fades out (150ms), the window jumps to the top, the new page fades in and rises 8px (300ms, `--ease`). Moves inside `/dashboard` keep its side menu still. A 2px **ink** line sweeps across the top of the screen on each route change (600ms; ink, not crimson, for the accent budget; not on first load). `MotionConfig reducedMotion="user"` drops every transform with reduced motion, leaving short fades. Files: `src/App.tsx` (`AnimatedRoutes`), `SiteLayout.tsx`, `animations/RouteProgressBar.tsx`, `navigation/Navbar.tsx`.
- Pass 3 additions: the countdown's rolling digits (§5.10) and the viewer opening from its thumbnail (answers a click, §5.11).
- Pass 4: the gallery marquee is the second ambient motion; it pauses on hover, focus, the toggle and an open viewer, and is off with reduced motion (§5.11).
- Pass 5: expand-in-place details on the journey and why-participate lists (answer hover, focus or tap; 300ms; instant with reduced motion, §5.7).
- 2026-12-08 (owner asked): the why-participate list opens its items in turn every 2s while on screen; third ambient motion, held by hover or focus, off with reduced motion (§5.7). The same day the owner kept this open animation and asked for the cards to be rearranged; now an index with a feature panel (§5.7).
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

- Use the utilities in `src/styles/global.css`: `.panel-stack`, `.panel`, `.panel-dark`, `.panel-inner`, `.card`, `.card-stone`, `.media`, `.chip`, `.btn` + variants, `.display`, `.h2`, `.list-line`, `.h3`, `.lead`, `.text-link`, `.tabular`, and the components `ui/SectionHead.tsx`, `ui/FlipDigit.tsx`, `ui/GalleryViewer.tsx`. `.poster` is retired (§3).
- Custom classes live inside `@layer components` so Tailwind utilities (for example `pt-[…]`, `!py-8`) can override them. Don't add unlayered component classes.
- Only Track A (see `AGENT_LOG.md`) edits `tokens.css` and `global.css`; others request changes through the hand-off queue.
- Checks before logging a change: `npm run lint`, `npm run build`, screenshots at 1440px and 390px (capture with reduced motion on, because `html` scrolls smoothly).

## 11. Review checklist

- [ ] Nothing from §1 (grep: `backdrop-` outside `Navbar.tsx`, `gradient` outside the hero fade, `shadow-`, `uppercase`, `font-serif`, `font-mono`)
- [ ] Only §2 colours; one crimson element per screen
- [ ] One typeface; big short headings; ≤ 40 words of body per homepage section
- [ ] Sections are flush and full width with a 1px rule between; cards have no borders or shadows
- [ ] No heading above 44px except the hero (72px max)
- [ ] Header logo and section headings share one left edge at 1440 and 1280
- [ ] No lone floating buttons; no empty grey placeholder boxes
- [ ] Focus visible; targets ≥ 44px; white-on-photo text passes AA
- [ ] No horizontal overflow at 390px
- [ ] Reduced motion leaves nothing moving

## 12. Passes

| Pass | Scope | Status |
|---|---|---|
| 1 | Minimal + brutalist reskin | Retired 2026-12-07 at the owner's request ("looks bad") |
| 2 | Soft grotesk (this file), header kept, footer decluttered, homepage decluttered | Done 2026-12-07 |
| 2.1 | Refinement: giant type everywhere, one content edge, type lists replace cards, header polish | Done 2026-12-07 |
| 3 | Flush sections, modest VIT-AP-style sizes, flip countdown, speaker photo cards, gallery carousel and viewer (homepage, Track A) | Done 2026-12-07 |
| 4 | Declutter: homepage 11 → 9 sections, About + figures, journey timeline, why-participate icon grid, editions strip, gallery marquee, five-item full-width nav | Done 2026-12-07 |
| 5 | Nav edge to edge, hero logos removed (kept in data), expand-in-place details, inner pages in line | Done 2026-12-07 |
| 6 | Official-only figures, full-width nav, VIT-AP and Register separated, demo sign-in and dashboard | Done 2026-12-08 |
| 7 | Signed-in area: side menu, Overview, Team & venture, Pitch deck (demo data) | Done 2026-12-08 |
| 8 | Verification desk inside the signed-in area (demo data, closed loop to the team pages) | Done 2026-12-08 |
| 9 | Hero host strip: logos out of the hero's right column into a ruled strip under the full-width photos | Done 2026-12-12 |
| 3b | Inner pages: remaining card borders and code labels | Open (see §5.12) |
| 4 | YC-inspired structure (edition outcomes, participant quotes, jury grid) | Parked; needs the owner's OK |

## Changelog

- **2026-12-07:** created (pass 1, minimal + brutalist).
- **2026-12-07:** rewritten for the soft-grotesk direction from vs-goods.store; header restored to the original; footer decluttered; Caslon and ink rules dropped; rounded panels and Plus Jakarta Sans adopted.
- **2026-12-07, refinement "giant type everywhere"** (owner chose scope "homepage + header polish" and signature "giant type everywhere"):
  - Added `--text-poster` / `.poster` and `--text-list` / `.list-line`; documented the full type scale and the one-poster-per-panel rule (§3).
  - `.panel-inner` now shares the header's content edge (`container-max` + `gutter`); panel padding tightened to `clamp(40px, 6vw, 96px)` (§4).
  - `SectionHead`: poster heading full width; intro left and action right; without an intro, the action sits at the end of the heading's last line (§5.4).
  - Homepage cards replaced by type: the Ideate/Validate/Launch cards became one `.h2` line; why-participate cards became a two-column list; speaker initials boxes removed in favour of name blocks; sponsor cards became a slim partners strip; edition rows scaled up (§5.5, §5.7).
  - Stats band: the figures are the poster; heading reduced to a `.lead` label.
  - Header: solid sand background, no blur, scroll-only hairline, ticker in sentence case (§5.1). Banned list updated (§1).
- **2026-12-07, pass 3 "flush and modest"** (owner: "instead of rounded corner cards flush them in", "big fonts and big sizes are off the table", inspiration from the VIT-AP site at localhost:3000; chose flip digits, layout-and-sizes-only from VIT-AP, speaker layout only):
  - Direction and signature rewritten: calm, flush, photo-led; one moving element (intro).
  - Sections flush and full width, alternating paper/white with a 1px rule; `--radius-panel` 0; radii 6px; `--section-y` added; page background `--paper`; `theme-color` paper (§2, §4, §6, §7).
  - Type scale reduced: hero 40–72, h2 30–44, h3 22, list 18–22, caption 13; `.poster` retired as an alias of `.h2`; footer wordmark reduced (§3, §5.9). Banned list updated (§1).
  - `SectionHead`: title and intro on the left, actions on the right (§5.4).
  - Hero flush with square edges on the shared content edge (§5.3). Header background paper (§5.1).
  - Countdown: crimson band with rolling digits (§5.10).
  - Speakers: photo cards with a portrait-glyph fallback (§5.5).
  - Gallery: one carousel, expand-to-grid animation, full-screen viewer (§5.11). Motion rules updated (§8).
- **2026-12-07, pass 4 "declutter"** (owner: "focus on declutter of info try to minimalise", journey and why-participate "need to be revamped", gallery "a dynamic animated carousel, no manual scroll or buttons", nav "way too cluttered", "break the justification, utilise entire space", sponsors and team in the footer as links only; chose to keep dropdowns):
  - Homepage budget of nine sections; stats band and final CTA removed from the homepage; About reduced to title, one link and three figures (§0, §5.6).
  - Journey becomes a six-dot timeline; why participate becomes an icon grid; editions become a year strip; the Ideate/Validate/Launch line is removed (§5.7).
  - Gallery becomes a self-moving marquee with pause rules; arrows and the expand toggle are removed; the viewer stays (§5.11, §8).
  - Nav cut to five items, spread across the full width; Sponsors, Team, Mentors, Gallery reached from the footer, Portal and Contact from the dropdowns (§5.1, §5.9). Banned list updated (§1).
- **2026-12-07, pass 5** (owner: "break the justification on the navbar" → edge to edge; "remove all logos from hero, keep them safe"; journey and why-participate "need a hover effect where event details come up" → expand in place; "work on inner pages is also permitted" → bring them in line):
  - Nav items `justify-between` between the two logos (§5.1).
  - Hero host logos removed; kept in `src/data/hostLogos.ts` (§5.3).
  - Journey and why-participate expand in place on hover, focus or tap, with the interaction rules (§5.7, §8).
  - Inner pages: new `PageHeader`, section padding on `--section-y`, weights capped at 600–700, appended arrows removed, card radii 6px, one ALL-CAPS label and two oversized headings fixed (§5.12).
- **2026-12-08, pass 6** (owner: figures "need to be official"; "separate the jointness between VIT-AP University and Register Now"; "edge to edge still not followed"; "begin working on sign in, hardcode creds for now"):
  - About figures: prize pool replaced by the venture-track count; official-only rule (§5.6).
  - Nav runs the full screen width; divider and Sign in / Dashboard link between the VIT-AP logo and Register (§5.1).
  - Demo sign-in and dashboard with placeholder credentials and their rules (§5.13). Inner-page status updated (§5.12).
- **2026-12-08, pass 7** (owner: "lets begin working on the signed in pages"; chose Overview, Team & venture and Pitch deck with a side menu): signed-in area with guarded nested routes, demo registration and deck, organiser view (§5.14). `/dashboard` placeholder from pass 6 replaced (§5.13).
- **2026-12-08, pass 8** (owner: "verification desk could come into this layout too. work on that"): organiser desk at `/dashboard/desk` with filters, search, CSV export and expand-in-place review; organiser overview counts; team pages reflect decisions (§5.14, §5.15). `/admin` unchanged.
- **2026-12-12, pass 9 "host strip"** (owner, settled in Duet: move the host logos out of the hero's white column): hero photo field full width; host logos in full colour in a slim ruled strip directly under the hero with a sentence-case "Co-hosted by" label as the strip's first cell; logo sizes live in `hostLogos.ts` (§5.3).
- **2026-12-12:** why-participate's crimson line is a progress line in both modes: fills over the 2.6s cycle, fills in 450ms on hover or focus and holds (§5.7).
- **2026-12-12:** gallery Pause / Play toggle removed from the section head (owner); the marquee still pauses on hover, focus and an open viewer (§5.11).
