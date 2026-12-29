/**
 * Colorado's Fifty Finest: the 50 Colorado summits with the greatest
 * topographic prominence.
 *
 * Order, membership, elevation and prominence follow the Lists of John
 * "CO Top 100 Prominence List" (listsofjohn.com, read Dec 27, 2026). Every
 * figure on that list is a LiDAR value. The same 50 summits make up
 * Wikipedia's "List of the most prominent summits of Colorado", whose older
 * map-based figures put a few neighbors in a different order. Ranges follow
 * Wikipedia's list and each peak's Wikipedia article.
 *
 * `registrySlug` links a row to a registry peak record; the row is only
 * linked on the list page when that record is published. A linked row shows
 * the registry record's own elevation and prominence, so the list and the
 * peak page never disagree.
 */

export type ColoradoFiftyFinestPeak = {
  rank: number;
  name: string;
  range: string;
  elevation: number;
  prominence: number;
  registrySlug?: string;
  note?: string;
};

export const COLORADO_FIFTY_FINEST_SLUG = 'colorado-fifty-finest';
export const COLORADO_FIFTY_FINEST_TITLE = "Colorado's Fifty Finest";
/** Full page title. Leads with the list name, then the search phrase. */
export const COLORADO_FIFTY_FINEST_META_TITLE = "Colorado's Fifty Finest: The 50 Most Prominent Peaks";
/** ISO date the list's own figures were last cross-checked. Feeds the sitemap lastmod. */
export const COLORADO_FIFTY_FINEST_DATA_CHECKED = '2026-12-27';
export const COLORADO_FIFTY_FINEST_DESCRIPTION =
  'The 50 most prominent peaks in Colorado, ranked by prominence from Mount Elbert, Pikes Peak and Blanca Peak down to Castle Peak, with LiDAR figures.';

export const coloradoFiftyFinest: ColoradoFiftyFinestPeak[] = [
  { rank: 1, name: 'Mount Elbert', range: 'Sawatch Range', elevation: 14439, prominence: 9093, registrySlug: 'mount-elbert' },
  { rank: 2, name: 'Pikes Peak', range: 'Front Range', elevation: 14109, prominence: 5527, registrySlug: 'pikes-peak' },
  { rank: 3, name: 'Blanca Peak', range: 'Sangre de Cristo Range', elevation: 14350, prominence: 5335, registrySlug: 'blanca-peak' },
  { rank: 4, name: 'Culebra Peak', range: 'Culebra Range', elevation: 14053, prominence: 4803, registrySlug: 'culebra-peak' },
  { rank: 5, name: 'Crestone Peak', range: 'Sangre de Cristo Range', elevation: 14299, prominence: 4584, registrySlug: 'crestone-peak' },
  { rank: 6, name: 'Uncompahgre Peak', range: 'San Juan Mountains', elevation: 14318, prominence: 4249, registrySlug: 'uncompahgre-peak' },
  { rank: 7, name: 'Flat Top Mountain', range: 'Flat Tops', elevation: 12359, prominence: 4063, registrySlug: 'flat-top-mountain-colorado' },
  { rank: 8, name: 'Mount Wilson', range: 'San Miguel Mountains', elevation: 14256, prominence: 4021, registrySlug: 'mount-wilson-colorado' },
  { rank: 9, name: 'Ute Peak', range: 'Ute Mountain', elevation: 9980, prominence: 4018, registrySlug: 'ute-peak' },
  { rank: 10, name: 'Mount Lincoln', range: 'Mosquito Range', elevation: 14293, prominence: 3860 },
  { rank: 11, name: 'Greenhorn Mountain', range: 'Wet Mountains', elevation: 12353, prominence: 3774 },
  { rank: 12, name: 'West Spanish Peak', range: 'Spanish Peaks', elevation: 13584, prominence: 3637 },
  { rank: 13, name: 'Mount Gunnison', range: 'West Elk Mountains', elevation: 12726, prominence: 3544 },
  { rank: 14, name: 'Mount Zirkel', range: 'Park Range', elevation: 12187, prominence: 3479 },
  { rank: 15, name: 'San Luis Peak', range: 'La Garita Mountains', elevation: 14023, prominence: 3112 },
  { rank: 16, name: 'North Mamm Peak', range: 'Grand Mesa', elevation: 11130, prominence: 3101 },
  { rank: 17, name: 'West Elk Peak', range: 'West Elk Mountains', elevation: 13040, prominence: 3094 },
  { rank: 18, name: 'Huntsman Ridge', range: 'Elk Mountains', elevation: 11853, prominence: 3068 },
  {
    rank: 19,
    name: 'Castle Peak (Eagle County)',
    range: 'Sawatch Range',
    elevation: 11319,
    prominence: 3031,
    note: 'Not the Elk Mountains fourteener of the same name, which is No. 50. This Castle Peak stands about 10 miles north of the town of Eagle.',
  },
  { rank: 20, name: 'Mount Sneffels', range: 'Sneffels Range', elevation: 14155, prominence: 3030 },
  { rank: 21, name: 'Mount Powell', range: 'Gore Range', elevation: 13556, prominence: 2956 },
  { rank: 22, name: 'Longs Peak', range: 'Front Range', elevation: 14259, prominence: 2947, registrySlug: 'longs-peak' },
  { rank: 23, name: 'Hesperus Mountain', range: 'La Plata Mountains', elevation: 13238, prominence: 2844 },
  { rank: 24, name: 'Diamond Peak', range: 'Green River Basin', elevation: 9666, prominence: 2839 },
  { rank: 25, name: 'Treasure Mountain', range: 'Elk Mountains', elevation: 13535, prominence: 2818 },
  { rank: 26, name: 'Grays Peak', range: 'Front Range', elevation: 14275, prominence: 2782 },
  { rank: 27, name: 'Clark Peak', range: 'Medicine Bow Mountains', elevation: 12955, prominence: 2775 },
  {
    rank: 28,
    name: 'Mount Blue Sky',
    range: 'Front Range',
    elevation: 14268,
    prominence: 2751,
    note: 'Named Mount Evans until 2023, when the U.S. Board on Geographic Names approved the change.',
  },
  { rank: 29, name: 'Marcellina Mountain', range: 'West Elk Mountains', elevation: 11363, prominence: 2744 },
  { rank: 30, name: 'Summit Peak', range: 'San Juan Mountains', elevation: 13304, prominence: 2737 },
  { rank: 31, name: 'Piñon Mesa High Point', range: 'Uncompahgre Plateau', elevation: 9693, prominence: 2683 },
  { rank: 32, name: 'Mount Richthofen', range: 'Never Summer Mountains', elevation: 12944, prominence: 2671 },
  { rank: 33, name: 'Parkview Mountain', range: 'Rabbit Ears Range', elevation: 12303, prominence: 2667 },
  { rank: 34, name: 'Mount Ouray', range: 'Sawatch Range', elevation: 13979, prominence: 2639 },
  { rank: 35, name: 'Crested Butte', range: 'Elk Mountains', elevation: 12166, prominence: 2580 },
  { rank: 36, name: 'Graham Peak', range: 'San Juan Mountains', elevation: 12533, prominence: 2562 },
  { rank: 37, name: 'East Beckwith Mountain', range: 'West Elk Mountains', elevation: 12439, prominence: 2499 },
  { rank: 38, name: 'Mount Antero', range: 'Sawatch Range', elevation: 14271, prominence: 2497 },
  { rank: 39, name: 'Chair Mountain', range: 'Elk Mountains', elevation: 12723, prominence: 2474 },
  { rank: 40, name: 'South River Peak', range: 'San Juan Mountains', elevation: 13156, prominence: 2459 },
  { rank: 41, name: 'Whetstone Mountain', range: 'West Elk Mountains', elevation: 12531, prominence: 2458 },
  { rank: 42, name: 'Hagues Peak', range: 'Mummy Range', elevation: 13565, prominence: 2446 },
  { rank: 43, name: 'Bison Peak', range: 'Tarryall Mountains', elevation: 12435, prominence: 2441 },
  { rank: 44, name: 'Bushnell Peak', range: 'Sangre de Cristo Range', elevation: 13112, prominence: 2431 },
  { rank: 45, name: 'Black Mountain', range: 'Elkhead Mountains', elevation: 10846, prominence: 2428 },
  { rank: 46, name: 'Mount Guero', range: 'West Elk Mountains', elevation: 12057, prominence: 2425 },
  { rank: 47, name: 'East Spanish Peak', range: 'Spanish Peaks', elevation: 12680, prominence: 2397 },
  { rank: 48, name: 'Zenobia Peak', range: 'Uinta Mountains', elevation: 9010, prominence: 2391 },
  { rank: 49, name: 'Antora Peak', range: 'Sawatch Range', elevation: 13269, prominence: 2387 },
  {
    rank: 50,
    name: 'Castle Peak (Elk Mountains)',
    range: 'Elk Mountains',
    elevation: 14274,
    prominence: 2358,
    note: 'The highest summit of the Elk Mountains. It holds the last place on the list by 4 feet over Sleepy Cat Peak (2,354 ft).',
  },
];
