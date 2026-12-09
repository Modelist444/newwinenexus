# Brand guide: New Wine School of the Spirit

The working rules for anyone touching the site: names, colour, type, space, light, motion, photography
and words. The tokens live in `src/index.css`; this page explains them.

## Name

- Lead name, everywhere: **New Wine School of the Spirit**.
- Short form, only where space is tight: **New Wine SOTS**.
- **Newwine Nexus Centre** is a place (the venue in Rayfield, Jos). Never use it, "Newwine Nexus" or
  "Spirit Agency" as the name of the ministry.
- The weekly meetings: **Supernatural Quantum Leap** (Sundays, 9:30 AM WAT) and
  **School of the Spirit (SOTS)** (Mondays, 4:30 PM WAT).

## Colour

Every colour comes from the official logo: a white mark lit by a warm glow on deep plum.

| Role | Token | Hex | Use |
|---|---|---|---|
| Ink | `ink-900` | `#120613` | The darkest field; deep ink sections, footer |
| Ink deep | `ink-950` | `#0c040d` | Photo sections |
| Raised ink | `ink-750` / `ink-700` | `#18121b` / `#211a25` | Cards and panels on deep ink (near neutral) |
| Plum 1 | `plum-1` | `#210829` | The logo's dominant purple; the one plum panel (Partner with us) |
| Plum 2 | `plum-2` | `#2e0d36` | Raised surfaces inside that panel |
| Plum 3 | `plum-3` | `#400c3c` | The logo's magenta purple; key buttons on ivory, focus rings on ivory |
| Plum 4 | `plum-4` | `#5a1a52` | Hover of key buttons; link underlines on ivory |
| Lilac | `lilac-100` to `lilac-300` | `#f6eefb` to `#d9bfea` | Text on dark, the cool rim light |
| Champagne | `champagne-300` / `400` | `#f3d6b0` / `#e6bf8f` | The accent: one light, used sparingly |
| Champagne text | `champagne-700` | `#84552a` | Accent text on ivory (meets AA) |
| Ivory | `ivory-50` to `ivory-300` | `#fdfaf5` to `#e1d3bf` | Paper sections: gatherings, giving, prayer |
| Wine | `wine-500` | `#a1213c` | Errors only |

### What purple is for, and what it is not for

Purple is the ministry's signature, so it is kept rare enough to mean something.

Purple is for:

- the logo;
- key buttons on ivory (`btn-primary` inside `theme-paper`) and their hover;
- link underlines (plum on ivory, lilac on ink) and focus rings (plum on ivory, lilac on ink);
- one signature panel: Partner with us in Give (`theme-plum`);
- the plum glow behind framed photos (`.frame`), and small details: the cursor light's rim, rules.

Purple is not for:

- section backgrounds (no section is plum; sections are ivory, sand, deep ink or a photo);
- cards and panels on dark (they are raised ink, `ink-750` / `ink-700`);
- anything laid over a photo: no duotone, no colour blend, no tinted gradient, no opacity on a photo.

### Section rhythm

From the top: photo (hero), deep ink with photos (about), the full-bleed statement photo, ivory (gatherings),
deep ink with a full-bleed photo (plan your visit), sand (watch), deep ink (gallery), ivory (give, with the one plum
panel), deep ink (visit and contact), ink (footer). Two sections of the same field never sit side by side unless a
photo separates them.

Rules:

- Ivory gives the page air, deep ink gives it depth, photos carry it; champagne is the light and purple the signature.
- Champagne is an accent, never a fill for large areas. One champagne thing per view.
- Muted text is always tinted (`mist` on dark, `dusk` on ivory), never flat grey.
- Contrast: body text AA on every surface (checked in the acceptance pass).

## Type

| Role | Family | Notes |
|---|---|---|
| Headings | Bricolage Grotesque (400, 500, 700; display optical size; static files) | Tight tracking (-0.03em to -0.045em), balanced wrapping |
| Body and UI | Instrument Sans (400, 500, 700; static files) | 16 px minimum for body, 1.6 line height |
| Emphasis in headings | Fraunces Italic (full softness) | Only inside headings, wrapped in `<em>`: one or two words |

Fluid scale (`text-step--1` to `text-step-7`), 360 px to 1440 px screens:

| Step | Small screen | Large screen | Typical use |
|---|---|---|---|
| -1 | 13 px | 14 px | Labels, eyebrows |
| 0 | 16 px | 18 px | Body |
| 1 | 19 px | 24 px | Lede |
| 2 | 23 px | 31 px | Card titles |
| 3 | 28 px | 42 px | Sub-section headings |
| 4 | 34 px | 60 px | Large headings |
| 5 | 40 px | 88 px | Section headings (`.h-display`) |
| 6 | 48 px | 128 px | Numerals, statements |
| 7 | 52 px | 184 px | The hero name |

Weight is part of the voice: the variable axis lets each role take an exact weight (`.wght-200` to `.wght-600`),
light for statements, medium for names. Animating weight changes layout every frame, so it is reserved for small
labels (`.wght-hover`, `.weight-settle`) and never used on large headings.

## Space

One fluid unit (`--space-unit`, 4 to 5 px) and two section measures:

- `--space-section`: 80 px on phones to 160 px on large screens, top and bottom of every section.
- `--space-block`: 40 px to 80 px between blocks inside a section.

Content sits in `.container-x` (max 80 rem, 20 to 48 px gutters).

## Corners and elevation

- One corner system: cards 20 px (`rounded-card`), panels and inputs 14 px (`rounded-panel`), buttons are pills.
- Four elevations (`shadow-e1` to `e4`), tinted with the logo purple. `e4` adds a faint champagne halo and is
  reserved for the one object a section is about (the flyer, the giving card, the story viewer).

## Light

The logo is lit, so the site is lit, but never through a photo. Dark cards take a champagne pool from one corner
and a cooler lilac rim from the opposite one (`.light`, move it with `--lx` and `--ly`). A hairline of the same
light marks edges (`.light-rule`), and framed photos get a champagne hairline at the edge and a plum glow behind
(`.frame`). The cursor light steps aside over photos. No grain, no light leaks, no full-page noise.

## Motion

- Curves: `--ease-out` for arrivals, `--ease-out-expo` for type, `--ease-in-out` for loops.
- Type arrives word by word out of a mask (`<Split>`), never letter by letter (it stays readable and
  accessible).
- Transform and opacity only. Nothing animates layout.
- Reduced motion: every animation stops; content is simply there.
- The opening plays on every page load for everyone, except when the browser reports reduced motion. Nothing is
  stored, so nothing turns it off. `tier-lite` visitors (a 2g or slower connection, Save-Data, 2 GB of memory or less, or 2 cores
  or fewer) get a lighter one: the mark fading in on champagne light, gone by 0.8 s. A "3g" reading gets the full
  opening: Chrome gives that label to ordinary connections. Never make the connection a reason to skip it.
- Tiers: `tier-full` gets the cursor light and drifting photos; `tier-lite` gets a calm, fast page with the same
  content.

## Photography

- Real people from the ministry's own gatherings only (`src/data/photos.ts`). No stock.
- True colour, always: natural skin tones, sharp, full contrast. Exported from the originals in sRGB with a light,
  halo-free sharpen (see docs/notes/photo-pipeline.md). No duotone, grade, tint, blend mode, filter or opacity on a
  photo, in the files or in CSS.
- Where words sit on a photo, use a scrim of neutral deep ink (`.scrim-b`, `.hero-scrim`) only under the words,
  as low and soft as they allow. Better still, set the words over a clean dark area of the photo.
- Never name anyone in alt text or captions. Describe what is happening.
- No event stamps or burned-in text. No identifiable children without the ministry's approval.

## Words

Warm, majestic, plain. Short sentences. Speak to one person. No jargon, no sci-fi ("quantum" appears only as
the name of the Sunday meeting). Never use em dashes or double dashes: use a comma, a full stop or a colon.
Never invent facts, numbers, names or testimonials.
