import peaks, { type Peak } from './peaks';
import {
  NEW_ENGLAND_FIFTY_FINEST_DATA_CHECKED,
  NEW_ENGLAND_FIFTY_FINEST_DESCRIPTION,
  NEW_ENGLAND_FIFTY_FINEST_SLUG,
  NEW_ENGLAND_FIFTY_FINEST_TITLE,
  newEnglandFiftyFinest,
} from './lists/newEnglandFiftyFinest';
import {
  COLORADO_FIFTY_FINEST_DATA_CHECKED,
  COLORADO_FIFTY_FINEST_DESCRIPTION,
  COLORADO_FIFTY_FINEST_SLUG,
  COLORADO_FIFTY_FINEST_TITLE,
  coloradoFiftyFinest,
} from './lists/coloradoFiftyFinest';
import { buildTop100Copy, getListLastChecked, type ListCopy } from './lists/top100Method';
import {
  ULTRAS_BY_JUT_DATA_CHECKED,
  ULTRAS_BY_JUT_DESCRIPTION,
  ULTRAS_BY_JUT_SLUG,
  ULTRAS_BY_JUT_TITLE,
  ultrasByJut,
} from './lists/ultrasByJut';

export type PeakListDefinition = {
  slug: string;
  title: string;
  description: string;
  getPeaks: () => Peak[];
  /** Optional intro and method copy shown on the list page. */
  buildCopy?: (peaks: Peak[]) => ListCopy;
  /** Show the By State and 14,000-Footers summary cards (multi-state lists). */
  showStateSummary?: boolean;
};

export function getPublishedPeaks(): Peak[] {
  return peaks.filter((peak) => peak.published === true);
}

/**
 * Registry order: every peak in peaks.json sorted by clean prominence, highest
 * first. Ties break on higher elevation, then name, so the order never depends
 * on where a record sits in peaks.json.
 */
export function compareByProminence(a: Peak, b: Peak): number {
  return (
    b.prominence - a.prominence ||
    b.elevation - a.elevation ||
    a.name.localeCompare(b.name)
  );
}

export function getAllPeaksByProminence(): Peak[] {
  return [...peaks].sort(compareByProminence);
}

let registryRankCache: Map<string, number> | null = null;

/**
 * The one registry rank per peak. Every page that shows a peak's rank (peak
 * page badge, home table, list pages, ItemList positions) reads it from here.
 */
export function getProminenceRankBySlug(): Map<string, number> {
  if (!registryRankCache) {
    registryRankCache = new Map(
      getAllPeaksByProminence().map((peak, index) => [peak.slug, index + 1])
    );
  }
  return registryRankCache;
}

export function getRegistryRank(slug: string): number | undefined {
  return getProminenceRankBySlug().get(slug);
}

export function getLower48Ultras(): Peak[] {
  return getAllPeaksByProminence().filter((peak) => peak.prominence >= 5000);
}

export function getLower48Top100Prominence(): Peak[] {
  return getAllPeaksByProminence().slice(0, 100);
}

export function getCaliforniaPeaksByProminence(): Peak[] {
  return getAllPeaksByProminence().filter((peak) => peak.state === 'CA');
}

export function getCaliforniaTop25Prominence(): Peak[] {
  return getCaliforniaPeaksByProminence().slice(0, 25);
}

export function getCalifornia3000Prominence(): Peak[] {
  return getCaliforniaPeaksByProminence().filter((peak) => peak.prominence >= 3000);
}

export const peakListDefinitions: PeakListDefinition[] = [
  {
    slug: 'lower-48-ultras',
    title: 'Lower 48 Ultra-Prominent Peaks',
    description:
      'All 57 ultra-prominent peaks in the Lower 48, ranked by prominence from Mount Rainier, Mount Whitney and Mount Shasta, with elevation and YDS class.',
    getPeaks: getLower48Ultras,
    showStateSummary: true,
  },
  {
    slug: 'lower-48-top-100-prominence',
    title: 'Lower 48 Top 100 Prominence Peaks',
    description:
      'The 100 most prominent peaks in the Lower 48, ranked by clean prominence: Mount Rainier, Mount Whitney, Mount Shasta, Mount Elbert and 96 more.',
    getPeaks: getLower48Top100Prominence,
    showStateSummary: true,
    buildCopy: buildTop100Copy,
  },
  {
    slug: 'california-top-25-prominence-peaks',
    title: "California's 25 Most Prominent Peaks",
    description:
      "California's 25 most prominent peaks, ranked by prominence rather than elevation: Mount Whitney, Mount Shasta, San Jacinto Peak and 22 more.",
    getPeaks: getCaliforniaTop25Prominence,
  },
  {
    slug: 'california-3000-foot-prominence-peaks',
    title: 'California 3,000-Foot Prominence Peaks',
    description:
      'Every California peak with at least 3,000 feet of prominence, ranked by clean prominence and led by Mount Whitney, Mount Shasta and San Jacinto Peak.',
    getPeaks: getCalifornia3000Prominence,
  },
];

/**
 * Curated regional lists. These have their own page and data file because
 * most of their peaks sit below the registry's 5,000 ft floor.
 */
export type CuratedPeakList = {
  slug: string;
  title: string;
  description: string;
  peakCount: number;
};

export const curatedPeakLists: CuratedPeakList[] = [
  {
    slug: NEW_ENGLAND_FIFTY_FINEST_SLUG,
    title: NEW_ENGLAND_FIFTY_FINEST_TITLE,
    description: NEW_ENGLAND_FIFTY_FINEST_DESCRIPTION,
    peakCount: newEnglandFiftyFinest.length,
  },
  {
    slug: COLORADO_FIFTY_FINEST_SLUG,
    title: COLORADO_FIFTY_FINEST_TITLE,
    description: COLORADO_FIFTY_FINEST_DESCRIPTION,
    peakCount: coloradoFiftyFinest.length,
  },
  {
    slug: ULTRAS_BY_JUT_SLUG,
    title: ULTRAS_BY_JUT_TITLE,
    description: ULTRAS_BY_JUT_DESCRIPTION,
    peakCount: ultrasByJut.length,
  },
];

export type PeakListCard = CuratedPeakList;

export function getAllPeakListCards(): PeakListCard[] {
  return [
    ...peakListDefinitions.map((definition) => ({
      slug: definition.slug,
      title: definition.title,
      description: definition.description,
      peakCount: definition.getPeaks().length,
    })),
    ...curatedPeakLists,
  ];
}

export function getPeakListDefinition(slug: string): PeakListDefinition | undefined {
  return peakListDefinitions.find((definition) => definition.slug === slug);
}

function newestDate(dates: Array<string | null | undefined>): string | null {
  const valid = dates
    .filter((date): date is string => typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date))
    .sort();
  return valid.length > 0 ? valid[valid.length - 1] : null;
}

function getPublishedPeaksBySlugs(slugs: Array<string | undefined>): Peak[] {
  const wanted = new Set(slugs.filter((slug): slug is string => Boolean(slug)));
  return getPublishedPeaks().filter((peak) => wanted.has(peak.slug));
}

/**
 * Last-modified date for a list page, used as the sitemap lastmod.
 * Ranked lists use the newest verification date among their peaks.
 * Curated lists use the newer of their own data check date and the newest
 * verification date among the published peaks they link to, so linking a
 * new peak page moves the date forward on its own.
 */
export function getPeakListLastModified(slug: string): string | null {
  const definition = getPeakListDefinition(slug);
  if (definition) {
    return getListLastChecked(definition.getPeaks());
  }
  if (slug === NEW_ENGLAND_FIFTY_FINEST_SLUG) {
    const linked = getPublishedPeaksBySlugs(newEnglandFiftyFinest.map((row) => row.registrySlug));
    return newestDate([NEW_ENGLAND_FIFTY_FINEST_DATA_CHECKED, getListLastChecked(linked)]);
  }
  if (slug === COLORADO_FIFTY_FINEST_SLUG) {
    const linked = getPublishedPeaksBySlugs(coloradoFiftyFinest.map((row) => row.registrySlug));
    return newestDate([COLORADO_FIFTY_FINEST_DATA_CHECKED, getListLastChecked(linked)]);
  }
  if (slug === ULTRAS_BY_JUT_SLUG) {
    const linked = getPublishedPeaksBySlugs(ultrasByJut.map((row) => row.slug));
    return newestDate([ULTRAS_BY_JUT_DATA_CHECKED, getListLastChecked(linked)]);
  }
  return null;
}

/** Newest verification date across every published peak. */
export function getRegistryLastModified(): string | null {
  return getListLastChecked(getPublishedPeaks());
}
