# New Wine School of the Spirit — website

The one-page website for New Wine School of the Spirit, Jos, Plateau State, Nigeria.
Live at **https://newwinenexus.com**.

## Stack

- [React 19](https://react.dev) with TypeScript
- [Vite 6](https://vite.dev) for the dev server and build
- [Tailwind CSS v4](https://tailwindcss.com) (theme tokens live in `src/index.css`)
- [framer-motion](https://motion.dev) for the few animations, [lucide-react](https://lucide.dev) for icons

There is no server and no database: the build is a folder of static files.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm run build      # production build into dist/
npm run preview    # serve the built dist/ locally
npm run lint       # type-check (tsc --noEmit); must pass before pushing
```

## Deploying

Deployment is automatic through GitHub Actions (`.github/workflows/deploy.yml`):

- **Pushing to `gradient-landing` deploys the live site** to GitHub Pages at newwinenexus.com.
- **`main` is not allowed to deploy.** The workflow also runs on `main`, but the repository's
  `github-pages` environment only accepts `gradient-landing`, so those runs fail on purpose.
- Work on a separate branch (for example `revamp`), check it with `npm run build` and `npm run lint`,
  and merge into `gradient-landing` only when it is ready to go live.

`netlify.toml` and `vercel.json` are kept so the same build can also be hosted on Netlify or Vercel.
Don't change the deploy workflow, `public/CNAME` or `public/404.html` unless you mean to change hosting.

## Editing content

A plain guide for non-developers, covering every content file, previewing and shipping: [docs/EDITING.md](docs/EDITING.md).

Most changes are text edits in `src/data/`:

| What | Where |
|---|---|
| Name, tagline, meeting days and times, venue, map links, emails, phones, social links, WhatsApp number, form key | `src/data/site.ts` |
| Bank and payment accounts for giving | `BANK_ACCOUNTS` in `src/data/churchData.ts` |
| Contact emails, phone numbers and social profiles | `CONTACTS` in `src/data/churchData.ts` |
| Gallery albums, photos and captions | `src/components/Gallery.tsx` (photos live in `public/images/`) |

Things that switch themselves on when you fill them in (in `src/data/site.ts`):

- `whatsapp`: a number in international format without `+` or spaces (e.g. `2348012345678`).
  WhatsApp buttons appear in Contact, in the prayer form and in the footer.
- `forms.web3formsAccessKey`: a free key from https://web3forms.com. Until it is set the prayer
  form offers "Email us" instead of sending.

If meeting times, the venue or links change, also update `index.html`: the page description and the
share tags repeat them so link previews see them without running JavaScript. The structured data
(JSON-LD) is written by the build from the site's own data (`src/lib/structuredData.ts`). The share image is `public/og-image.jpg` (1200×630).

### Teachings (Watch section)

Teachings live in `src/data/sermons.ts` (typed: id, title, speaker, date, series, scripture,
type video/audio/text, youtubeId, audioUrl, thumbnail, description, source). While the list is
empty the page invites people to join live and subscribe, with a click-to-load player for the
channel's latest uploads. As soon as there is a teaching, the newest video is shown large at the
top, and a searchable list with a series filter appears on its own.

Two import scripts fill `src/data/sermons.imported.json`. They only run when you run them:

```bash
npm run import:youtube -- --dry-run                    # preview the latest ~15 channel uploads
npm run import:youtube -- --limit 10 --speaker "Apostle Babs Adewunmi"
npm run import:wordpress -- https://newineapp.wordpress.com --limit 50 --dry-run
npm run import:wordpress -- <blog url> --category <slug> --series "<series name>"
```

Workflow: run with `--dry-run`, check the output, run again without it, review the JSON
(fix titles, add `series` or `scripture` by hand), then `npm run build` and commit. Entries are
merged by id, so running an import again updates rather than duplicates. To hide an imported
entry, delete it from the JSON. Hand-written entries go in `MANUAL_SERMONS` in `sermons.ts`.

Images: put new photos in `public/images/`, keep them around 1600px wide and under 300 KB,
and reference them as `/images/...` (paths are case-sensitive on the live server).

## Project layout

```
public/            static files served as-is (photos, logo, giving image, flyer, CNAME, 404.html)
src/main.tsx       entry point
src/App.tsx        page layout
src/components/    one component per section or widget
src/data/          content and settings (edit these)
src/index.css      Tailwind theme: colours, fonts, corners
docs/notes/        old planning notes and prompts, kept for reference
```
