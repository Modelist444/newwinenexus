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
| Ink | `ink-900` | `#120613` | The darkest field; page base, footer |
| Ink deep | `ink-950` | `#0c040d` | Photo sections, overlays |
| Plum 1 | `plum-1` | `#210829` | The logo's dominant purple; dark surfaces |
| Plum 2 | `plum-2` | `#2e0d36` | Raised surfaces on plum |
| Plum 3 | `plum-3` | `#400c3c` | The logo's magenta purple; duotone shadows |
| Plum 4 | `plum-4` | `#5a1a52` | Light in plum gradients |
| Lilac | `lilac-100` to `lilac-300` | `#f6eefb` to `#d9bfea` | Text on dark, the cool rim light |
| Champagne | `champagne-300` / `400` | `#f3d6b0` / `#e6bf8f` | The accent: one light, used sparingly |
| Champagne text | `champagne-700` | `#84552a` | Accent text on ivory (meets AA) |
| Ivory | `ivory-50` to `ivory-300` | `#fdfaf5` to `#e1d3bf` | Paper sections: gatherings, giving, prayer |
| Wine | `wine-500` | `#a1213c` | Errors only |

Rules:

- Purple is the ministry's colour. Plum carries the page; ivory gives it air; champagne is the light.
- Champagne is an accent, never a fill for large areas. One champagne thing per view.
- Muted text is always tinted (`mist` on dark, `dusk` on ivory), never flat grey.
- Contrast: body text AA on every surface (checked in the acceptance pass).

## Type

| Role | Family | Notes |
|---|---|---|
| Headings | Clash Display (variable, 200 to 700) | Tight tracking (-0.03em to -0.045em), balanced wrapping |
| Body and UI | Satoshi (400, 500, 700) | 16 px minimum for body, 1.6 line height |
| Emphasis in headings | Instrument Serif Italic | Only inside headings, wrapped in `<em>`: one or two words |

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

The logo is lit, so the site is lit. Sections take a champagne pool from one corner and a cooler lilac rim
from the opposite one (`.light`, move it with `--lx` and `--ly`). A hairline of the same light marks edges
(`.light-rule`). On capable devices a slow light leak drifts over photos (`.light-leak`, transform only).
No full-page noise, no blur on every card.

## Motion

- Curves: `--ease-out` for arrivals, `--ease-out-expo` for type, `--ease-in-out` for loops.
- Type arrives word by word out of a mask (`<Split>`), never letter by letter (it stays readable and
  accessible).
- Transform and opacity only. Nothing animates layout.
- Reduced motion: every animation stops; content is simply there.
- Tiers: `tier-full` gets the opening, the cursor light and the drifting light; `tier-lite` (slow connection,
  Save-Data, low memory, reduced motion) gets a calm, fast page with the same content.

## Photography

- Real people from the ministry's own gatherings only (`src/data/photos.ts`). No stock.
- Graded toward the palette: plum shadows, champagne highlights (duotone in the hero).
- Never name anyone in alt text or captions. Describe what is happening.
- No event stamps or burned-in text. No identifiable children without the ministry's approval.

## Words

Warm, majestic, plain. Short sentences. Speak to one person. No jargon, no sci-fi ("quantum" appears only as
the name of the Sunday meeting). Never use em dashes or double dashes: use a comma, a full stop or a colon.
Never invent facts, numbers, names or testimonials.
