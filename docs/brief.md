# Creative brief: design v3

## The idea, in one sentence

**New Wine School of the Spirit is a place to come thirsty and be filled: taught on Monday, lifted on Sunday,
and sent out full, from Jos to wherever you are.**

Everything else follows from three things the ministry already is:

- **New wine**: the Spirit poured out and received. Not a metaphor to explain, a feeling to give.
- **A school**: Monday's School of the Spirit (SOTS) is where believers are taught and equipped.
- **A leap**: Sunday's Supernatural Quantum Leap is where faith rises.

Line for the site: **Come thirsty. Be filled.**

## Who it is for

1. **The first-time visitor in Jos** (mostly on a phone, often on slow data): when, where, what happens,
   how to get there. They need certainty in ten seconds.
2. **The member or partner abroad** (the UK, the US, Europe; many in the Nigerian diaspora): watch online,
   know the time in their own city, give in their own currency without hunting for an account.
3. **The curious believer anywhere**: is this real, is it trustworthy, is it for me?

## The journey, first scroll to Give or Visit

| Moment | What they feel | What the page does |
|---|---|---|
| Opening (capable devices, once) | Hush. Something is beginning. | The logo's ring draws itself in champagne light out of darkness, the mark resolves, the page opens. Under 1.5 s, one tap skips it. |
| Hero | Awe, then welcome | The name, huge, rises out of the dark line by line. A real worshipper, hands raised, graded in plum and champagne. The two meeting times in large numerals. |
| The story (pinned, three chapters) | Understanding | Who we are, what we do, why it matters: one sentence each, the photo changing with the words. |
| Gatherings | Certainty, urgency | The next gathering counts down; times in WAT and in the visitor's own time; "Live now" during a meeting. |
| Plan your visit | Safety | Four plain steps, a calm photo of the hall, one phone number. |
| Watch | Belonging from afar | The channel, one tap to play, no YouTube until asked. |
| Gallery | Joy, proof | Two real events told as stories, full screen, swipe through. |
| Give | Trust | Your currency first, big readable numbers, one-tap copy, a plain safety note. |
| Visit and prayer | Being heard | The map, the numbers, and a quiet place to ask for prayer. |

## Design principles

1. **Light on plum.** The logo is lit; the site is lit. Deep plum carries the page, ivory gives it air,
   champagne is the one light. Purple is the ministry's colour.
2. **Type is the architecture.** Huge, confident headings that move along the weight axis; few words.
3. **Real people, graded with care.** Only the ministry's photos, never stock, never named.
4. **Certainty before beauty.** Times, place and accounts are always one glance away and never decorative.
5. **Fast on slow data.** The beautiful version is the fast version: CSS first, JavaScript later, photos
   sized to the screen.
6. **Unlike the giants.** No busy banners, no flashing countdown carousels, no stock lens flares, no
   "#1 church" claims.

## Motion principles

- **Arrive, settle, rest.** Things rise into place and stop. Nothing loops for attention except slow light.
- **Type moves as words, never letters.** Readable at every frame.
- **Scroll tells the story.** Pinned chapters and reveals follow the reader; nothing hijacks the scroll.
- **Transform and opacity only,** one curve family, 0.5 s to 1.2 s.
- **Reduced motion is a first-class version,** not a broken one.

## Voice and tone

Warm, majestic, plain. Short sentences that speak to one person. Confident without boasting.
Scripture's weight without religious jargon. Never sci-fi: "Quantum" is only the name of the Sunday meeting.

Say: "Come thirsty. Be filled." "You are welcome here." "Your currency, first."
Never say: "life-changing experience", "#1", "transform your destiny today", invented numbers or testimonials.
No em dashes or double dashes.

## The signature people will remember

**The Pour.** One thread of champagne light runs through the whole visit:

- it draws the logo's ring in the opening;
- it is the scroll progress line pouring down the edge of the screen as you read;
- it is the cursor on desktop, a small orb of light that warms what it passes;
- it fills the giving card when a number is copied.

One light, one idea: new wine, poured out, received.

## Second signature (crisp pass): the prints

Proposed before it is built.

**What it is.** In the gallery, each gathering's cover becomes the top print of a small pile of real prints:
two more photos from the same gathering peek out from under it, turned a few degrees. Flick the top print
away (drag or swipe it sideways on a phone, drag with the mouse on a computer) and it slides off and
settles at the back of the pile, revealing the next photo, as if you were leafing through prints passed
round after the service. Tap or click the top print and the full-screen story opens at that photo.

**Why this one.** The crisp pass makes the photographs the hero of the site. The prints put them in your hand.
It is tactile, it belongs to this ministry's own pictures, and it rewards curiosity without hiding anything:
every photo is still one tap away in the story viewer.

**How it stays kind.**

- Keyboard and screen readers: the top print stays a button that opens the story. A small "Next photo" button
  beside the pile does what the flick does, and announces the new photo politely.
- Reduced motion: no slide or turn; the next photo simply replaces the top one.
- Low-end devices (`tier-lite`): the same, without the animated settle; nothing loads until the gallery is near.
- Transform and opacity only, one animation at a time, pointer events with no scroll blocking (vertical
  scrolling on a phone is never captured; only a clear sideways drag flicks a print).
- No photo is tinted, faded or overlaid to make it work; the prints are framed by a thin ivory border and a
  soft shadow, so the brand sits around them.
- The strip of small photos under each cover goes, because the pile does its job better.
