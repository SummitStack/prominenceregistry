import type { Peak } from '../peaks';
import { getStateName } from '../../utils/stateNames';
import { getPeakLastModified } from '../../lib/pageDates';

/**
 * Intro and method copy for the Lower 48 Top 100 Prominence list.
 * Numbers that can change (leader, cutoff, ultra count, state counts, the
 * "last checked" date) are computed from the list's own data at build time,
 * so the text never drifts from the table under it.
 */

export type ListCopySection = {
  heading: string;
  paragraphs: string[];
};

export type ListCopy = {
  intro: string[];
  sections: ListCopySection[];
  /** ISO date (YYYY-MM-DD): the newest content-change date among the list's peaks. */
  lastChecked: string | null;
};

const ULTRA_THRESHOLD_FT = 4921; // 1,500 m

function ft(value: number): string {
  return Math.round(value).toLocaleString('en-US');
}

function joinNames(names: string[]): string {
  if (names.length <= 1) return names.join('');
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

function stateSentence(peaks: Peak[]): string | null {
  const counts = new Map<string, number>();
  for (const peak of peaks) {
    counts.set(peak.state, (counts.get(peak.state) ?? 0) + 1);
  }
  const distinct = [...new Set(counts.values())].sort((a, b) => b - a);
  if (distinct.length === 0) return null;

  const statesWith = (count: number) =>
    [...counts.entries()]
      .filter(([, value]) => value === count)
      .map(([state]) => getStateName(state))
      .sort((a, b) => a.localeCompare(b));

  const leaders = statesWith(distinct[0]);
  const lead =
    leaders.length === 1
      ? `${leaders[0]} has the most peaks on the list, ${distinct[0]}`
      : `${joinNames(leaders)} have the most peaks on the list, ${distinct[0]} each`;

  if (distinct.length < 2 || leaders.length > 1) return `${lead}.`;

  const runnersUp = statesWith(distinct[1]);
  const each = runnersUp.length > 1 ? ' each' : '';
  return `${lead}, followed by ${joinNames(runnersUp)} with ${distinct[1]}${each}.`;
}

/** Newest content-change date among the list's peaks (see src/lib/pageDates.ts). */
export function getListLastChecked(peaks: Peak[]): string | null {
  const dates = peaks
    .map((peak) => getPeakLastModified(peak))
    .filter((date): date is string => typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date))
    .sort();
  return dates.length > 0 ? dates[dates.length - 1] : null;
}

export function formatListDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function buildTop100Copy(peaks: Peak[]): ListCopy {
  const first = peaks[0];
  const last = peaks[peaks.length - 1];
  const ultraCount = peaks.filter((peak) => peak.prominence >= ULTRA_THRESHOLD_FT).length;
  const states = stateSentence(peaks);

  const intro = [
    `This list ranks the ${peaks.length} peaks in the contiguous United States with the greatest topographic prominence. Prominence is the height a summit rises above its key col, the highest saddle on any path to higher ground. A summit on a long, high ridge can be tall and still have little prominence; a peak with large prominence stands apart from everything around it.`,
    [
      first && last
        ? `${first.name} leads the list with ${ft(first.prominence)} feet of prominence, and number ${peaks.length}, ${last.name}, has ${ft(last.prominence)} feet.`
        : null,
      ultraCount > 0
        ? `The first ${ultraCount} are ultras, peaks with at least 1,500 meters (4,921 feet) of prominence.`
        : null,
      states,
    ]
      .filter(Boolean)
      .join(' '),
  ];

  const sections: ListCopySection[] = [
    {
      heading: 'Clean prominence',
      paragraphs: [
        'Rankings use clean prominence. When a summit or key col height is known only from map contours, the true value lies somewhere inside a contour interval. Clean prominence takes the most conservative reading, the smallest prominence the contours allow; optimistic prominence takes the largest. Where LiDAR or a differential GPS survey has measured the summit and the col, prominence is simply the measured summit height minus the measured col height.',
      ],
    },
    {
      heading: 'Sources',
      paragraphs: [
        'Elevation and prominence figures come from ListsOfJohn and Peakbagger and are cross-checked against USGS data, with LiDAR and survey values preferred where they exist. Each peak is checked again when its guide page is written. Newer measurements replace older map values at that point, which can move a peak a few places up or down the list.',
      ],
    },
    {
      heading: 'Disputed summits and ties',
      paragraphs: [
        "Where two points compete for the summit, the list uses the point ListsOfJohn ranks as highest. Crestone Peak is the current example: differential GPS surveys in 2025 and 2026 found its east summit 0.3 to 0.4 feet higher than the traditional west summit, so its figures here are the east summit's, and its guide page gives both. Peaks with equal prominence are ordered by elevation, higher first.",
      ],
    },
    {
      heading: 'Rank numbers',
      paragraphs: [
        "The rank shown in the table is the same rank shown on each peak's guide page. Peaks without a guide page yet are listed as plain text and are linked as their pages are published.",
      ],
    },
  ];

  return { intro, sections, lastChecked: getListLastChecked(peaks) };
}
