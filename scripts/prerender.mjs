// Runs after `vite build` (see the build script in package.json):
// 1. Renders the first screen to static HTML and puts it inside <div id="root"> in dist/index.html: the header, the
//    hero (headline, text, photo, buttons) and the next gathering, which paint as soon as the HTML arrives, before
//    any JavaScript. main.tsx then hydrates it, and the sections after the hero render in the browser (App.tsx).
//    Visitors without JavaScript get the essentials in a <noscript> after it (NoscriptEssentials).
// 2. Inlines the stylesheet (about 15 KB gzipped) so the first paint does not wait for a second request.
// 3. Requests the app script only after the first contentful paint has actually been shown (Paint Timing), not
//    merely after the first frame began: on a slow first frame the page appears before any script work.
//    The page is readable without it (in-page links work natively), so on a slow connection the fonts and the
//    hero photo get the bandwidth first; the script then hydrates the page. Fallbacks: a 3 s timer (a tab
//    opened in the background never paints) and, without Paint Timing, the next frame.
// 5. Writes dist/sw.js: the offline worker, or, with SITE.offline off, the worker that removes itself (the kill
//    switch; see src/lib/serviceWorker.ts). Its version is a hash of the finished page, so each deploy replaces it.
// 6. Leaves the files of held photos (see src/entry-prerender.tsx, heldPhotoIds) out of dist.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const indexPath = path.join(dist, 'index.html');

const { render, calendars, serviceWorker, heldPhotoIds, structuredDataTags, pages, noscript, eventStripScript } = await import(pathToFileURL(path.join(ssrDir, 'entry-prerender.js')).href);

// 4. Calendar files: a real .ics per weekly meeting and per dated special gathering (iPhones open these far more reliably than data: links)
fs.mkdirSync(path.join(dist, 'cal'), { recursive: true });
for (const [id, ics] of calendars()) fs.writeFileSync(path.join(dist, 'cal', `${id}.ics`), ics);
const appHtml = await render();

let html = fs.readFileSync(indexPath, 'utf8');

const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`);
html = html.replace(marker, () => `<div id="root">${appHtml}</div>${noscript()}`);

// 1b. Structured data (src/lib/structuredData.ts), from the same data as the page
// 1c. The announcement under the hero: hidden before the first paint once its gathering is over (see eventStripScript)
const stripMarker = '/*event-strip*/';
if (!html.includes(stripMarker)) throw new Error(`prerender: ${stripMarker} not found in dist/index.html`);
html = html.replace(stripMarker, () => eventStripScript(new Date()));

const ldMarker = '<!--structured-data-->';
if (!html.includes(ldMarker)) throw new Error(`prerender: ${ldMarker} not found in dist/index.html`);
html = html.replace(ldMarker, () => structuredDataTags());

const cssLink = html.match(/<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+\.css)">/);
if (!cssLink) throw new Error('prerender: stylesheet link not found in dist/index.html');
const css = fs.readFileSync(path.join(dist, cssLink[1]), 'utf8');
html = html.replace(cssLink[0], () => `<style>${css}</style>`);

const entry = /<script type="module" crossorigin src="(\/assets\/[^"]+\.js)"><\/script>/;
if (!entry.test(html)) throw new Error('prerender: app script tag not found in dist/index.html');
html = html.replace(
  entry,
  (_, src) =>
    `<script>(function(){var done=0;function go(){if(done)return;done=1;var s=document.createElement('script');s.type='module';s.crossOrigin='';s.src='${src}';document.head.appendChild(s)}try{if(PerformanceObserver.supportedEntryTypes.indexOf('paint')>-1){new PerformanceObserver(function(l){if(l.getEntriesByName('first-contentful-paint').length)setTimeout(go,0)}).observe({type:'paint',buffered:true});setTimeout(go,3000);return}}catch(e){}requestAnimationFrame(function(){setTimeout(go,0)})})()</script>`,
);

fs.writeFileSync(indexPath, html);

// 4b. The plain pages (privacy, accessibility): static HTML with the same inlined stylesheet, no JavaScript
const esc = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const sitemapUrls = [];
for (const p of pages()) {
  const dir = path.join(dist, p.path);
  fs.mkdirSync(dir, { recursive: true });
  const url = `https://newwinenexus.com${p.path}`;
  fs.writeFileSync(
    path.join(dir, 'index.html'),
    `<!doctype html>
<html lang="en" style="background-color: #0d0512; color-scheme: dark;">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="dark" />
    <meta name="theme-color" content="#120613" />
    <title>${esc(p.title)}</title>
    <meta name="description" content="${esc(p.description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${esc(p.title)}" />
    <meta property="og:description" content="${esc(p.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="https://newwinenexus.com/og-image.jpg" />
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="preload" href="/fonts/InstrumentSans-400.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/fonts/BricolageGrotesque-500.woff2" as="font" type="font/woff2" crossorigin />
    <style>${css}</style>
  </head>
  <body>${p.body}</body>
</html>
`,
  );
  sitemapUrls.push(url);
}
// The sitemap: the home page and the plain pages
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['https://newwinenexus.com/', ...sitemapUrls].map((u) => `  <url><loc>${u}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`).join('\n')}
</urlset>
`,
);

// 5. The service worker
const version = crypto.createHash('sha256').update(html).digest('hex').slice(0, 10);
fs.writeFileSync(path.join(dist, 'sw.js'), serviceWorker(version));

// 6. Held photos (may show someone under 18, not approved yet in SITE.approvedPhotos): leave their files out of the
//    published site. They stay in public/images/photos and ship by themselves once approved.
const photosDir = path.join(dist, 'images', 'photos');
let held = 0;
for (const id of heldPhotoIds()) {
  if (html.includes(id)) throw new Error(`prerender: held photo ${id} is on the page`);
  for (const file of fs.existsSync(photosDir) ? fs.readdirSync(photosDir) : []) {
    if (file.startsWith(`${id}-`)) {
      fs.rmSync(path.join(photosDir, file));
      held++;
    }
  }
}

fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`prerender: ${(appHtml.length / 1024).toFixed(1)} KB of HTML and ${(css.length / 1024).toFixed(1)} KB of CSS inlined into dist/index.html`);
if (held) console.log(`prerender: ${held} files of held photos left out of dist`);
