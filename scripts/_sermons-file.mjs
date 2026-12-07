// Shared helpers for the import scripts: read/merge/write src/data/sermons.imported.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const OUT_FILE = path.join(ROOT, 'src', 'data', 'sermons.imported.json');
export const SITE_FILE = path.join(ROOT, 'src', 'data', 'site.ts');

export function readExisting() {
  try {
    return JSON.parse(fs.readFileSync(OUT_FILE, 'utf8'));
  } catch {
    return [];
  }
}

/** Merge by id (new data replaces old entries with the same id), newest first, then write. */
export function mergeAndWrite(items, { dryRun = false } = {}) {
  const byId = new Map(readExisting().map((s) => [s.id, s]));
  let added = 0;
  for (const item of items) {
    if (!byId.has(item.id)) added++;
    byId.set(item.id, item);
  }
  const all = [...byId.values()].sort((a, b) => b.date.localeCompare(a.date));
  if (dryRun) {
    console.log(JSON.stringify(items.slice(0, 3), null, 2));
    console.log(`Dry run: ${items.length} found, ${added} new. Nothing written.`);
    return;
  }
  fs.writeFileSync(OUT_FILE, JSON.stringify(all, null, 2) + '\n');
  console.log(`Wrote ${OUT_FILE}: ${items.length} found, ${added} new, ${all.length} total.`);
}

export function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const [k, v] = a.slice(2).split('=');
      args[k] = v ?? (argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true);
    } else args._.push(a);
  }
  return args;
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“' };
export function decodeEntities(s = '') {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
}

export function stripHtml(s = '') {
  return decodeEntities(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

export function clip(s, n = 300) {
  return s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s;
}
