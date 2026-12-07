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
