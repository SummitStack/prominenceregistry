/**
 * Prebuild check that src/data/pageDates.json matches the current peak data
 * and static page sources. A mismatch means content changed without rerunning
 * `node scripts/updatePageDates.mjs`, so the sitemap lastmod and Article
 * dateModified would miss that change.
 *
 * Fails preview and local builds; on the production branch (main) it only
 * warns, so a forgotten rerun never blocks a deploy.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { currentHashes } from './updatePageDates.mjs';

type Entry = { modified: string | null; hash: string };
const root = process.cwd();
const stored = JSON.parse(readFileSync(join(root, 'src/data/pageDates.json'), 'utf8')) as {
  peaks: Record<string, Entry>;
  pages: Record<string, Entry>;
};
const now = currentHashes(root) as { peaks: Record<string, string>; pages: Record<string, string> };

const problems: string[] = [];
for (const [slug, hash] of Object.entries(now.peaks)) {
  if (!stored.peaks[slug]) problems.push(`peak ${slug} is missing`);
  else if (stored.peaks[slug].hash !== hash) problems.push(`peak ${slug} changed`);
}
for (const slug of Object.keys(stored.peaks)) {
  if (!(slug in now.peaks)) problems.push(`peak ${slug} no longer exists`);
}
for (const [key, hash] of Object.entries(now.pages)) {
  if (stored.pages[key]?.hash !== hash) problems.push(`page ${key} changed`);
}

if (problems.length > 0) {
  const message = `pageDates.json is out of date (${problems.slice(0, 10).join('; ')}${
    problems.length > 10 ? `; +${problems.length - 10} more` : ''
  }). Run: node scripts/updatePageDates.mjs`;
  if (process.env.CF_PAGES_BRANCH === 'main') {
    console.warn(`WARNING: ${message}`);
  } else {
    console.error(message);
    process.exit(1);
  }
} else {
  console.log('✓ pageDates.json matches current content');
}
