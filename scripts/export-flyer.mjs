#!/usr/bin/env node
/**
 * Display copies of an event flyer (docs/EDITING.md, "Special gatherings"): AVIF and WebP, in sRGB, with all camera,
 * location and other metadata removed, at the widths in FLYER_WIDTHS (src/data/events.ts), in public/images/events/.
 * The original JPGs stay in public/ as they are, for Download and Share.
 *
 *   npm install --no-save sharp          once (sharp is only needed for this, so it is not in package.json)
 *   node scripts/export-flyer.mjs "public/<portrait>.jpg" "public/<landscape>.jpg" <stem>
 *
 * <stem> is the flyer's `stem` in src/data/events.ts, e.g. december-nwas-2026. It also prints each original's size,
 * for the flyer's `width` and `height`, and warns if an original carries camera or location data.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WIDTHS = { portrait: [320, 640, 1024], landscape: [480, 960, 1280] };
const [portrait, landscape, stem] = process.argv.slice(2);
if (!portrait || !landscape || !stem) {
  console.error('Usage: node scripts/export-flyer.mjs "public/<portrait>.jpg" "public/<landscape>.jpg" <stem>');
  process.exit(1);
}
let sharp;
try {
  sharp = (await import('sharp')).default;
} catch {
  console.error('sharp is not installed. Run: npm install --no-save sharp');
  process.exit(1);
}
const out = path.join(ROOT, 'public', 'images', 'events');
fs.mkdirSync(out, { recursive: true });
for (const [kind, file] of [['portrait', portrait], ['landscape', landscape]]) {
  const src = path.resolve(ROOT, file);
  const meta = await sharp(src).metadata();
  console.log(`${kind}: ${file} is ${meta.width} x ${meta.height}${meta.exif ? ' (WARNING: carries EXIF data; save a clean copy before publishing the original)' : ''}`);
  for (const w of WIDTHS[kind]) {
    const img = sharp(src).toColourspace('srgb').resize({ width: w, withoutEnlargement: true });
    await img.clone().avif({ quality: 50, effort: 6 }).toFile(path.join(out, `${stem}-${kind}-${w}.avif`));
    await img.clone().webp({ quality: 74, effort: 6 }).toFile(path.join(out, `${stem}-${kind}-${w}.webp`));
    console.log(`  ${stem}-${kind}-${w}.avif and .webp`);
  }
}
