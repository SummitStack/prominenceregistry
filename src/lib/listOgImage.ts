import peaksData from '../data/peaks';
import { DEFAULT_OG_IMAGE } from './constants';
import { getPeakHeroImageUrl } from './schema-generator';

/**
 * Share image for a list page: the hero photo of the highest-ranked peak in
 * the list that has a published guide page with a photo. Falls back to the
 * site default so every list page has an og:image.
 */
export function getListOgImage(slugs: Array<string | null | undefined>): string {
  const bySlug = new Map(peaksData.map((peak) => [peak.slug, peak]));
  for (const slug of slugs) {
    if (!slug) continue;
    const peak = bySlug.get(slug);
    if (!peak || peak.published !== true) continue;
    const image = getPeakHeroImageUrl(peak);
    if (image) return image;
  }
  return DEFAULT_OG_IMAGE;
}
