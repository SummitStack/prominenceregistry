/**
 * The registry's 57 Lower 48 ultras (prominence of 5,000 ft or more)
 * ranked by jut.
 *
 * Jut is defined in Kai Xu, "Beyond Elevation: New Metrics to Quantify the
 * Relief of Mountains and Surfaces of Any Terrestrial Body" (arXiv
 * 2208.01600, 2022): the maximum, over all surface points, of the summit's
 * height above that point times the sine of the sight-line angle. The point
 * that gives the maximum is the peak's base.
 *
 * Values were read from PeakJut (peakjut.com) search results on Dec 18,
 * 2026. PeakJut computes them on the MERIT digital elevation model, so they
 * are DEM-based. Feet are PeakJut's own conversions. Jut in feet for Grand
 * Teton, Mount Cleveland and McDonald Peak matches figures printed by
 * National Geographic (2025) and the Flathead Beacon (2025); National
 * Geographic gives 1,412 ft for Mount Elbert against PeakJut's 1,411.
 *
 * riseM is the summit's height above the base, baseDistanceM the horizontal
 * distance to it, baseAngle the sight-line angle in degrees, and
 * baseDirection the side of the peak the base lies on.
 */

export type UltraJutEntry = {
  slug: string;
  jutM: number;
  jutFt: number;
  riseM: number;
  baseDistanceM: number | null;
  baseAngle: number;
  baseDirection: string;
  note: string;
};

export const ULTRAS_BY_JUT_SLUG = 'ultras-by-jut';
export const ULTRAS_BY_JUT_TITLE = 'Lower 48 Ultras Ranked by Jut';
/** ISO date the jut figures were read from PeakJut. Feeds the sitemap lastmod. */
export const ULTRAS_BY_JUT_DATA_CHECKED = '2026-12-18';
export const ULTRAS_BY_JUT_DESCRIPTION =
  'The 57 Lower 48 ultra-prominent peaks ranked by jut, a measure of how steeply a summit rises above its surroundings, from Mount Rainier to Hayford Peak.';

/** Ordered by jut, highest first. Ties in meters are broken by feet. */
export const ultrasByJut: UltraJutEntry[] = [
  { slug: 'mount-rainier', jutM: 1249, jutFt: 4098, riseM: 2881, baseDistanceM: 5988, baseAngle: 25.7, baseDirection: 'southwest',
    note: "The most heavily glaciated peak in the contiguous United States and the highest summit in the Cascade Range." },
  { slug: 'mount-baker', jutM: 1063, jutFt: 3488, riseM: 2183, baseDistanceM: 3915, baseAngle: 29.1, baseDirection: 'east',
    note: "An ice-covered stratovolcano in the North Cascades, carrying more glacier ice than any Cascade volcano except Rainier." },
  { slug: 'mount-cleveland', jutM: 1056, jutFt: 3465, riseM: 1332, baseDistanceM: 1024, baseAngle: 52.4, baseDirection: 'northwest',
    note: "The highest peak in Glacier National Park, with the steepest base angle of any peak on this list." },
  { slug: 'grand-teton', jutM: 1055, jutFt: 3462, riseM: 1825, baseDistanceM: 2577, baseAngle: 35.3, baseDirection: 'north',
    note: "The highest summit of the Teton Range, a fault-block range with no foothills on its eastern front." },
  { slug: 'san-jacinto-peak', jutM: 1054, jutFt: 3457, riseM: 2549, baseDistanceM: 5613, baseAngle: 24.4, baseDirection: 'north',
    note: "The high point of the San Jacinto Mountains, whose north escarpment drops steeply toward San Gorgonio Pass." },
  { slug: 'mount-hood', jutM: 925, jutFt: 3034, riseM: 2090, baseDistanceM: 4235, baseAngle: 26.3, baseDirection: 'west',
    note: "The highest point in Oregon, a glaciated stratovolcano east of Portland." },
  { slug: 'mount-shasta', jutM: 872, jutFt: 2861, riseM: 2238, baseDistanceM: 5289, baseAngle: 22.9, baseDirection: 'southeast',
    note: "A stratovolcano in the southern Cascade Range and the second highest of the Cascade volcanoes." },
  { slug: 'mcdonald-peak', jutM: 862, jutFt: 2830, riseM: 1792, baseDistanceM: 3262, baseAngle: 28.8, baseDirection: 'northwest',
    note: "The highest summit of the Mission Mountains in western Montana." },
  { slug: 'glacier-peak', jutM: 855, jutFt: 2804, riseM: 2050, baseDistanceM: 4468, baseAngle: 24.6, baseDirection: 'west',
    note: "The most remote of Washington’s five major volcanoes, set deep in the Glacier Peak Wilderness." },
  { slug: 'mount-jefferson-or', jutM: 808, jutFt: 2650, riseM: 1950, baseDistanceM: 4283, baseAngle: 24.5, baseDirection: 'southwest',
    note: "The second highest peak in Oregon, a heavily eroded volcano with steep, glaciated flanks." },
  { slug: 'white-mountain-peak', jutM: 803, jutFt: 2633, riseM: 2766, baseDistanceM: 9126, baseAngle: 16.9, baseDirection: 'west',
    note: "The high point of the White Mountains, the third highest peak in California." },
  { slug: 'mount-stuart', jutM: 769, jutFt: 2522, riseM: 1225, baseDistanceM: 1521, baseAngle: 38.9, baseDirection: 'north',
    note: "The high point of the Stuart Range, a granitic massif in the central Washington Cascades." },
  { slug: 'telescope-peak', jutM: 767, jutFt: 2517, riseM: 2927, baseDistanceM: 10776, baseAngle: 15.2, baseDirection: 'west',
    note: "The highest point in Death Valley National Park and the Panamint Range." },
  { slug: 'mount-adams', jutM: 754, jutFt: 2475, riseM: 1952, baseDistanceM: 4658, baseAngle: 22.7, baseDirection: 'east',
    note: "The second highest peak in Washington, a broad stratovolcano east of the Cascade crest." },
  { slug: 'mount-whitney', jutM: 749, jutFt: 2456, riseM: 2510, baseDistanceM: 8034, baseAngle: 17.4, baseDirection: 'east',
    note: "The highest summit in the contiguous United States, on the eastern escarpment of the Sierra Nevada." },
  { slug: 'mount-nebo', jutM: 704, jutFt: 2311, riseM: 1884, baseDistanceM: 4672, baseAngle: 22, baseDirection: 'west',
    note: "The highest peak in the Wasatch Range, at the range’s southern end." },
  { slug: 'snowshoe-peak', jutM: 679, jutFt: 2228, riseM: 1017, baseDistanceM: 1134, baseAngle: 41.9, baseDirection: 'east',
    note: "The highest summit of the Cabinet Mountains in northwest Montana, with the second steepest base angle on this list." },
  { slug: 'mount-timpanogos', jutM: 646, jutFt: 2121, riseM: 2002, baseDistanceM: 5866, baseAngle: 18.8, baseDirection: 'west',
    note: "The second highest peak in the Wasatch Range, rising directly above Utah Valley." },
  { slug: 'pilot-peak', jutM: 635, jutFt: 2085, riseM: 1532, baseDistanceM: 3360, baseAngle: 24.5, baseDirection: 'southeast',
    note: "The high point of the Pilot Range in Nevada near the Utah border, a landmark for emigrant parties crossing the Great Salt Lake Desert." },
  { slug: 'wheeler-peak', jutM: 618, jutFt: 2026, riseM: 1725, baseDistanceM: 4500, baseAngle: 21, baseDirection: 'west',
    note: "The highest point in Great Basin National Park and the Snake Range." },
  { slug: 'mount-olympus', jutM: 608, jutFt: 1994, riseM: 1869, baseDistanceM: 5435, baseAngle: 19, baseDirection: 'southeast',
    note: "The highest summit of the Olympic Mountains, set in the glaciated interior of Olympic National Park." },
  { slug: 'borah-peak', jutM: 604, jutFt: 1981, riseM: 1477, baseDistanceM: 3296, baseAngle: 24.1, baseDirection: 'west',
    note: "The highest point in Idaho, on the crest of the Lost River Range." },
  { slug: 'she-devil', jutM: 604, jutFt: 1980, riseM: 2406, baseDistanceM: 9284, baseAngle: 14.5, baseDirection: 'west',
    note: "A summit of the Seven Devils Mountains, which rise on the Idaho side of Hells Canyon." },
  { slug: 'blanca-peak', jutM: 576, jutFt: 1891, riseM: 900, baseDistanceM: 1080, baseAngle: 39.8, baseDirection: 'northeast',
    note: "The fourth highest peak in Colorado and the high point of the Sierra Blanca massif." },
  { slug: 'charleston-peak', jutM: 571, jutFt: 1872, riseM: 1076, baseDistanceM: 1721, baseAngle: 32, baseDirection: 'east',
    note: "The highest summit of the Spring Mountains, west of Las Vegas." },
  { slug: 'diamond-peak', jutM: 568, jutFt: 1863, riseM: 1230, baseDistanceM: 2362, baseAngle: 27.5, baseDirection: 'northeast',
    note: "The highest summit of the Lemhi Range in east-central Idaho." },
  { slug: 'mount-san-antonio', jutM: 546, jutFt: 1792, riseM: 1418, baseDistanceM: 3396, baseAngle: 22.7, baseDirection: 'south',
    note: "The highest summit of the San Gabriel Mountains and of Los Angeles County." },
  { slug: 'crazy-peak', jutM: 531, jutFt: 1741, riseM: 1407, baseDistanceM: 3453, baseAngle: 22.2, baseDirection: 'northeast',
    note: "The highest summit of the Crazy Mountains, an isolated range in south-central Montana." },
  { slug: 'ibapah-peak', jutM: 525, jutFt: 1722, riseM: 1408, baseDistanceM: 3508, baseAngle: 21.9, baseDirection: 'northwest',
    note: "The highest summit of the Deep Creek Range in western Utah." },
  { slug: 'sacajawea-peak', jutM: 524, jutFt: 1719, riseM: 1079, baseDistanceM: 1941, baseAngle: 29.1, baseDirection: 'west',
    note: "The highest summit of the Wallowa Mountains in northeast Oregon." },
  { slug: 'san-gorgonio-mountain', jutM: 520, jutFt: 1707, riseM: 2086, baseDistanceM: 8097, baseAngle: 14.4, baseDirection: 'southeast',
    note: "The highest point in Southern California, in the San Bernardino Mountains." },
  { slug: 'pikes-peak', jutM: 513, jutFt: 1682, riseM: 2262, baseDistanceM: 9722, baseAngle: 13.1, baseDirection: 'east',
    note: "The easternmost fourteener in Colorado, rising at the edge of the Great Plains." },
  { slug: 'mount-graham', jutM: 495, jutFt: 1623, riseM: 1934, baseDistanceM: 7310, baseAngle: 14.8, baseDirection: 'northeast',
    note: "The highest summit of the Pinaleño Mountains, a sky island in southeast Arizona." },
  { slug: 'north-schell-peak', jutM: 471, jutFt: 1545, riseM: 1755, baseDistanceM: 6301, baseAngle: 15.6, baseDirection: 'east',
    note: "The highest summit of the Schell Creek Range in eastern Nevada." },
  { slug: 'deseret-peak', jutM: 463, jutFt: 1518, riseM: 1678, baseDistanceM: 5848, baseAngle: 16, baseDirection: 'west',
    note: "The highest summit of the Stansbury Mountains, west of the Tooele Valley." },
  { slug: 'star-peak', jutM: 460, jutFt: 1510, riseM: 979, baseDistanceM: 1837, baseAngle: 28, baseDirection: 'southeast',
    note: "The highest summit of the Humboldt Range in northwest Nevada." },
  { slug: 'south-sister', jutM: 439, jutFt: 1439, riseM: 1128, baseDistanceM: 2675, baseAngle: 22.9, baseDirection: 'east',
    note: "The highest of the Three Sisters volcanoes and the third highest peak in Oregon." },
  { slug: 'miller-peak', jutM: 431, jutFt: 1415, riseM: 950, baseDistanceM: 1865, baseAngle: 27, baseDirection: 'northeast',
    note: "The highest summit of the Huachuca Mountains, a few miles north of the Mexico border." },
  { slug: 'mount-elbert', jutM: 430, jutFt: 1411, riseM: 1284, baseDistanceM: null, baseAngle: 19.6, baseDirection: 'north',
    note: "The highest peak in Colorado and the Rocky Mountains, a broad summit on the Sawatch Range crest." },
  { slug: 'sierra-blanca-peak', jutM: 422, jutFt: 1386, riseM: 1420, baseDistanceM: 4555, baseAngle: 17.3, baseDirection: 'west',
    note: "The highest summit in southern New Mexico, on the Mescalero Apache Reservation." },
  { slug: 'gannett-peak', jutM: 418, jutFt: 1372, riseM: 787, baseDistanceM: 1256, baseAngle: 32.1, baseDirection: 'east',
    note: "The highest point in Wyoming, on the Continental Divide in the Wind River Range." },
  { slug: 'mount-peale', jutM: 414, jutFt: 1358, riseM: 847, baseDistanceM: 1514, baseAngle: 29.2, baseDirection: 'south',
    note: "The highest summit of the La Sal Mountains, southeast of Moab." },
  { slug: 'mount-lemmon', jutM: 403, jutFt: 1321, riseM: 1659, baseDistanceM: 6632, baseAngle: 14, baseDirection: 'west',
    note: "The highest summit of the Santa Catalina Mountains, northeast of Tucson." },
  { slug: 'mount-ellen', jutM: 400, jutFt: 1313, riseM: 1620, baseDistanceM: 6350, baseAngle: 14.3, baseDirection: 'northeast',
    note: "The highest summit of the Henry Mountains in southern Utah." },
  { slug: 'mount-washington', jutM: 383, jutFt: 1256, riseM: 1277, baseDistanceM: 4061, baseAngle: 17.5, baseDirection: 'east',
    note: "The highest peak in the northeastern United States, on the Presidential Range." },
  { slug: 'lassen-peak', jutM: 380, jutFt: 1247, riseM: 1181, baseDistanceM: 3472, baseAngle: 18.8, baseDirection: 'east',
    note: "A lava dome at the southern end of the Cascade Range that erupted from 1914 to 1917." },
  { slug: 'cloud-peak', jutM: 373, jutFt: 1225, riseM: 660, baseDistanceM: 961, baseAngle: 34.5, baseDirection: 'west',
    note: "The highest summit of the Bighorn Mountains, with a deep glacial cirque on its east side." },
  { slug: 'humphreys-peak', jutM: 356, jutFt: 1167, riseM: 1216, baseDistanceM: 3973, baseAngle: 17, baseDirection: 'northwest',
    note: "The highest point in Arizona, on the rim of the San Francisco Peaks volcano." },
  { slug: 'abercrombie-mountain', jutM: 346, jutFt: 1134, riseM: 1217, baseDistanceM: 4111, baseAngle: 16.5, baseDirection: 'southeast',
    note: "A rounded summit in the Selkirk Mountains of northeast Washington." },
  { slug: 'mount-jefferson-nv', jutM: 344, jutFt: 1128, riseM: 833, baseDistanceM: 1837, baseAngle: 24.4, baseDirection: 'west',
    note: "The high point of the Toquima Range in central Nevada, a broad summit plateau with three named tops." },
  { slug: 'flat-top-mountain', jutM: 336, jutFt: 1101, riseM: 1434, baseDistanceM: 5956, baseAngle: 13.5, baseDirection: 'east',
    note: "The highest summit of the Oquirrh Mountains, southwest of Salt Lake City." },
  { slug: 'mount-eddy', jutM: 333, jutFt: 1093, riseM: 1470, baseDistanceM: 6312, baseAngle: 13.1, baseDirection: 'northeast',
    note: "The highest summit of the Klamath Mountains, west of Mount Shasta." },
  { slug: 'arc-dome', jutM: 327, jutFt: 1072, riseM: 888, baseDistanceM: 2247, baseAngle: 21.6, baseDirection: 'west',
    note: "The highest summit of the Toiyabe Range in central Nevada." },
  { slug: 'mount-mitchell', jutM: 299, jutFt: 983, riseM: 847, baseDistanceM: 2240, baseAngle: 20.7, baseDirection: 'east',
    note: "The highest point in the United States east of the Mississippi River, in the Black Mountains." },
  { slug: 'kings-peak', jutM: 290, jutFt: 953, riseM: 526, baseDistanceM: 796, baseAngle: 33.5, baseDirection: 'west',
    note: "The highest point in Utah, on the crest of the Uinta Mountains." },
  { slug: 'chiricahua-peak', jutM: 272, jutFt: 892, riseM: 894, baseDistanceM: 2799, baseAngle: 17.7, baseDirection: 'northwest',
    note: "The highest summit of the Chiricahua Mountains in southeast Arizona." },
  { slug: 'hayford-peak', jutM: 271, jutFt: 889, riseM: 744, baseDistanceM: 1900, baseAngle: 21.4, baseDirection: 'northwest',
    note: "The highest summit of the Sheep Range, inside the Desert National Wildlife Refuge." },
];
