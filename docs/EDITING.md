# Editing the website: a plain guide

This guide is for anyone in the ministry who needs to change something on newwinenexus.com. You do not need to be a
developer. Most changes are a few words in one file.

## How a change works

1. Open the file named below and change the words between the quote marks `'like this'`. Keep the quote marks, commas
   and brackets exactly as they are.
2. Preview the site on your computer (see "Preview" below) and check that it looks right.
3. Ship it (see "Ship" below). The live site updates by itself a few minutes later.

If something goes wrong, nothing reaches the live site until you ship, so you can always undo your change first.

## Where everything lives

| What you want to change | File | What to edit |
|---|---|---|
| Meeting names, days, times and descriptions | `src/data/site.ts` | `meetings` |
| Special gatherings: every one, its dates, flyer and status | `src/data/events.ts` | `SPECIAL_EVENTS` (see "Special gatherings" below) |
| Venue name and address | `src/data/site.ts` | `venue` |
| Map pin and directions | `src/data/site.ts` | `venue.lat` and `venue.lng`, and the same two numbers inside `venue.directionsUrl`; `venue.mapsLink` is the "Open in Google Maps" link |
| Giving accounts | `src/data/churchData.ts` | `BANK_ACCOUNTS`. Change these with great care, check every digit against the bank, and replace `public/Giving.jpg` so the downloadable image matches |
| Email addresses, phone numbers, social links | `src/data/churchData.ts` | `CONTACTS` |
| WhatsApp number | `src/data/site.ts` | `whatsapp`: international format with no `+` or spaces, e.g. `'2348012345678'`. Empty `''` hides every WhatsApp button |
| Prayer form sending | `src/data/site.ts` | `forms.web3formsAccessKey`: a free key from web3forms.com. While it is empty, the form opens the visitor's own email app instead of sending |
| Live audio (Listen live) | `src/data/site.ts` | `waystreamEmbedPortrait`, `waystreamEmbedLandscape`, `waystreamLiveUrl`, `waystreamChannelUrl`, `liveTitle` and `liveTitleEvent` (see "Live audio" below) |
| Videos in the Watch section | `src/data/sermons.ts` | run the import, or `MANUAL_SERMONS` and `HIDDEN_VIDEOS` (see "Videos" below) |
| Our leadership | `src/data/leadership.ts` | Fill in `title`, `bio` and `photo`. A person appears only once they have a bio or a photo |
| What we believe | `src/data/beliefs.ts` | Add one entry per belief, in the ministry's approved words. The section appears with the first entry |
| Before you come (questions and answers) | `src/data/faq.ts` | Write an answer between the quotes of any waiting question. Questions with no answer stay hidden |
| Testimonies | `src/data/testimonies.ts` | Add a story only with the person's permission, and record how and when it was given. Only stories with `given: true` appear |
| Photos approved for the gallery | `src/data/site.ts` | `approvedPhotos`: a photo that may show someone under 18 stays hidden until its id is listed here |
| Which photos the gallery shows, and in what order | `src/data/photos.ts` | `GALLERY_STORIES`, and the lists it names (`GALLERY_INWAS`, `GALLERY_DNWAS_2026`, `GALLERY_GRADUATION`) |
| Privacy page and accessibility statement | `src/pages/Privacy.tsx` and `src/pages/Accessibility.tsx` | The wording between the tags; change the `UPDATED` date when you do |
| Downloadable meetings flyer | `public/Sunday and Monday Flyer.jpg` | Replace the file, keeping the same name |

Every content file starts with a short explanation and an example to copy. Read it before you add anything.

Things that update by themselves when you change the files above: the next-gathering countdown, the calendar, the
footer, search-engine information (meeting times, special gatherings with dates, address and answered questions), and
the site map. A special gathering's status (coming up, happening now, past) follows from its dates and today's date in
Jos, so it changes by itself without anyone editing the site.

### Photos

Each photo on the site is prepared in several sizes and formats, with all camera and location data removed. Adding a
new photo to the gallery or a section therefore needs the photo pipeline (see `docs/notes/photo-pipeline.md`), which is
a job for a developer. Two things you can do yourself:

- Leadership portraits: put a JPG or WebP (about 800 px wide, portrait shape) in `public/images/leaders/` and give its
  path in `src/data/leadership.ts`. Remove location data from the photo before adding it.
- Change the order of gallery photos, or remove one, by editing the lists in `src/data/photos.ts`.

Never add a photo of anyone under 18 without the ministry's approval.

### Videos (the Watch section)

The Watch section lists the channel's videos: the newest full-length one large at the top (it plays only when
pressed, from youtube-nocookie.com), and the rest below, nine at a time, with a search box, a year filter, four kinds
to choose from and a "More on YouTube" link. The list lives in `src/data/sermons.ts`, and each video's picture is
kept on the site in `public/images/videos`, so visitors' browsers never call YouTube until they press play.

**To refresh it** (no YouTube API key is needed): install yt-dlp once, then run the import in a terminal in the
project folder.

```bash
pip install yt-dlp                     # once; or set YTDLP to the path of a yt-dlp you already have
npm run import:youtube -- --dry-run    # shows what would change, writes nothing
npm run import:youtube                 # writes the IMPORTED VIDEOS block and the pictures
```

It takes every video the old website featured, the channel's public feed, and, with yt-dlp, every public video, short
and live stream on the channel. yt-dlp only reads ids, titles, dates, lengths and descriptions: nothing is downloaded
but each video's thumbnail picture. Each new video is checked: private, unlisted, deleted and not-yet-streamed ones
are left out, and a video the channel no longer lists is removed. The titles are YouTube's own, word for word
(only a long dash becomes a hyphen, as everywhere on the site). The date is the day the stream started, or the
upload day, in West Africa Time. Reading the details of many new videos takes a while (about two seconds each).
Without yt-dlp the import keeps to the feed (the newest 15 uploads), and `--no-ytdlp` does the same on purpose.

A YouTube Data API key is optional and off by default: set `YOUTUBE_API_KEY` in the terminal for one run (never in a
file in the project) and the import also reads the upload history through the API.

Then:

- **Hide a video:** add its YouTube id (the part after `v=` in its link) to `HIDDEN_VIDEOS` in `src/data/sermons.ts`.
  It stays hidden even when the import finds it again.
- **Add one by hand:** put it in `MANUAL_SERMONS` in the same file. A hand-written entry wins over an imported one
  with the same id. Never add a preacher, series or scripture the ministry has not given.
- **The kinds** come only from YouTube's own titles and lengths (`videoKind`): under four minutes is a clip, a title
  naming the summit is Summit, a title naming Supernatural Quantum Leap or School of the Spirit is Gatherings, and
  everything else is Teachings.
- Search engines get the 50 newest videos' details from the page itself (VideoObject structured data, written at
  build time from the same list), so nothing else needs updating.

### Live audio (Waystream)

The ministry streams in audio on Waystream. The Listen live section, right after the hero and the announcement, shows
a poster in the shape of Waystream's player, set in a dark frame with a small caption: the special gathering's flyer
while it is happening (the logo otherwise), "Live now" at live times, a large Play button (between gatherings, when
the next one starts) and the line "Plays from Waystream, which may use its own cookies and analytics." Nothing loads
from Waystream until a visitor taps it; the poster stays, its button turning, until Waystream's own player has loaded
in the same space, and the visitor presses play inside it. Waystream's player shows the title and cover picture set
in the ministry's Waystream account ("No title" when none is set). The site never starts the player, never reads it and never controls it.

In `src/data/site.ts`:

- `waystreamEmbedPortrait` and `waystreamEmbedLandscape`: Waystream's two official embed addresses, as Waystream
  gives them. Phones and tablets get the portrait player, screens 1000px and wider the landscape one. Leave either
  empty and the section shows a "Listen live" button that opens the live page in a new tab instead.
- `waystreamLiveUrl`: the live page, for "Open in Waystream". Empty `''` removes the whole section, every Listen
  live button and the floating Listen live.
- `waystreamChannelUrl`: the channel page, linked beside the player. Empty hides that link.
- `liveTitle`: the broadcast's title, exactly as the ministry gives it, shown as the section's heading.
- `liveTitleEvent`: the id of a special gathering in `src/data/events.ts`. The title shows only while that gathering
  is happening; afterwards the heading is "Listen live, wherever you are". Empty `''` shows the title at all times.

The poster and the player share one space, reserved before anything loads, so nothing on the page moves. Once
loaded, the player is never re-created, so the audio carries on while visitors scroll, and it keeps the shape it had
at the tap when a phone turns. Going to another page (privacy, accessibility) stops it.

Live times: "Live now" shows only while a weekly meeting is on (its time in `meetings`, for its
`durationMinutes`) or while the featured special gathering is happening (its dates in `events.ts`). The rest of
the time the label says "Listen on Waystream" and claims nothing. To change those hours, change the meeting times or
the gathering's dates.

Elsewhere: "Listen live" in the hero's meeting strip, the next-gathering card, the Watch section and the summit
announcement all take visitors to the player, and a small floating "Listen live" brings them back to it from anywhere
on the page once the hero has scrolled away (it steps aside while the player is on screen). Visitors without
JavaScript get a plain link to the live page.

Privacy: Waystream's player brings its own measurement tools (Google, Meta and Mixpanel, seen on 12 December 2026),
which is why it loads only after the visitor taps. The privacy page says so; if the embed is ever removed, its
wording switches back by itself.

### Special gatherings

Every special gathering lives in one place: `SPECIAL_EVENTS` in `src/data/events.ts`. The page builds everything
from it: the year calendar in Special gatherings, a card for each gathering, the announcement under the hero, the
phone bar's "Join us" button while a gathering is on, the "Add to calendar" file, the list for visitors without
JavaScript, the Gallery's name for its photos, and the search-engine information. Change a fact there and it changes
everywhere. Never add a date, time, venue, speaker or description the ministry has not published; anything left out
is simply not shown.

There are two kinds:

- **Every year** (Prayer Surges, Healing Streams): no `year`; `every` says how often in words (`'Monthly'`) and
  `months` lists the months (1 = January). These are never marked past.
- **One year** (the summits, the Prophetic School): `year` and `months`, and, only when a flyer gives them, `start` and
  `end` (`'2026-12-10'`), `times`, `theme`, `venue`, `speakers` and `flyer`.

How the status works, always in Jos time (WAT):

| The gathering has | Coming up | Happening now | Past |
|---|---|---|---|
| `start` and `end` dates | before its first day | from 00:00 on its first day to 23:59 on its last day | from 00:00 the day after its last day |
| a month only | before that month | during that month (shown as "This month") | after that month |

Only a gathering with real dates gets "Add to calendar", a dated search-engine entry and the announcement. A
month-only gathering shows its month and nothing more.

#### Add a gathering

1. Copy an entry in `SPECIAL_EVENTS` and change it. Give it a new `id` in lower case with hyphens and its year, e.g.
   `'april-nwas-2027'`; it is also the page address of its card (`/#april-nwas-2027`).
2. Month only: `name`, `year`, `months`. Add `short` if the name is long (the calendar shows `short`).
3. With a flyer:
   - Put the portrait and landscape flyer JPGs in `public/`.
   - Make the display copies (AVIF and WebP, no camera or location data):
     ```bash
     npm install --no-save sharp
     node scripts/export-flyer.mjs "public/<portrait>.jpg" "public/<landscape>.jpg" <id>
     ```
   - Fill in `flyer`: the two file paths, the width and height the script prints, `stem` set to the `<id>` you used,
     and `alt`: what the flyer says, in a sentence or two, for visitors who cannot see it.
   - Copy `start`, `end`, `times`, `theme`, `venue` and `speakers` exactly as the flyer prints them. Set
     `venue.atChurch` to `true` only when it is the church's own building (then "Directions" uses the church's map pin).
4. To announce it under the hero and point "Join us" to it while it runs, add `featured: true` (it needs `start`). One
   gathering at a time. The announcement shows from the deploy that adds it until its last day is over; a visitor can
   close it.
5. Preview, check the calendar, the card and the announcement, then ship.

When a new year starts, add that year's gatherings. Until a gathering of the new year is listed, the calendar keeps
showing the year just past.

#### Edit a gathering

Change the words in its entry. Keep `months` in agreement with `start`. If the flyer changes, replace the JPG
files and run the export again with the same `<id>`.

#### Archive a gathering

Nothing to do when it ends: it turns "Past" by itself, the announcement goes, and "Join us" returns to the next weekly
gathering. Its card stays, as a record of the year. To take a past gathering off the page altogether, delete its entry
from `SPECIAL_EVENTS`. If it has a photo story, remove that from `GALLERY_STORIES` in `src/data/photos.ts` first,
since the Gallery takes the story's name from the gathering. Its flyer files can stay in `public/` or be deleted.

One thing does not move by itself: visitors without JavaScript, and search engines, see the page as it was on the
last deploy. After a featured gathering ends, ship any change (or run the deploy again from the Actions tab) so
that view moves on too.

#### Conference photos (the December New Wine Apostolic Summit)

Its photo story is ready and hidden: `GALLERY_DNWAS_2026` in `src/data/photos.ts` is empty, so the Gallery does not
show it. When the photos arrive:

1. Check every photo for children and anyone who could be under 18, backgrounds included. Hold those back and list
   them in `HELD_PHOTOS` in `src/data/photos.ts` with the reason.
2. Run the rest through the photo pipeline (`docs/notes/photo-pipeline.md`): it crops out the photographer's stamp,
   converts to sRGB, removes all camera and location data, and writes the AVIF and WebP sizes into
   `public/images/photos/`.
3. For each photo, add an entry in `src/data/photos.ts` like the others, with `event: 'december-nwas-2026'`.
4. List them in `GALLERY_DNWAS_2026`, the cover first. The story appears in the Gallery, the heading's count
   ("Three gatherings, told in pictures") follows, and the summit's card gets a "See the photos" button.
5. The "Every photo" grid (`LIBRARY`, written by the photo pipeline) is a developer job: its `lib()` helper names
   the gathering from the file name (`lib-g...` is the graduation, anything else the August summit), so give the
   summit's library photos their own prefix, teach `lib()` that prefix, and add the summit to the line under "Every
   photo" in `src/components/sections/Library.tsx`.
6. Preview, run the checks, ship.

The event turns past by itself after 13 December 2026 (from 00:00 WAT on 14 December): there is no switch to flip.
To show the recap without waiting, you can only change the dates, and only if the ministry's dates were wrong.

## Preview

You need Node.js 20 or newer (from nodejs.org), installed once. Then, in a terminal in the project folder:

```bash
npm install          # once, the first time
npm run dev          # then open http://localhost:3000
```

The page reloads by itself as you save a file. Press Ctrl+C in the terminal to stop it.

Before shipping, check the finished build too:

```bash
npm run lint         # checks the files for mistakes; it must finish with no errors
npm run build        # builds the site exactly as it will go live
npm run preview      # open the address it prints to see that build
```

If `npm run lint` or `npm run build` shows an error, it names the file and line. The usual cause is a missing quote
mark or comma.

## Ship

The live site is built from the `gradient-landing` branch on GitHub. Anything that reaches that branch goes live within
a few minutes.

1. Work on your own branch, not on `gradient-landing`:
   ```bash
   git checkout -b my-change
   ```
2. When the preview looks right, save your change:
   ```bash
   git add -A
   git commit -m "Say in plain words what changed"
   ```
3. Bring it into `gradient-landing` and send it to GitHub:
   ```bash
   git checkout gradient-landing
   git merge --ff-only my-change
   git push origin gradient-landing
   ```
4. Watch it go live in the repository's Actions tab on GitHub. When the run is green, refresh the site.

Never push to `main`; it is not used for the live site. Do not change `.github/workflows`, `public/CNAME`,
`public/404.html`, `netlify.toml`, `vercel.json` or `vite.config.ts` unless you mean to change how the site is hosted.

### Undo a change that went live

```bash
git checkout gradient-landing
git revert --no-edit HEAD
git push origin gradient-landing
```

This adds a new change that reverses the last one, and the site goes back a few minutes later.

### Switch off offline support

If the saved offline copy ever causes trouble, set `offline` to `false` in `src/data/site.ts` and ship. Every
visitor's browser then removes its saved copy on their next visit.
