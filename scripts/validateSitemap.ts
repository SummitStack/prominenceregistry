/**
 * Postbuild check that dist/sitemap.xml matches the built site:
 * - every built HTML page without a noindex robots tag is listed,
 * - every listed URL has a built page that is not noindex,
 * - no URL is listed twice, and every lastmod is a YYYY-MM-DD date,
 * - every page URL in dist/image-sitemap.xml has a built page,
 * - robots.txt points at both sitemaps.
 * Run after `astro build`.
 */
import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://prominenceregistry.com';
const DIST_DIR = path.join(process.cwd(), 'dist');
const errors: string[] = [];

function readDist(file: string): string | null {
  const full = path.join(DIST_DIR, file);
  return fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : null;
}

function isNoindex(html: string): boolean {
  return /<meta\s+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html);
}

/** Walk dist for index.html files and return their site paths ("/", "/katahdin/"). */
function builtPages(dir = DIST_DIR, base = ''): Map<string, string> {
  const pages = new Map<string, string>();
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('_') || entry.name === 'images') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      for (const [k, v] of builtPages(full, `${base}/${entry.name}`)) pages.set(k, v);
    } else if (entry.name === 'index.html') {
      pages.set(`${base}/`, full);
    }
  }
  return pages;
}

function locs(xml: string, tag: string): string[] {
  return [...xml.matchAll(new RegExp(`<${tag}>([^<]+)</${tag}>`, 'g'))].map((m) =>
    m[1].replace(/&amp;/g, '&').trim(),
  );
}

function toPath(url: string): string | null {
  return url.startsWith(SITE_URL) ? url.slice(SITE_URL.length) || '/' : null;
}

const sitemap = readDist('sitemap.xml');
if (!sitemap) {
  errors.push('Missing dist/sitemap.xml');
} else {
  const pages = builtPages();
  const indexable = new Set(
    [...pages].filter(([, file]) => !isNoindex(fs.readFileSync(file, 'utf8'))).map(([p]) => p),
  );
  const listed = locs(sitemap, 'loc');
  const seen = new Set<string>();

  for (const url of listed) {
    const pagePath = toPath(url);
    if (!pagePath) {
      errors.push(`sitemap.xml: ${url} is not on ${SITE_URL}`);
      continue;
    }
    if (seen.has(pagePath)) errors.push(`sitemap.xml: ${url} is listed twice`);
    seen.add(pagePath);
    if (!pagePath.endsWith('/')) errors.push(`sitemap.xml: ${url} is missing its trailing slash`);
    if (!pages.has(pagePath)) errors.push(`sitemap.xml: ${url} has no built page (would 404)`);
    else if (!indexable.has(pagePath)) errors.push(`sitemap.xml: ${url} is marked noindex`);
  }

  for (const pagePath of indexable) {
    if (pagePath === '/404/') continue;
    if (!seen.has(pagePath)) errors.push(`sitemap.xml: built page ${pagePath} is missing`);
  }

  for (const lastmod of locs(sitemap, 'lastmod')) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(lastmod)) errors.push(`sitemap.xml: bad lastmod "${lastmod}"`);
  }

  const imageSitemap = readDist('image-sitemap.xml');
  if (!imageSitemap) {
    errors.push('Missing dist/image-sitemap.xml');
  } else {
    for (const url of locs(imageSitemap, 'loc')) {
      const pagePath = toPath(url);
      if (pagePath && !pages.has(pagePath)) {
        errors.push(`image-sitemap.xml: ${url} has no built page (would 404)`);
      }
    }
  }

  console.log(`Sitemap check: ${listed.length} URLs listed, ${indexable.size} indexable pages built.`);
}

const robots = readDist('robots.txt') ?? '';
for (const file of ['sitemap.xml', 'image-sitemap.xml']) {
  if (!robots.includes(`Sitemap: ${SITE_URL}/${file}`)) {
    errors.push(`robots.txt does not reference ${SITE_URL}/${file}`);
  }
}

if (errors.length > 0) {
  console.error('Sitemap validation failed:');
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
console.log('Sitemap validation passed.');
