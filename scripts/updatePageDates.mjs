/**
 * Builds src/data/pageDates.json: the last day each page's own content
 * changed on main, taken from git history. The sitemap lastmod and the peak
 * Article dateModified read it (src/lib/pageDates.ts).
 *
 * Peaks: a peak counts as changed in a main commit when its entry in
 * src/data/peaks/{peaks,routes,content,verification}.json differs from the
 * commit before (fields that never render on the peak page are ignored).
 * Changes up to BASELINE_END are the June 2026 data restructure, not content
 * edits, so they are skipped. Static pages (glossary, methodology, about)
 * count any main commit that touches their source files.
 *
 * Each entry also stores a hash of the current data, so
 * scripts/validatePageDates.ts can tell when a data change was committed
 * without rerunning this script.
 *
 * Run after changing peak data or a static page, before committing:
 *   node scripts/updatePageDates.mjs
 * Needs full git history (a shallow clone can't see old commits).
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const PEAK_DATA_FILES = ['peaks.json', 'routes.json', 'content.json', 'verification.json'];

/** Fields stored for the map or lists that the peak page itself does not show. */
const IGNORED_PEAK_FIELDS = new Set(['lineParent', 'lineParentSlug']);

/** Source files whose changes count as a content change for each static page. */
export const STATIC_PAGE_SOURCES = {
  glossary: ['src/data/glossary.ts', 'src/pages/glossary.astro'],
  methodology: ['src/pages/methodology.astro'],
  about: ['src/pages/about.astro'],
};

/** End of the June 2026 split/restructure of the peak data files. */
const BASELINE_END = '2026-06-30';

function canonical(value) {
  return JSON.stringify(value, (key, inner) => {
    if (inner && typeof inner === 'object' && !Array.isArray(inner)) {
      return Object.fromEntries(Object.keys(inner).sort().map((k) => [k, inner[k]]));
    }
    return inner;
  });
}

function stripIgnored(entry) {
  const copy = { ...entry };
  for (const field of IGNORED_PEAK_FIELDS) delete copy[field];
  return copy;
}

/** slug -> canonical string of that peak's entries across the data files. */
export function peakDataBySlug(filesByName) {
  const bySlug = {};
  for (const name of PEAK_DATA_FILES) {
    const rows = filesByName[name];
    if (!Array.isArray(rows)) continue;
    for (const row of rows) {
      if (!row || typeof row.slug !== 'string') continue;
      (bySlug[row.slug] ??= {})[name] = stripIgnored(row);
    }
  }
  return Object.fromEntries(Object.entries(bySlug).map(([slug, parts]) => [slug, canonical(parts)]));
}

export function hashText(text) {
  return createHash('sha256').update(text).digest('hex').slice(0, 16);
}

/** Current hashes from the working tree: { peaks: {slug: hash}, pages: {key: hash} }. */
export function currentHashes(root) {
  const files = {};
  for (const name of PEAK_DATA_FILES) {
    files[name] = JSON.parse(readFileSync(join(root, 'src/data/peaks', name), 'utf8'));
  }
  const peaks = Object.fromEntries(
    Object.entries(peakDataBySlug(files)).map(([slug, text]) => [slug, hashText(text)]),
  );
  const pages = Object.fromEntries(
    Object.entries(STATIC_PAGE_SOURCES).map(([key, sources]) => [
      key,
      hashText(sources.map((file) => readFileSync(join(root, file), 'utf8')).join('\n')),
    ]),
  );
  return { peaks, pages };
}

/** ISO timestamp -> YYYY-MM-DD in Eastern Time (the site's go-live convention). */
function easternDate(iso) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(iso));
}

function main() {
  const root = join(fileURLToPath(import.meta.url), '..', '..');
  const git = (...args) =>
    execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] });

  if (git('rev-parse', '--is-shallow-repository').trim() === 'true') {
    console.error('updatePageDates: shallow clone; run `git fetch --unshallow` first.');
    process.exit(1);
  }

  const showJson = (sha, path) => {
    try {
      return JSON.parse(git('show', `${sha}:${path}`));
    } catch {
      return null;
    }
  };

  // Peaks: walk main's first-parent history oldest to newest.
  const commits = git('log', '--first-parent', '--reverse', '--format=%H %cI', 'HEAD', '--', 'src/data/peaks/')
    .trim()
    .split('\n')
    .filter(Boolean)
    .map((line) => {
      const [sha, iso] = line.split(' ');
      return { sha, date: easternDate(iso) };
    });

  const peakDates = {};
  let previous = null;
  for (const commit of commits) {
    const files = {};
    for (const name of PEAK_DATA_FILES) files[name] = showJson(commit.sha, `src/data/peaks/${name}`);
    const current = peakDataBySlug(files);
    if (previous && commit.date > BASELINE_END) {
      for (const [slug, text] of Object.entries(current)) {
        if (previous[slug] !== text) peakDates[slug] = commit.date;
      }
    }
    previous = current;
  }

  // Uncommitted edits in the working tree go live with the next merge: date them today (ET).
  const today = easternDate(new Date().toISOString());
  const workingFiles = {};
  for (const name of PEAK_DATA_FILES) {
    workingFiles[name] = JSON.parse(readFileSync(join(root, 'src/data/peaks', name), 'utf8'));
  }
  for (const [slug, text] of Object.entries(peakDataBySlug(workingFiles))) {
    if (!previous || previous[slug] !== text) peakDates[slug] = today;
  }

  // Static pages: the last main commit touching any of their sources.
  const pageDates = {};
  for (const [key, sources] of Object.entries(STATIC_PAGE_SOURCES)) {
    const iso = git('log', '--first-parent', '-1', '--format=%cI', 'HEAD', '--', ...sources).trim();
    if (iso) pageDates[key] = easternDate(iso);
    if (git('status', '--porcelain', '--', ...sources).trim()) pageDates[key] = today;
  }

  const hashes = currentHashes(root);
  const out = {
    _note: 'Generated by scripts/updatePageDates.mjs. Do not edit by hand.',
    peaks: Object.fromEntries(
      Object.keys(hashes.peaks)
        .sort()
        .map((slug) => [slug, { modified: peakDates[slug] ?? null, hash: hashes.peaks[slug] }]),
    ),
    pages: Object.fromEntries(
      Object.keys(hashes.pages).map((key) => [key, { modified: pageDates[key] ?? null, hash: hashes.pages[key] }]),
    ),
  };
  writeFileSync(join(root, 'src/data/pageDates.json'), `${JSON.stringify(out, null, 2)}\n`);
  const dated = Object.values(out.peaks).filter((entry) => entry.modified).length;
  console.log(`updatePageDates: ${dated} peaks with a content change after ${BASELINE_END}; pages ${JSON.stringify(pageDates)}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main();
}
