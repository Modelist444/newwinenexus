# Origin: the vessel that fills

One idea, made for New Wine School of the Spirit and no other ministry.

## The idea

The ministry's own invitation is **"Come thirsty. Be filled."** Its name is **New Wine**, and new wine is
poured into new vessels. So the page is a vessel, and the visitor's reading fills it.

The vessel is not a new symbol. It is the **ring of the ministry's logo**: the same circle that the opening
already draws in light. On this site that ring is a vessel, and liquid light rises inside it. Nobody else's
template has this ring, so nobody else's page can have this motif.

## The journey

The page reads in three movements, taken from the invitation and from what comes after it.

| Movement | Words on the page | What the vessel does | Sections |
| --- | --- | --- | --- |
| I. Thirst | *Come thirsty* | The ring is almost empty. A low line of light. | Hero, About, the slogan |
| II. Filled | *Be filled* | The ring fills. The light rises to the middle. | Gatherings, Plan your visit, Questions, Watch |
| III. Poured out | *Poured out* | The ring is full and spills over. Light runs down. | Gallery, Give, Visit and contact |

The movements are a reading order, not a claim about anyone. The words are the ministry's own ("Come thirsty.
Be filled.") and the natural end of filling ("Poured out").

## The visual language

- **The ring (the vessel).** A hairline circle in champagne, from the logo. Inside it, a level of liquid light.
  It never has a stem, a neck, a bottle or a glass shape, and there are no grapes or vines: no imagery of
  alcohol, and nothing cartoon.
- **The fill line.** Where the liquid meets the air: a hairline of champagne light, faintly curved like a
  meniscus, glowing a little below. It is the one line the whole system draws with.
- **Liquid light.** A soft gradient from champagne (#f3d6b0) into lilac (#d9bfea), at low strength, used only
  inside the ring and under a fill line. Purple stays an accent: the light is warm first.
- **The pour.** A thin vertical stream of light, used only where something is given: Give, and copying an
  account number.
- **The arch.** The ring opened into a doorway. Used once: Visit, "coming home".
- **Photos** stay clean and in true colour. The light never lies over a face, a hand or an instrument, and
  it never tints a photo.
- **Type** carries the words; the motif never replaces a heading or a fact.

## Where it appears (and nowhere else)

1. **The opening.** The ring is drawn, and liquid light rises inside it behind the mark; then the ring opens
   over the hero and its light runs on into the hero's fill lines (the eyebrow's thread, the card's edge and the
   strip), drawn in from the left. Gone by 1.25 s, skipped on any tap, key or scroll. On the lite tier it is the
   still version: the ring already drawn and holding its first level of light, faded in and out.
2. **The reading gauge.** The ring around the logo in the header fills from the bottom as the page is read:
   empty at the top, full at the footer. On every screen size. It replaces the thread down the left edge.
3. **The three movement marks.** Movement I opens About, movement II opens Gatherings, movement III opens the
   Gallery. Each is a ring at its level, the movement's numeral and words, and a fill line that runs from the
   ring across the page at the same height.
4. **The countdown.** The next gathering is a ring filling toward it: empty just after the last gathering
   ends, full when the next one starts.
5. **Give.** Framed as pouring out: a stream of light runs from the heading into the account card, and
   copying a number sends light along its row.
6. **Visit.** Framed as coming home: the hall seen through an arch of light.
7. **The hero.** The strip of meeting times under the photo is drawn as a fill line, the first one on the page.

## For everyone

- **Reduced motion, Save-Data, slow connections, low memory or few cores** (the lite tier set in
  index.html): no flowing pour, no fill animation; reduced motion has no opening, and the lite tier has the still one. Every ring shows its level, still. The reading
  gauge stays still on the lite tier.
- **Without JavaScript**: every ring is drawn at its level in the prerendered page; the countdown ring shows the
  level as of the build.
- **Screen readers**: the motif is decoration (`aria-hidden`). The movement words are read once, as part of
  each section's start; the countdown keeps its text.
- **Performance**: inline SVG and CSS, transform and opacity only, no images and no new fonts for the motif.

## What it must never become

- Not a wine glass, a bottle, a chalice, grapes or a vine.
- Not a loading spinner or a clockwise progress ring: the ring fills from the bottom, like liquid.
- Not on every section: three movement marks, one countdown, one pour, one arch, one gauge.
- Not over a photo's subject.
