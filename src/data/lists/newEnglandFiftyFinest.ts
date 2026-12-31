/**
 * New England Fifty Finest (NEFF): the 50 New England summits with the
 * greatest topographic prominence.
 *
 * Order and membership follow Roy Schweiker and Andy Martin's
 * "New England Fifty Finest Peaks". Elevation and prominence figures use the
 * rounded published values (prominence rounded to the nearest 10 ft or 5 m,
 * between optimistic and clean prominence). Cross-checked Dec 2026 against
 * the Schweiker/Martin table, the Wikipedia list, CTMQ and Peakery.
 *
 * `registrySlug` links a row to a registry peak record; the row is only
 * linked on the list page when that record is published.
 */

export type NewEnglandState = 'ME' | 'NH' | 'VT' | 'MA';

export type FiftyFinestPeak = {
  rank: number;
  name: string;
  state: NewEnglandState;
  elevation: number;
  prominence: number;
  registrySlug?: string;
  note?: string;
};

export const NEW_ENGLAND_FIFTY_FINEST_SLUG = 'new-england-fifty-finest';
export const NEW_ENGLAND_FIFTY_FINEST_TITLE = 'New England Fifty Finest';
/** ISO date the list's own figures were last cross-checked. Feeds the sitemap lastmod. */
export const NEW_ENGLAND_FIFTY_FINEST_DATA_CHECKED = '2026-12-10';
export const NEW_ENGLAND_FIFTY_FINEST_DESCRIPTION =
  'The 50 New England summits with the greatest topographic prominence, ranked from Mount Washington, Katahdin and Mount Mansfield down to Moxie Mountain.';

export const newEnglandFiftyFinest: FiftyFinestPeak[] = [
  { rank: 1, name: 'Mount Washington', state: 'NH', elevation: 6288, prominence: 6150, registrySlug: 'mount-washington' },
  { rank: 2, name: 'Katahdin (Baxter Peak)', state: 'ME', elevation: 5268, prominence: 4290, registrySlug: 'katahdin' },
  { rank: 3, name: 'Mount Mansfield', state: 'VT', elevation: 4393, prominence: 3640, registrySlug: 'mount-mansfield' },
  { rank: 4, name: 'Mount Lafayette', state: 'NH', elevation: 5249, prominence: 3360, registrySlug: 'mount-lafayette' },
  { rank: 5, name: 'Killington Peak', state: 'VT', elevation: 4241, prominence: 3320, registrySlug: 'killington-peak' },
  { rank: 6, name: 'Sugarloaf Mountain', state: 'ME', elevation: 4250, prominence: 3180, registrySlug: 'sugarloaf-mountain-maine' },
  { rank: 7, name: 'Equinox Mountain', state: 'VT', elevation: 3850, prominence: 3060 },
  { rank: 8, name: 'Jay Peak', state: 'VT', elevation: 3858, prominence: 2975 },
  { rank: 9, name: 'Mount Moosilauke', state: 'NH', elevation: 4802, prominence: 2932 },
  { rank: 10, name: 'Bigelow Mountain (West Peak)', state: 'ME', elevation: 4145, prominence: 2855 },
  { rank: 11, name: 'Dorset Peak', state: 'VT', elevation: 3770, prominence: 2840 },
  { rank: 12, name: 'Carter Dome', state: 'NH', elevation: 4832, prominence: 2821 },
  { rank: 13, name: 'Old Speck Mountain', state: 'ME', elevation: 4170, prominence: 2720 },
  { rank: 14, name: 'Mount Cabot', state: 'NH', elevation: 4170, prominence: 2670 },
  { rank: 15, name: 'White Cap Mountain', state: 'ME', elevation: 3654, prominence: 2610 },
  { rank: 16, name: 'Coburn Mountain', state: 'ME', elevation: 3717, prominence: 2510 },
  { rank: 17, name: 'Mount Greylock', state: 'MA', elevation: 3487, prominence: 2470 },
  { rank: 18, name: 'Mount Putnam (Worcester Range)', state: 'VT', elevation: 3642, prominence: 2470 },
  { rank: 19, name: 'Saddleback Mountain (Rangeley)', state: 'ME', elevation: 4120, prominence: 2446 },
  { rank: 20, name: 'South Kinsman Mountain', state: 'NH', elevation: 4358, prominence: 2420 },
  { rank: 21, name: 'Stratton Mountain', state: 'VT', elevation: 3940, prominence: 2410 },
  { rank: 22, name: 'The Traveler', state: 'ME', elevation: 3541, prominence: 2340 },
  { rank: 23, name: 'Mount Shaw', state: 'NH', elevation: 2990, prominence: 2340 },
  { rank: 24, name: 'Snow Mountain (Chain of Ponds)', state: 'ME', elevation: 3960, prominence: 2330 },
  { rank: 25, name: 'Mount Ascutney', state: 'VT', elevation: 3140, prominence: 2290 },
  {
    rank: 26,
    name: 'Kibby Mountain',
    state: 'ME',
    elevation: 3654,
    prominence: 2260,
    note: 'Kibby and neighboring Caribou Mountain (3,650 ± 10 ft) share one entry. Whichever summit is higher carries about 2,260 ft of prominence; the other has about 1,220 ft. Most hiker lists, including Peakery, use Kibby.',
  },
  { rank: 27, name: 'Mount Carrigain', state: 'NH', elevation: 4700, prominence: 2240 },
  { rank: 28, name: 'Baldpate Mountain (East Peak)', state: 'ME', elevation: 3790, prominence: 2240 },
  { rank: 29, name: 'East Mountain', state: 'VT', elevation: 3439, prominence: 2230 },
  { rank: 30, name: 'Grass Mountain', state: 'VT', elevation: 3109, prominence: 2200 },
  { rank: 31, name: 'Baker Mountain', state: 'ME', elevation: 3520, prominence: 2190 },
  { rank: 32, name: 'Smarts Mountain', state: 'NH', elevation: 3238, prominence: 2190 },
  { rank: 33, name: 'Mount Monadnock', state: 'NH', elevation: 3165, prominence: 2160, registrySlug: 'mount-monadnock' },
  { rank: 34, name: 'Cold Hollow Mountains High Point', state: 'VT', elevation: 3330, prominence: 2160 },
  { rank: 35, name: 'Signal Mountain', state: 'VT', elevation: 3370, prominence: 2140 },
  { rank: 36, name: 'Mount Ellen', state: 'VT', elevation: 4083, prominence: 2132 },
  { rank: 37, name: 'Big Moose Mountain', state: 'ME', elevation: 3196, prominence: 2130 },
  { rank: 38, name: 'Mount Kearsarge', state: 'NH', elevation: 2937, prominence: 2100 },
  { rank: 39, name: 'Doubletop Mountain', state: 'ME', elevation: 3489, prominence: 2080 },
  { rank: 40, name: 'Elephant Mountain', state: 'ME', elevation: 3772, prominence: 2060 },
  { rank: 41, name: 'Mount Osceola', state: 'NH', elevation: 4340, prominence: 2040 },
  { rank: 42, name: 'Boundary Bald Mountain', state: 'ME', elevation: 3638, prominence: 2010 },
  { rank: 43, name: 'Gore Mountain', state: 'VT', elevation: 3332, prominence: 1982 },
  { rank: 44, name: 'Mount Cardigan', state: 'NH', elevation: 3155, prominence: 1922 },
  { rank: 45, name: 'Big Spencer Mountain', state: 'ME', elevation: 3206, prominence: 1920 },
  { rank: 46, name: "Camel's Hump", state: 'VT', elevation: 4083, prominence: 1880 },
  { rank: 47, name: 'Belknap Mountain', state: 'NH', elevation: 2382, prominence: 1850 },
  { rank: 48, name: 'Saddleback Mountain (Greenville)', state: 'ME', elevation: 2998, prominence: 1850 },
  { rank: 49, name: 'Mount Blue', state: 'ME', elevation: 3190, prominence: 1840 },
  { rank: 50, name: 'Moxie Mountain', state: 'ME', elevation: 2930, prominence: 1820 },
];
