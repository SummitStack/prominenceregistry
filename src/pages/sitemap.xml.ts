import peaksData from '../data/peaks';
import {
  getAllPeakListCards,
  getPeakListLastModified,
  getRegistryLastModified,
} from '../data/peakLists';
import { SITE_URL } from '../lib/constants';
import { getPeakLastModified, getStaticPageLastModified } from '../lib/pageDates';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function urlEntry({
  loc,
  lastmod,
  changefreq,
  priority,
}: {
  loc: string;
  lastmod?: string | null;
  changefreq: string;
  priority: string;
}) {
  return `  <url>
    <loc>${escapeXml(loc)}</loc>${lastmod ? `
    <lastmod>${escapeXml(lastmod)}</lastmod>` : ''}
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

/**
 * Every indexable page on the site. Peak and list pages come from the same
 * data the page routes use, so a newly published peak or list lands here on
 * the next build. scripts/validateSitemap.ts (postbuild) fails the build if a
 * built page without noindex is missing from this file, or if a URL here has
 * no built page. Pages marked noindex (unpublished
 * peaks) stay out on purpose. The image-review tool only exists under astro dev.
 */
export async function GET() {
  const publishedPeaks = peaksData.filter((peak) => peak.published === true);
  const listCards = getAllPeakListCards();
  const listLastModified = new Map(
    listCards.map((list) => [list.slug, getPeakListLastModified(list.slug)]),
  );
  const listDates = [...listLastModified.values()]
    .filter((date): date is string => Boolean(date))
    .sort();
  const newestListDate = listDates.length > 0 ? listDates[listDates.length - 1] : null;
  const registryLastModified = getRegistryLastModified();

  const urls = [
    urlEntry({
      loc: `${SITE_URL}/`,
      lastmod: registryLastModified,
      changefreq: 'weekly',
      priority: '1.0',
    }),
    urlEntry({
      loc: `${SITE_URL}/about/`,
      lastmod: getStaticPageLastModified('about'),
      changefreq: 'monthly',
      priority: '0.6',
    }),
    urlEntry({
      loc: `${SITE_URL}/map/`,
      lastmod: registryLastModified,
      changefreq: 'weekly',
      priority: '0.8',
    }),
    urlEntry({
      loc: `${SITE_URL}/glossary/`,
      lastmod: getStaticPageLastModified('glossary'),
      changefreq: 'monthly',
      priority: '0.6',
    }),
    urlEntry({
      loc: `${SITE_URL}/methodology/`,
      lastmod: getStaticPageLastModified('methodology'),
      changefreq: 'monthly',
      priority: '0.6',
    }),
    urlEntry({
      loc: `${SITE_URL}/privacy/`,
      changefreq: 'yearly',
      priority: '0.3',
    }),
    urlEntry({
      loc: `${SITE_URL}/terms/`,
      changefreq: 'yearly',
      priority: '0.3',
    }),
    urlEntry({
      loc: `${SITE_URL}/lists/`,
      lastmod: newestListDate,
      changefreq: 'weekly',
      priority: '0.8',
    }),
    ...listCards.map((list) =>
      urlEntry({
        loc: `${SITE_URL}/lists/${list.slug}/`,
        lastmod: listLastModified.get(list.slug) ?? null,
        changefreq: 'weekly',
        priority: '0.7',
      }),
    ),
    ...publishedPeaks.map((peak) =>
      urlEntry({
        loc: `${SITE_URL}/${peak.slug}/`,
        lastmod: getPeakLastModified(peak),
        changefreq: 'monthly',
        priority: '0.8',
      }),
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
