# Design research: design v3

What 27 reachable sites do well and badly, checked at 390 px and 1440 px on 8 December 2026 (Playwright,
Chrome). Principles only: nothing here is copied, and no layout, art or wording from these sites is used.

Not reachable: transformation church (the domain did not resolve), CSSDA (blocked automated visits) and the FWA
(page not found), so those award lists were skipped. Planetshakers showed a bot check on desktop. The 2025
Awwwards Site of the Year (Lando Norris) is included among the craft sites.

## The sites

| Group | Sites |
|---|---|
| A. Churches and ministries | Hillsong, Passion City, Elevation, Church of the Highlands, Gateway, Bethel (Fairbanks), VOUS, Planetshakers, Zoe, Life.Church, Cornerstone Athens, RCCG, Christ Embassy (Loveworld Expo), Faith Tabernacle (Shiloh) |
| B. Faith products | Hallow, BibleProject, The Chosen, Alpha |
| C. Craft and award sites | Lando Norris, Continuance, Premotio, 100 Years Monet, PDA Architecture, Garcy Studio, Kiss Branding, Casa Momo, Daddy Yankee, Arc Marumo |

## What we measured

| Site | Transfer on load | Requests | Largest heading | Motion stack |
|---|---|---|---|---|
| Gateway | 18.9 MB | 155 | 99 px | GSAP, video |
| Alpha | 11.0 MB | 149 | none | Barba, video |
| Christ Embassy | 6.2 MB | 74 | 60 px | Next.js, 4 videos |
| Passion City | 5.0 MB | 58 | 112 px | GSAP, video |
| RCCG | 3.4 MB | 84 | 76 px | WebGL, Lottie |
| Elevation | 2.7 MB | 175 | 24 px | video |
| Life.Church | 1.7 MB | 120 | 20 px | none |
| Faith Tabernacle | 1.1 MB | 39 | 112 px | WebGL |
| PDA | 0.45 MB | 45 | 60 px | Lenis, 5 videos |
| Lando Norris | 0.22 MB | 59 | 38 px | Lenis, WebGL |
| Bethel | 0.21 MB | 28 | none | none |

The big ministries are the heaviest pages in the set. The craft sites, which look far richer, mostly load less.

## Patterns that work

1. **Oversized, stacked type as the hero.** Passion's four short lines, Faith Tabernacle's two-word statement and
   Garcy's full-width wordmark carry the page without any decoration. A name set huge is confident by itself.
2. **Real photography, graded.** The Chosen and Highlands grade their photos toward one temperature; the page
   feels authored rather than assembled.
3. **One colour world.** Hallow (lilac clouds), The Chosen (ink and gold) and Casa Momo (ink and cream) each hold
   one palette from top to bottom.
4. **Meeting times as objects.** Cornerstone puts each service time in its own chip; RCCG writes "All times are
   West Africa Time (WAT)" under its schedule. Times are read, not hunted for.
5. **Numerals as display type.** 100 Years Monet turns a counting number into the whole hero; numbers set large
   become memorable.
6. **A short, skippable opening.** Faith Tabernacle and Lando Norris open with a loader; Faith Tabernacle shows
   "Skip intro" from the first frame.
7. **Thumbnails as a story index.** PDA's small round thumbnails let you step through scenes without a carousel
   arrow in sight.
8. **A live link that is always there.** RCCG keeps "Watch Live" in the header as a small pill.
9. **Light as atmosphere.** Faith Tabernacle's rising streaks of warm light and Monet's glow behind gold numerals
   give depth with almost no weight.
10. **Watch without leaving.** VOUS places "Watch now" with a play mark inside the hero, not on a separate page.

## Mistakes to avoid

1. **The cookie wall.** Hillsong, Elevation, Life.Church, Christ Embassy, Highlands and BibleProject all cover
   their first screen with a consent banner. We track nothing, so we show no banner: the first screen stays ours.
2. **Modals before content.** Gateway opens a seasonal pop-up over the whole page on every visit.
3. **Weight.** 5 to 19 MB on first load, often from autoplaying video. On Nigerian mobile data that is a page that
   never arrives.
4. **Tiny headings.** Elevation (24 px) and Life.Church (20 px) give the most important words the least room.
5. **Invented-feeling scale.** Big counters ("10M+", "197+") read as marketing. We will only show numbers the
   ministry has given us, and right now that is none.
6. **Rotating promotions.** Carousels at Cornerstone and Elevation hide most of what they hold.
7. **Long loaders.** A counter that climbs to 100 makes people wait to see a page that is already there.
8. **Same-everywhere look.** Many church sites share a white page, a blue button and a stock-style hero; nothing
   about them says where they are or who they are.

## Twelve techniques for design v3

| # | Technique | Learned from (principle only) | Where it goes |
|---|---|---|---|
| 1 | The name, huge, rising line by line out of a mask | Passion, Garcy | Hero |
| 2 | Headings settling along the variable weight axis, light to strong | Craft sites using variable fonts | Hero and section headings |
| 3 | A once-per-session opening under 1.5 s, skippable at once, off on the lite tier | Faith Tabernacle, Lando Norris | Opening |
| 4 | Duotone grading of real photos to the logo's plum and champagne | The Chosen, Hallow | Hero, story chapters |
| 5 | Meeting times as large numerals, with the time zone written out and the visitor's own time beside it | Cornerstone, RCCG, Monet | Hero, Gatherings |
| 6 | Pinned story chapters where the words change the photo | Craft sites | The story section |
| 7 | Slow drifting light leaks, transform only | Faith Tabernacle, Monet | Hero, photo sections |
| 8 | A story viewer with a progress index, swipe and drag | PDA thumbnails, app stories | Gallery |
| 9 | Click-to-load video: a poster and a play mark, nothing from YouTube until asked | VOUS | Watch |
| 10 | A small "Live now" pill that appears only during a meeting | RCCG | Header, Gatherings |
| 11 | Giving shown in the visitor's own currency first, with every account still visible | Life.Church's location picker (as an idea) | Give |
| 12 | No consent banner, no pop-ups, no autoplay video: the first screen is the page | The mistakes above | Everywhere |

## What makes us different

- **Lit plum, not white.** Every church site in the set is white or black; ours is the logo's lit purple.
- **Jos first, the world second.** WAT is the home time; every visitor also sees their own.
- **Light, not weight.** The richest effects (type, light, grading) cost kilobytes, not megabytes.
