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
| Special gatherings (Prayer Surges, Healing Streams, I-NWAS) | `src/data/gatherings.ts` | `SPECIAL_GATHERINGS` (keep `when` and `months` in agreement) |
| Venue name and address | `src/data/site.ts` | `venue` |
| Map pin and directions | `src/data/site.ts` | `venue.lat` and `venue.lng`, and the same two numbers inside `venue.directionsUrl`; `venue.mapsLink` is the "Open in Google Maps" link |
| Giving accounts | `src/data/churchData.ts` | `BANK_ACCOUNTS`. Change these with great care, check every digit against the bank, and replace `public/Giving.jpg` so the downloadable image matches |
| Email addresses, phone numbers, social links | `src/data/churchData.ts` | `CONTACTS` |
| WhatsApp number | `src/data/site.ts` | `whatsapp`: international format with no `+` or spaces, e.g. `'2348012345678'`. Empty `''` hides every WhatsApp button |
| Prayer form sending | `src/data/site.ts` | `forms.web3formsAccessKey`: a free key from web3forms.com. While it is empty, the form opens the visitor's own email app instead of sending |
| Teachings in the Watch section | `src/data/sermons.ts` | `MANUAL_SERMONS`, or run the import (see "Teachings" below) |
| Our leadership | `src/data/leadership.ts` | Fill in `title`, `bio` and `photo`. A person appears only once they have a bio or a photo |
| What we believe | `src/data/beliefs.ts` | Add one entry per belief, in the ministry's approved words. The section appears with the first entry |
| Before you come (questions and answers) | `src/data/faq.ts` | Write an answer between the quotes of any waiting question. Questions with no answer stay hidden |
| Testimonies | `src/data/testimonies.ts` | Add a story only with the person's permission, and record how and when it was given. Only stories with `given: true` appear |
| Photos approved for the gallery | `src/data/site.ts` | `approvedPhotos`: a photo that may show someone under 18 stays hidden until its id is listed here |
| Which photos the gallery shows, and in what order | `src/data/photos.ts` | `GALLERY_INWAS` and `GALLERY_GRADUATION` |
| Privacy page and accessibility statement | `src/pages/Privacy.tsx` and `src/pages/Accessibility.tsx` | The wording between the tags; change the `UPDATED` date when you do |
| Downloadable meetings flyer | `public/Sunday and Monday Flyer.jpg` | Replace the file, keeping the same name |

Every content file starts with a short explanation and an example to copy. Read it before you add anything.

Things that update by themselves when you change the files above: the next-gathering countdown, the calendar, the
footer, search-engine information (meeting times, address and answered questions), and the site map.

### Photos

Each photo on the site is prepared in several sizes and formats, with all camera and location data removed. Adding a
new photo to the gallery or a section therefore needs the photo pipeline (see `docs/notes/photo-pipeline.md`), which is
a job for a developer. Two things you can do yourself:

- Leadership portraits: put a JPG or WebP (about 800 px wide, portrait shape) in `public/images/leaders/` and give its
  path in `src/data/leadership.ts`. Remove location data from the photo before adding it.
- Change the order of gallery photos, or remove one, by editing the lists in `src/data/photos.ts`.

Never add a photo of anyone under 18 without the ministry's approval.

### Teachings

Hand-written entries go in `MANUAL_SERMONS` in `src/data/sermons.ts`. To bring in the latest videos from the YouTube
channel, run this in a terminal in the project folder:

```bash
node scripts/import-youtube.mjs --dry-run   # shows what would be added, changes nothing
node scripts/import-youtube.mjs --limit 10  # adds them to src/data/sermons.imported.json
```

Check the titles in `src/data/sermons.imported.json` afterwards. The newest video teaching is shown large at the top
of the Watch section; the rest appear in a searchable list below it.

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
