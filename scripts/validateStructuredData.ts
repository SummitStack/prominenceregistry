import fs from 'node:fs';
import path from 'node:path';

import peaksData from '../src/data/peaks';
import { getProminenceRankBySlug, peakListDefinitions } from '../src/data/peakLists.ts';
import { SITE_URL } from '../src/lib/constants.ts';
import { getOrganizationId, getPeakHeroImageUrl, getWebSiteId } from '../src/lib/schema-generator.ts';
import { buildPeakHeroAlt } from '../src/utils/imageHelpers.ts';

const DIST_DIR = path.join(process.cwd(), 'dist');
const errors: string[] = [];

type JsonObject = Record<string, unknown>;

type PeakRecord = (typeof peaksData)[number];

function parseJsonLdBlocks(html: string): JsonObject[] {
  const blocks: JsonObject[] = [];
  const pattern = /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;

  for (const match of html.matchAll(pattern)) {
    try {
      const parsed = JSON.parse(match[1]) as unknown;
      if (parsed && typeof parsed === 'object') {
        blocks.push(parsed as JsonObject);
      }
    } catch {
      errors.push('Failed to parse JSON-LD block');
    }
  }

  return blocks;
}

function graphItems(block: JsonObject): JsonObject[] {
  const graph = block['@graph'];
  if (Array.isArray(graph)) {
    return graph.filter((item): item is JsonObject => !!item && typeof item === 'object');
  }
  return [block];
}

function findByType(blocks: JsonObject[], type: string): JsonObject | undefined {
  for (const block of blocks) {
    const match = graphItems(block).find((item) => item['@type'] === type);
    if (match) return match;
  }
  return undefined;
}

function hasStructuredData(blocks: JsonObject[]): boolean {
  return ['Mountain', 'Article', 'BreadcrumbList', 'ImageObject'].some(
    (type) => !!findByType(blocks, type),
  );
}

function isNonCanonicalPeaksPageUrl(url: string): boolean {
  try {
    const parsed = new URL(url, SITE_URL);
    const pathname = parsed.pathname;
    return pathname === '/peaks' || pathname.startsWith('/peaks/');
  } catch {
    return url === '/peaks' || url.startsWith('/peaks/');
  }
}

function isAbsoluteHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function collectUrls(value: unknown, urls: string[]): void {
  if (typeof value === 'string') {
    if (value.startsWith('http') || value.startsWith('/')) {
      urls.push(value);
    }
    return;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      collectUrls(item, urls);
    }
    return;
  }

  if (value && typeof value === 'object') {
    for (const nested of Object.values(value as JsonObject)) {
      collectUrls(nested, urls);
    }
  }
}

function validatePrimaryImageSchema(
  slug: string,
  blocks: JsonObject[],
  article: JsonObject,
  webPage: JsonObject | undefined,
): void {
  const peak = peaksData.find((entry) => entry.slug === slug);
  if (!peak) return;

  const expectedHeroUrl = getPeakHeroImageUrl(peak, SITE_URL);
  const imageObject = findByType(blocks, 'ImageObject');

  if (!expectedHeroUrl) {
    if (imageObject) {
      errors.push(`[${slug}] page without hero image must not emit ImageObject JSON-LD`);
    }
    if (webPage && 'primaryImageOfPage' in webPage) {
      errors.push(`[${slug}] WebPage.primaryImageOfPage must not be set without a hero image`);
    }
    return;
  }

  if (!imageObject) {
    errors.push(`[${slug}] published page with hero image is missing ImageObject JSON-LD`);
    return;
  }

  for (const field of ['url', 'contentUrl'] as const) {
    const value = imageObject[field];
    if (typeof value !== 'string' || !isAbsoluteHttpUrl(value)) {
      errors.push(`[${slug}] ImageObject.${field} must be an absolute URL`);
    } else if (value !== expectedHeroUrl) {
      errors.push(`[${slug}] ImageObject.${field} must match the peak hero image URL`);
    }
  }

  const caption = imageObject.caption;
  const expectedCaption = buildPeakHeroAlt(slug);
  if (typeof caption !== 'string' || caption.length === 0) {
    errors.push(`[${slug}] ImageObject.caption is missing`);
  } else if (caption !== expectedCaption) {
    errors.push(`[${slug}] ImageObject.caption must match the peak hero image alt text`);
  }

  if (imageObject.representativeOfPage !== true) {
    errors.push(`[${slug}] ImageObject.representativeOfPage must be true`);
  }

  const primaryImage = webPage?.primaryImageOfPage;
  if (!primaryImage || typeof primaryImage !== 'object') {
    errors.push(`[${slug}] WebPage.primaryImageOfPage is missing`);
    return;
  }

  const primaryImageId = (primaryImage as JsonObject)['@id'];
  const imageObjectId = imageObject['@id'];
  if (typeof primaryImageId !== 'string' || primaryImageId.length === 0) {
    errors.push(`[${slug}] WebPage.primaryImageOfPage must reference ImageObject @id`);
  } else if (typeof imageObjectId === 'string' && primaryImageId !== imageObjectId) {
    errors.push(`[${slug}] WebPage.primaryImageOfPage must reference the primary ImageObject`);
  }
}

function validatePublishedPeak(slug: string, html: string): void {
  const blocks = parseJsonLdBlocks(html);
  if (blocks.length === 0) {
    errors.push(`[${slug}] published page is missing JSON-LD`);
    return;
  }

  const mountain = findByType(blocks, 'Mountain');
  const article = findByType(blocks, 'Article');
  const breadcrumb = findByType(blocks, 'BreadcrumbList');
  const webPage = findByType(blocks, 'WebPage');
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];

  for (const role of ['publisher', 'author'] as const) {
    const entity = article?.[role] as JsonObject | undefined;
    if (article && (!entity || entity['@id'] !== getOrganizationId(SITE_URL) || typeof entity.name !== 'string')) {
      errors.push(`[${slug}] Article ${role} must be the Organization (@id ${getOrganizationId(SITE_URL)}, with name)`);
    }
  }

  if (!webPage) {
    errors.push(`[${slug}] published page is missing WebPage JSON-LD`);
  } else {
    if (webPage['@id'] !== canonical || webPage.url !== canonical) {
      errors.push(`[${slug}] WebPage @id and url must equal the canonical URL`);
    }
    const isPartOf = webPage.isPartOf as JsonObject | undefined;
    if (!isPartOf || isPartOf['@id'] !== getWebSiteId(SITE_URL)) {
      errors.push(`[${slug}] WebPage.isPartOf must reference ${getWebSiteId(SITE_URL)}`);
    }
  }

  if (!mountain) {
    errors.push(`[${slug}] published page is missing Mountain JSON-LD`);
  } else {
    if ('elevation' in mountain) {
      errors.push(`[${slug}] Mountain must not have root-level elevation`);
    }

    const geo = mountain.geo;
    if (!geo || typeof geo !== 'object') {
      errors.push(`[${slug}] Mountain.geo is missing`);
    } else {
      const geoObj = geo as JsonObject;
      const elevation = geoObj.elevation;
      if (typeof elevation !== 'string' || !elevation.endsWith(' ft')) {
        errors.push(`[${slug}] Mountain.geo.elevation must be a string ending in " ft"`);
      }
    }
  }

  if (!article) {
    errors.push(`[${slug}] published page is missing Article JSON-LD`);
  } else {
    for (const field of ['headline', 'description', 'url'] as const) {
      if (typeof article[field] !== 'string' || article[field].length === 0) {
        errors.push(`[${slug}] Article.${field} is missing`);
      }
    }

    // schema.org defines primaryImageOfPage on WebPage only.
    if ('primaryImageOfPage' in article) {
      errors.push(`[${slug}] Article must not carry primaryImageOfPage (WebPage property)`);
    }

    const isoDate = /^\d{4}-\d{2}-\d{2}$/;
    const { datePublished, dateModified } = article;
    if (typeof dateModified !== 'string' || !isoDate.test(dateModified)) {
      errors.push(`[${slug}] Article.dateModified must be a YYYY-MM-DD date`);
    }
    if (datePublished !== undefined) {
      if (typeof datePublished !== 'string' || !isoDate.test(datePublished)) {
        errors.push(`[${slug}] Article.datePublished must be a YYYY-MM-DD date`);
      } else if (typeof dateModified === 'string' && dateModified < datePublished) {
        errors.push(`[${slug}] Article.dateModified must not precede datePublished`);
      }
    }

    validatePrimaryImageSchema(slug, blocks, article, webPage);
  }

  if (!breadcrumb) {
    errors.push(`[${slug}] published page is missing BreadcrumbList JSON-LD`);
  } else {
    const items = breadcrumb.itemListElement;
    if (!Array.isArray(items) || items.length < 2) {
      errors.push(`[${slug}] BreadcrumbList must have at least two ListItems`);
    } else {
      for (const [index, item] of items.entries()) {
        if (!item || typeof item !== 'object') {
          errors.push(`[${slug}] BreadcrumbList item ${index + 1} is invalid`);
          continue;
        }
        const listItem = item as JsonObject;
        const itemUrl = listItem.item;
        if (typeof itemUrl !== 'string' || itemUrl.length === 0) {
          errors.push(`[${slug}] BreadcrumbList item ${index + 1} is missing item URL`);
        } else if (isNonCanonicalPeaksPageUrl(itemUrl)) {
          errors.push(`[${slug}] BreadcrumbList item ${index + 1} uses non-canonical /peaks/ URL`);
        }
      }
    }
  }

  const urls: string[] = [];
  for (const block of blocks) {
    collectUrls(block, urls);
  }
  for (const url of urls) {
    if (isNonCanonicalPeaksPageUrl(url)) {
      errors.push(`[${slug}] JSON-LD contains non-canonical /peaks/ URL: ${url}`);
    }
  }
}

function validateUnpublishedPeak(slug: string, html: string): void {
  const blocks = parseJsonLdBlocks(html);
  if (hasStructuredData(blocks)) {
    errors.push(
      `[${slug}] unpublished/noindex page must not emit Mountain, Article, BreadcrumbList, or ImageObject JSON-LD`,
    );
  }
}

for (const peak of peaksData) {
  const htmlPath = path.join(DIST_DIR, peak.slug, 'index.html');
  const hasBuiltPage = fs.existsSync(htmlPath);

  if (peak.published === true) {
    if (!hasBuiltPage) {
      errors.push(`[${peak.slug}] missing built page at dist/${peak.slug}/index.html`);
      continue;
    }

    const html = fs.readFileSync(htmlPath, 'utf8');
    validatePublishedPeak(peak.slug, html);
    continue;
  }

  if (hasBuiltPage) {
    const html = fs.readFileSync(htmlPath, 'utf8');
    validateUnpublishedPeak(peak.slug, html);
  }
}

// ---------------------------------------------------------------------------
// Rank consistency and list-page structured data
// ---------------------------------------------------------------------------

const registryRankBySlug = getProminenceRankBySlug();

function decodeHtml(value: string): string {
  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function readAttributes(tag: string): Record<string, string> {
  const attributes: Record<string, string> = {};
  for (const match of tag.matchAll(/([\w-]+)="([^"]*)"/g)) {
    attributes[match[1]] = decodeHtml(match[2]);
  }
  return attributes;
}

function rowsWithAttribute(html: string, attribute: string): Record<string, string>[] {
  const rows: Record<string, string>[] = [];
  for (const match of html.matchAll(/<tr\b[^>]*>/g)) {
    const attributes = readAttributes(match[0]);
    if (attribute in attributes) rows.push(attributes);
  }
  return rows;
}

// Peak pages: the hero rank badge must be the registry rank.
for (const peak of peaksData) {
  if (peak.published !== true) continue;
  const htmlPath = path.join(DIST_DIR, peak.slug, 'index.html');
  if (!fs.existsSync(htmlPath)) continue;
  const html = fs.readFileSync(htmlPath, 'utf8');
  const badge = html.match(/data-registry-rank="(\d+)"/);
  const expected = registryRankBySlug.get(peak.slug);
  if (!badge) {
    errors.push(`[${peak.slug}] rank badge is missing data-registry-rank`);
  } else if (Number(badge[1]) !== expected) {
    errors.push(`[${peak.slug}] rank badge shows ${badge[1]}, registry rank is ${expected}`);
  }
}

// Home page: table ranks and ItemList positions must both be the registry rank.
{
  const homePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(homePath)) {
    errors.push('[home] missing built page at dist/index.html');
  } else {
    const html = fs.readFileSync(homePath, 'utf8');
    for (const row of rowsWithAttribute(html, 'data-registry-rank')) {
      const expected = registryRankBySlug.get(row['data-slug']);
      if (Number(row['data-registry-rank']) !== expected) {
        errors.push(`[home] table rank for ${row['data-slug']} is ${row['data-registry-rank']}, registry rank is ${expected}`);
      }
    }

    // Site name: Google reads the WebSite node on the home page.
    const homeBlocks = parseJsonLdBlocks(html);
    const webSite = findByType(homeBlocks, 'WebSite');
    if (!webSite) {
      errors.push('[home] WebSite JSON-LD is missing');
    } else {
      if (webSite.name !== 'Prominence Registry') errors.push('[home] WebSite name must be "Prominence Registry"');
      if (webSite.url !== `${SITE_URL}/`) errors.push(`[home] WebSite url must be ${SITE_URL}/`);
      if (webSite['@id'] !== getWebSiteId(SITE_URL)) errors.push(`[home] WebSite @id must be ${getWebSiteId(SITE_URL)}`);
      const webSitePublisher = webSite.publisher as JsonObject | undefined;
      if (!webSitePublisher || webSitePublisher['@id'] !== getOrganizationId(SITE_URL)) {
        errors.push('[home] WebSite publisher must reference the Organization @id');
      }
    }
    const organization = findByType(homeBlocks, 'Organization');
    if (!organization || organization['@id'] !== getOrganizationId(SITE_URL)) {
      errors.push(`[home] Organization JSON-LD with @id ${getOrganizationId(SITE_URL)} is missing`);
    } else {
      const logo = organization.logo as JsonObject | undefined;
      const logoUrl = typeof logo?.url === 'string' ? logo.url : '';
      const logoFile = logoUrl.startsWith(`${SITE_URL}/`) ? path.join(DIST_DIR, logoUrl.slice(SITE_URL.length + 1)) : '';
      if (!logoFile || !fs.existsSync(logoFile)) {
        errors.push('[home] Organization logo must be an absolute site URL to a built file');
      }
    }
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (canonical !== `${SITE_URL}/`) errors.push(`[home] canonical must be ${SITE_URL}/`);
    const ogSiteName = html.match(/<meta property="og:site_name" content="([^"]+)"/)?.[1];
    if (ogSiteName !== 'Prominence Registry') errors.push('[home] og:site_name must be "Prominence Registry"');

    const itemList = findByType(homeBlocks, 'ItemList');
    if (!itemList || !Array.isArray(itemList.itemListElement)) {
      errors.push('[home] ItemList JSON-LD is missing');
    } else {
      for (const item of itemList.itemListElement as JsonObject[]) {
        const url = typeof item.url === 'string' ? item.url : '';
        const slug = url.replace(`${SITE_URL}/`, '').replace(/\/$/, '');
        const expected = registryRankBySlug.get(slug);
        if (item.position !== expected) {
          errors.push(`[home] ItemList position for ${slug} is ${String(item.position)}, registry rank is ${expected}`);
        }
      }
    }
  }
}

// List pages: ItemList and BreadcrumbList must match what the page shows.
for (const definition of peakListDefinitions) {
  const label = `lists/${definition.slug}`;
  const htmlPath = path.join(DIST_DIR, 'lists', definition.slug, 'index.html');
  if (!fs.existsSync(htmlPath)) {
    errors.push(`[${label}] missing built page`);
    continue;
  }

  const html = fs.readFileSync(htmlPath, 'utf8');
  const blocks = parseJsonLdBlocks(html);
  const canonical = `${SITE_URL}/lists/${definition.slug}/`;
  const listPeaks = definition.getPeaks();
  const rows = rowsWithAttribute(html, 'data-list-rank');

  if (rows.length !== listPeaks.length) {
    errors.push(`[${label}] table has ${rows.length} ranked rows, expected ${listPeaks.length}`);
  }

  const itemList = findByType(blocks, 'ItemList');
  if (!itemList) {
    errors.push(`[${label}] ItemList JSON-LD is missing`);
  } else {
    const items = Array.isArray(itemList.itemListElement)
      ? (itemList.itemListElement as JsonObject[])
      : [];
    if (itemList.url !== canonical) {
      errors.push(`[${label}] ItemList.url must equal the canonical URL`);
    }
    if (itemList.numberOfItems !== items.length || items.length !== listPeaks.length) {
      errors.push(`[${label}] ItemList.numberOfItems (${String(itemList.numberOfItems)}) must equal ${listPeaks.length} items`);
    }
    items.forEach((item, index) => {
      const row = rows[index];
      const peak = listPeaks[index];
      if (item.position !== index + 1) {
        errors.push(`[${label}] ItemList item ${index + 1} has position ${String(item.position)}`);
      }
      if (row && Number(row['data-list-rank']) !== item.position) {
        errors.push(`[${label}] ItemList position ${String(item.position)} does not match table rank ${row['data-list-rank']}`);
      }
      if (row && row['data-peak-name'] !== item.name) {
        errors.push(`[${label}] ItemList item ${index + 1} is "${String(item.name)}" but the table shows "${row['data-peak-name']}"`);
      }
      if (peak) {
        const expectedUrl = peak.published === true ? `${SITE_URL}/${peak.slug}/` : undefined;
        if (item.url !== expectedUrl) {
          errors.push(`[${label}] ItemList item ${index + 1} url should be ${expectedUrl ?? 'absent (no guide page)'}`);
        }
      }
    });
  }

  const breadcrumb = findByType(blocks, 'BreadcrumbList');
  const expectedCrumbs = [
    { name: 'Prominence Registry', item: `${SITE_URL}/` },
    { name: 'Lists', item: `${SITE_URL}/lists/` },
    { name: definition.title, item: canonical },
  ];
  if (!breadcrumb || !Array.isArray(breadcrumb.itemListElement)) {
    errors.push(`[${label}] BreadcrumbList JSON-LD is missing`);
  } else {
    const crumbs = breadcrumb.itemListElement as JsonObject[];
    if (crumbs.length !== expectedCrumbs.length) {
      errors.push(`[${label}] BreadcrumbList must have ${expectedCrumbs.length} items`);
    }
    expectedCrumbs.forEach((expected, index) => {
      const crumb = crumbs[index];
      if (!crumb) return;
      if (crumb.position !== index + 1 || crumb.name !== expected.name || crumb.item !== expected.item) {
        errors.push(`[${label}] BreadcrumbList item ${index + 1} must be ${expected.name} <${expected.item}>`);
      }
    });
    const visible = html.match(/<nav class="breadcrumb"[^>]*>([\s\S]*?)<\/nav>/);
    const visibleText = visible ? decodeHtml(visible[1].replace(/<[^>]+>/g, '')) : '';
    for (const expected of expectedCrumbs) {
      if (!visibleText.includes(expected.name)) {
        errors.push(`[${label}] visible breadcrumb is missing "${expected.name}"`);
      }
    }
  }
}

// Other pages with a visible breadcrumb: /lists/, the New England Fifty Finest,
// Colorado's Fifty Finest and Ultras by jut. Their BreadcrumbList must match the visible trail.
const extraBreadcrumbPages: { label: string; file: string; crumbs: { name: string; item: string }[] }[] = [
  {
    label: 'lists',
    file: path.join(DIST_DIR, 'lists', 'index.html'),
    crumbs: [
      { name: 'Prominence Registry', item: `${SITE_URL}/` },
      { name: 'Lists', item: `${SITE_URL}/lists/` },
    ],
  },
  {
    label: 'lists/new-england-fifty-finest',
    file: path.join(DIST_DIR, 'lists', 'new-england-fifty-finest', 'index.html'),
    crumbs: [
      { name: 'Prominence Registry', item: `${SITE_URL}/` },
      { name: 'Lists', item: `${SITE_URL}/lists/` },
      { name: 'New England Fifty Finest', item: `${SITE_URL}/lists/new-england-fifty-finest/` },
    ],
  },
  {
    label: 'lists/colorado-fifty-finest',
    file: path.join(DIST_DIR, 'lists', 'colorado-fifty-finest', 'index.html'),
    crumbs: [
      { name: 'Prominence Registry', item: `${SITE_URL}/` },
      { name: 'Lists', item: `${SITE_URL}/lists/` },
      { name: "Colorado's Fifty Finest", item: `${SITE_URL}/lists/colorado-fifty-finest/` },
    ],
  },
  {
    label: 'lists/ultras-by-jut',
    file: path.join(DIST_DIR, 'lists', 'ultras-by-jut', 'index.html'),
    crumbs: [
      { name: 'Prominence Registry', item: `${SITE_URL}/` },
      { name: 'Lists', item: `${SITE_URL}/lists/` },
    ],
  },
];

for (const page of extraBreadcrumbPages) {
  if (!fs.existsSync(page.file)) {
    errors.push(`[${page.label}] missing built page`);
    continue;
  }
  const html = fs.readFileSync(page.file, 'utf8');
  const breadcrumb = findByType(parseJsonLdBlocks(html), 'BreadcrumbList');
  const crumbs = Array.isArray(breadcrumb?.itemListElement) ? (breadcrumb.itemListElement as JsonObject[]) : [];
  if (!breadcrumb) {
    errors.push(`[${page.label}] BreadcrumbList JSON-LD is missing`);
    continue;
  }
  page.crumbs.forEach((expected, index) => {
    const crumb = crumbs[index];
    if (!crumb || crumb.position !== index + 1 || crumb.name !== expected.name || crumb.item !== expected.item) {
      errors.push(`[${page.label}] BreadcrumbList item ${index + 1} must be ${expected.name} <${expected.item}>`);
    }
  });
}

if (errors.length > 0) {
  console.error('\n❌ Structured data validation failed:\n');
  for (const error of errors) {
    console.error(`  ${error}`);
  }
  process.exit(1);
}

const publishedCount = peaksData.filter((peak) => peak.published === true).length;
const unpublishedCount = peaksData.length - publishedCount;

console.log(
  `✅ Structured data valid — ${publishedCount} published peaks with JSON-LD, ${unpublishedCount} unpublished peaks without peak JSON-LD (${SITE_URL})`,
);
