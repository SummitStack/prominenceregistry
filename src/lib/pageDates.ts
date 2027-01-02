import pageDates from '../data/pageDates.json';
import publishDates from '../data/peaks/publishDates.json';

/**
 * When a page's content last changed. One source for the sitemap lastmod and
 * the peak Article dateModified, so the two always agree.
 *
 * A peak's date is the newest of:
 * - verification.lastChecked (facts re-checked),
 * - its go-live day (src/data/peaks/publishDates.json),
 * - the last main commit that changed its data (src/data/pageDates.json,
 *   built from git history by scripts/updatePageDates.mjs).
 */

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

type DatedEntry = { modified: string | null; hash: string };
type PageDatesFile = {
  peaks: Record<string, DatedEntry>;
  pages: Record<string, DatedEntry>;
};

const dates = pageDates as unknown as PageDatesFile;
const publishDateBySlug = publishDates as Record<string, string>;

function newest(values: Array<string | null | undefined>): string | null {
  const valid = values.filter((value): value is string => typeof value === 'string' && ISO_DATE.test(value));
  return valid.length > 0 ? valid.sort()[valid.length - 1] : null;
}

type DatedPeak = { slug: string; verification?: { lastChecked?: string | null } | null };

export function getPeakPublishDate(slug: string): string | null {
  const published = publishDateBySlug[slug];
  return typeof published === 'string' && ISO_DATE.test(published) ? published : null;
}

export function getPeakLastModified(peak: DatedPeak): string | null {
  return newest([
    peak.verification?.lastChecked,
    getPeakPublishDate(peak.slug),
    dates.peaks[peak.slug]?.modified,
  ]);
}

export function getStaticPageLastModified(key: 'glossary' | 'methodology' | 'about'): string | null {
  return newest([dates.pages[key]?.modified]);
}
