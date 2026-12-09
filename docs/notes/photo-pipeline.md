# Photo pipeline (design v3)

Photos belong to the ministry and are approved for use. Originals stay outside the repo in
`C:\Users\EL\Desktop\projects\newwine-assets\` and are never committed. Only processed exports are
in `public/images/photos/`, described in `src/data/photos.ts`.

## 1. Inventory

| Source folder | Files | Corrupt | Tiny | Long edge (min / median / max) | Size |
|---|---|---|---|---|---|
| `inwas-august-2026` (root 506, `Day 4 edited` 119, `Grand Finale` 121) | 746 JPG (+1 `.lnk` ignored) | 4 | 0 | 3104 / 5760 / 6240 px | 2.09 GB |
| `cpas-graduation` (`CPAS Graduation Pictures`) | 277 JPG | 0 | 0 | 3995 / 6240 / 6240 px | 1.86 GB |

Corrupt (truncated JPEG data): `INWAS August 2026 Pictures/SOCH0123.jpg`, `SOCH9850.jpg`, `SOCH9930.jpg`, `SOCH9947.jpg`.

## 2. Objective pre-filter

Each photo was decoded once at 1024 px (two at a time) and scored for:

- sharpness: variance of the Laplacian, overall and best of a 4x4 grid (so a sharp subject on a soft background passes); cut-off at the 20th percentile (962)
- exposure: mean brightness outside 28 to 215, more than 20% blown highlights or 45% crushed shadows
- near duplicates: 64-bit difference hash, Hamming distance 8 or less within a source; the sharpest, largest frame of each group is kept

| Source | Total | Blurry | Exposure | Near duplicate | Corrupt | Kept for review |
|---|---|---|---|---|---|---|
| inwas-august-2026 | 746 | 178 | 10 | 39 | 4 | 515 |
| cpas-graduation | 277 | 25 | 6 | 53 | 0 | 193 |

The 708 survivors were reviewed by eye on 30 contact sheets of 24, then 52 shortlisted photos were reviewed
larger with the final crop applied. 46 were chosen (15 graduation, 31 conference).

## 3. Event stamp

Every original carries a "Quantum Leap 2026" stamp burned into the bottom centre. Exports are cropped to
remove it: the bottom 18% by default, 26% to 28% where the stamp sits higher (top-level conference folder,
and `SOCH9749`). One photo (`_MGL7116`) is also cropped on the right to remove banner lettering.

## 4. Flagged: possible minors (NOT used, awaiting approval one by one)

| Contact # | Original | Why |
|---|---|---|
| 34 | `cpas-graduation/CPAS Graduation Pictures/_MG_9088.jpg` | A girl receiving prayer on stage, clearly identifiable |
| 443 | `inwas-august-2026/INWAS August 2026 Pictures/Day 4 edited/_MGL2770_1.jpg` | A baby held by an adult, clearly identifiable |
| 444 | `inwas-august-2026/INWAS August 2026 Pictures/Day 4 edited/_MGL2771_1.jpg` | Same baby, close up |
| 546 | `inwas-august-2026/INWAS August 2026 Pictures/Grand Finale/_MGL7110.jpg` | A girl in the foreground |
| 429 | `inwas-august-2026/INWAS August 2026 Pictures/_MGL0434.jpg` | A child beside worshippers |
| 707 | `inwas-august-2026/INWAS August 2026 Pictures/SOCH9992.jpg` | Possibly a teenager, central in the frame |
| 708 | `inwas-august-2026/INWAS August 2026 Pictures/SOCH9994.jpg` | Possibly a teenager |
| 458 | `inwas-august-2026/INWAS August 2026 Pictures/Day 4 edited/_MGL2882.jpg` | Two young people, age unclear |
| 537 | `inwas-august-2026/INWAS August 2026 Pictures/Day 4 edited/SOCH2718.jpg` | A young woman, age unclear |

Note: `_MGL2770_1.jpg` and `_MGL2771_1.jpg` (the baby) were already published in the old gallery
(`public/images/inwas/Day 4 edited/`). Design v3 no longer shows them; the files remain in `public/` and in git
history until the ministry decides.

Wide crowd shots where children are small and not identifiable were treated as fine.

## 5. Processing

For each chosen photo: rotate per EXIF, crop the stamp, convert to sRGB, drop all metadata (EXIF, GPS, XMP,
IPTC, checked after export), then:

- AVIF at 2400, 1600, 800 and 400 px wide; WebP at 1600, 800 and 400 px (the 2400 px WebP fallback was
  dropped because detailed frames could not meet the budget; AVIF covers it)
- budgets: hero 250 KB, others 150 KB at 1600 px and up, 90 KB at 800 px, 30 KB at 400 px; quality steps
  down until a file fits (AVIF 52 to 30, WebP 76 to 46)
- a 20 px WebP blur placeholder (data URI) and a focal point for object-position

Result: 46 photos, 322 files, 16 MB in the repo. A visitor downloads only the sizes their screen needs.

### Re-export for true colour (crisp pass, December 2026)

The site no longer shows any graded version: the "duo" gradient-map files (ink, plum, champagne) were deleted,
and every photo was exported again from the original in the asset folders:

- rotate per EXIF, the same crop as before, convert to sRGB (all 46 originals carry an sRGB profile), resize
  straight from the full-size decode with Lanczos (no intermediate JPEG)
- a light sharpen after each resize, clamped so it cannot draw halos (sigma 0.5 to 0.6, small flat and jagged
  amounts, brightening and darkening limits of 6 and 12)
- no colour, contrast or saturation change: the photographer's edit is kept as it is
- AVIF quality from 64 and WebP from 84, stepping down only when a file would pass its budget (same budgets:
  250 KB hero, 150 KB at 1600 px and up, 90 KB at 800 px, 30 KB at 400 px); any file still over budget at the
  lowest step is encoded again without the sharpen
- all metadata dropped (EXIF, GPS, XMP, IPTC, ICC), checked after export


## Source map

Chosen photo id, then original file:

| id | Original |
|---|---|
| grad-graduates-looking-up | CPAS Graduation Pictures/_MG_9009.jpg |
| grad-rows-of-graduates | CPAS Graduation Pictures/_MG_9019.jpg |
| grad-seated-in-the-hall | CPAS Graduation Pictures/_MG_9041.jpg |
| grad-certificate-gold-hat | CPAS Graduation Pictures/_MG_9106.jpg |
| grad-certificate-smile | CPAS Graduation Pictures/_MG_9174.jpg |
| grad-embrace | CPAS Graduation Pictures/_MG_9253.jpg |
| grad-handshake | CPAS Graduation Pictures/_MG_9357.jpg |
| grad-arms-open | CPAS Graduation Pictures/SOCH2011.jpg |
| grad-singers | CPAS Graduation Pictures/SOCH2017.jpg |
| grad-hall-from-gallery | CPAS Graduation Pictures/SOCH2064.jpg |
| grad-prayer | CPAS Graduation Pictures/SOCH2167.jpg |
| grad-hands-raised-row | CPAS Graduation Pictures/SOCH2175.jpg |
| grad-joy | CPAS Graduation Pictures/SOCH2210.jpg |
| grad-worship-wide | CPAS Graduation Pictures/SOCH2484.jpg |
| grad-celebrate | CPAS Graduation Pictures/SOCH2540.jpg |
| inwas-young-men-singing (held: HELD_PHOTOS in photos.ts) | INWAS August 2026 Pictures/_MG_8236.jpg |
| inwas-hand-on-heart | INWAS August 2026 Pictures/_MG_8348.jpg |
| inwas-reaching-up | INWAS August 2026 Pictures/_MG_8542.jpg |
| inwas-white-banners | INWAS August 2026 Pictures/_MG_8585.jpg |
| inwas-violinist | INWAS August 2026 Pictures/_MG_8592.jpg |
| inwas-band-and-joy | INWAS August 2026 Pictures/_MG_8619.jpg |
| inwas-hands-raised | INWAS August 2026 Pictures/_MG_8689.jpg |
| inwas-hand-on-heart-reaching | INWAS August 2026 Pictures/_MG_8800.jpg |
| inwas-gold-wall | INWAS August 2026 Pictures/_MG_8813.jpg |
| inwas-eyes-closed | INWAS August 2026 Pictures/_MG_8861.jpg |
| inwas-iridescent-banner | INWAS August 2026 Pictures/_MG_8919.jpg |
| inwas-purple-banner | INWAS August 2026 Pictures/_MG_8934.jpg |
| inwas-hall-from-back | INWAS August 2026 Pictures/_MG_9405.jpg |
| inwas-joyful-worshippers | INWAS August 2026 Pictures/_MGL0846.jpg |
| inwas-listening | Day 4 edited/_MGL2798.jpg |
| inwas-praying-hands | Day 4 edited/_MGL2866.jpg |
| inwas-arms-wide | Day 4 edited/_MGL3004.jpg |
| inwas-hand-on-chest | Day 4 edited/SOCH0551.jpg |
| inwas-stole-prayer | Day 4 edited/SOCH0654.jpg |
| inwas-purple-scarf | Grand Finale/_MGL7116.jpg |
| inwas-purple-gold-flags | Grand Finale/_MGL7197.jpg |
| inwas-singing-together | Grand Finale/_MGL7331.jpg |
| inwas-full-hall | Grand Finale/_MGL7397.jpg |
| inwas-crowd-hands-up (held: HELD_PHOTOS in photos.ts) | Grand Finale/_MGL7454.jpg |
| inwas-band | Grand Finale/_MGL7456.jpg |
| inwas-singing-eyes-closed | INWAS August 2026 Pictures/SOCH0253.jpg |
| inwas-prayer-hands-purple | INWAS August 2026 Pictures/SOCH9741_1.jpg |
| inwas-tambourine | INWAS August 2026 Pictures/SOCH9749.jpg |
| inwas-reaching-out | INWAS August 2026 Pictures/SOCH9877.jpg |
| inwas-kneeling-prayer | INWAS August 2026 Pictures/SOCH9931.jpg |
| inwas-open-hand | INWAS August 2026 Pictures/SOCH9989.jpg |

## Facts read from the photos, not confirmed by the ministry

- Event names come from folder names and what is visible in the photos: the stoles read "C-PAS Class of 2026";
  the conference folder is "INWAS August 2026". The gallery titles use these. Please confirm.

## Hero re-selected (hero-v1, December 2026)

The hero was re-chosen from the full pool (1,023 originals in both source folders). Every landscape original was
scored for subject sharpness (Laplacian variance of the sharpest tiles), light, contrast and calm space at the
left; the flagged minors and the held photo (`_MG_8236.jpg`) were excluded. Two contact sheets of 40, a
shortlist of five tested behind the real layout at 390 and 1440, and the choice: `SOCH9749.jpg`
(`inwas-tambourine`), a woman singing with a tambourine, sharp, in natural light, with the calm blurred hall on
the left for the headline. It was exported again from the original at the high-quality ladder within the 150 KB
cap, with a 1200 px file for narrow phones (AVIF 80 KB, WebP 88 KB). No metadata is kept.

## The whole tambourine (origin-v1, item 3, December 2026)

The hero now shows the photo whole: her face, her hand and the tambourine, nothing retouched. Two files from the
original: `inwas-tambourine-full` (all of it; 400 to 2400 px) for large screens, framed 12% to 92% across with
object-position alone, and `inwas-tambourine-frame` (8% to 92% across, 6% to 96% down; 800 to 1600 px) for phones and
tablets. The photographer's stamp sits at 39 to 61% across and 77 to 95% down the original, just under her wrist,
and cannot be cropped away without cutting the tambourine. On the page it is covered by the hero's times card
(Hero.tsx, `.hero-card` in index.css), which is solid ink, mapped to that box in each frame, and stepped down beside her
wrist so it never covers her hand or the instrument (the very lowest edge of the wrist meets its top). The card and
the photo share one box, so the photo has no parallax. The earlier retouched file and the phone crop that left out
the tambourine are gone.

## The photo library (origin-v1, item 4, round A, December 2026)

Every approved photo from both source folders, in Gallery's library (Library.tsx; the manifest is the LIBRARY block in
src/data/photos.ts). Each original was reviewed on contact sheets; near-duplicates, soft frames and anything showing a
bank account on a screen, the sponsor backdrop or land on a screen were left out. 186 new photos joined the 46 already
on the site (the held photo stays hidden), in the ministry's seven groups: Worship, Prophetic moments, Flags and dance,
The hall, Fellowship, Graduation, The building. Files: public/images/library/lib-{g|i}{n}-{800,1600}.{avif,webp}, sRGB,
with no metadata, the bottom cropped to clear the photographer's stamp (0.77 of the height for the summit, 0.82 for the
graduation). "All" deals the groups out in proportion to their size. Twelve frames that may show someone under 18 are
not exported until the ministry approves them.
