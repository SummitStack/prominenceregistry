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

// Final titles and descriptions: Chris's own wording (Dec 19), with three
// fixes he approved (Charleston South Loop only, Kings within the 155 cap,
// Mitchell "drive up in season"). Pinos is winter-led; titles avoid "height".
export const SEO_EXPERIMENT_PAGES: Readonly<Record<string, SeoExperimentEntry>> = {
  'mount-pinos': {
    title: "Mount Pinos, California: Hiking, Snow & Trailhead Guide",
    description:
      "Explore Mount Pinos for hiking, snowshoeing and winter snow play. Summit trails, road access, tire chain requirements and parking passes.",
    heroAlt:
      'Rounded summit of Mount Pinos above a meadow of yellow wildflowers, with scattered pines under a clear sky',
  },
  'mount-mitchell': {
    title: "Mount Mitchell, NC: Hiking Trails & Summit Guide",
    description:
      "Explore Mount Mitchell, the highest peak east of the Mississippi. Hike the 11.2-mile summit trail or drive up in season. Trails, access and weather.",
    heroAlt:
      'View from the top of Mount Mitchell over the summit parking area and spruce-fir forest, with fog over the surrounding ridges',
  },
  'kings-peak': {
    title: "Kings Peak, Utah: Hiking & Backpacking Guide",
    description:
      "Climb Utah's highest peak via Henry's Fork: 24–30 miles round trip over 3–4 days. Camping near Dollar Lake, route details and the Class 2 summit ridge.",
    heroAlt:
      "A hiker on talus above Henry's Fork Basin on the Kings Peak route, with lakes and meadows in the valley below",
  },
  'mount-whitney': {
    title: "Mount Whitney Hiking Guide: Permits, Day Hikes & Camping",
    description:
      "Hike Mount Whitney's 22-mile round-trip trail with 6,100 ft of gain. Plan your day hike or backpacking trip, permit lottery, Trail Camp and Outpost Camp.",
    heroAlt:
      'A hiker crossing a snow slope high on the Mount Whitney route, below jagged granite ridges and a partly frozen lake',
  },
  'charleston-peak': {
    title: "Charleston Peak, Nevada: Hiking Routes & Summit Guide",
    description:
      "Hike southern Nevada's highest mountain near Las Vegas. South Loop Trail, 16–17 miles round trip, elevation gain and trailhead access.",
    heroAlt:
      'Gray cliffs and the summit ridge of Charleston Peak seen from the north, with a pine branch in the foreground',
  },
};

export function getSeoExperimentEntry(slug: string): SeoExperimentEntry | undefined {
  return Object.prototype.hasOwnProperty.call(SEO_EXPERIMENT_PAGES, slug)
    ? SEO_EXPERIMENT_PAGES[slug]
    : undefined;
}
