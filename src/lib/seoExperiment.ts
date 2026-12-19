/**
 * SEO experiment, started December 19, 2026.
 *
 * Five peak pages get hand-written search metadata aimed at general hikers
 * (title, meta description, hero alt text and a large image preview
 * directive). Every other peak page is the control group and keeps the
 * generated metadata from seoMeta.ts, so nothing here may change them.
 *
 * Roll back a page by deleting its entry. Extend the experiment by adding one.
 * Rewritten intro paragraphs live in src/data/peaks/content.json.
 * Baseline and review history: Prominence Registry project files,
 * prominence/seo-experiment/.
 */

export const SEO_EXPERIMENT_START_DATE = '2026-12-19';

/** Lets Google show large image previews in results for experiment pages. */
export const SEO_EXPERIMENT_ROBOTS = 'max-image-preview:large';

export type SeoExperimentEntry = {
  /** Title tag, og:title and twitter:title. No site name appended. */
  title: string;
  /** Meta description, og:description and twitter:description. */
  description: string;
  /** Alt text for the hero photo, also used as og:image:alt. */
  heroAlt: string;
};

export const SEO_EXPERIMENT_PAGES: Readonly<Record<string, SeoExperimentEntry>> = {
  'mount-pinos': {
    title: 'Mount Pinos, California: Hiking & Trailhead Guide',
    // Chris asked (Dec 19) for a winter-led snippet and two winter paragraphs
    // on this page only, so Pinos tests winter intent, not just hiking.
    description:
      'Mount Pinos is a winter snowshoe, cross-country ski and snow play area in Ventura County, CA. Summit route, chain rules, parking passes and summer hiking.',
    heroAlt:
      'Rounded summit of Mount Pinos above a meadow of yellow wildflowers, with scattered pines under a clear sky',
  },
  'mount-mitchell': {
    title: 'Mount Mitchell, NC: Elevation, Hiking & Summit Guide',
    description:
      'Mount Mitchell, the highest peak east of the Mississippi at 6,684 ft: Mount Mitchell Trail mileage (11.2 to 12 mi), 3,600+ ft of gain, trailhead, weather.',
    heroAlt:
      'View from the top of Mount Mitchell over the summit parking area and spruce-fir forest, with fog over the surrounding ridges',
  },
  'kings-peak': {
    title: 'Kings Peak, Utah: Hiking Guide, Distance & Elevation',
    description:
      "Kings Peak is Utah's highest mountain at 13,528 ft. Henry's Fork Trail mileage (24 to 30 mi round trip), elevation gain, camps and summit difficulty.",
    heroAlt:
      "A hiker on talus above Henry's Fork Basin on the Kings Peak route, with lakes and meadows in the valley below",
  },
  'mount-whitney': {
    title: 'Mount Whitney: Height, Hiking Routes & Summit Guide',
    description:
      'Mount Whitney is 14,505 ft, the highest point in the Lower 48. Mount Whitney Trail mileage (22 mi round trip), 6,100 ft of gain, permit lottery and camps.',
    heroAlt:
      'A hiker crossing a snow slope high on the Mount Whitney route, below jagged granite ridges and a partly frozen lake',
  },
  'charleston-peak': {
    title: 'Charleston Peak, Nevada: Hiking Routes & Summit Guide',
    description:
      "Charleston Peak, southern Nevada's highest mountain at 11,916 ft: South Loop Trail, 16 to 17 mi round trip, 4,200+ ft of gain, trailhead and weather.",
    heroAlt:
      'Gray cliffs and the summit ridge of Charleston Peak seen from the north, with a pine branch in the foreground',
  },
};

export function getSeoExperimentEntry(slug: string): SeoExperimentEntry | undefined {
  return Object.prototype.hasOwnProperty.call(SEO_EXPERIMENT_PAGES, slug)
    ? SEO_EXPERIMENT_PAGES[slug]
    : undefined;
}
