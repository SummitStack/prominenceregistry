/**
 * Glossary entries for /glossary/. The page renders from this file and builds
 * its DefinedTermSet JSON-LD from it, so the visible text and the structured
 * data stay in step. Each term's id is its anchor (/glossary/#id): keep ids
 * stable once published, since other pages link to them.
 *
 * Paragraph strings may hold inline HTML (links); they render with set:html.
 */

export interface GlossaryTerm {
  id: string;
  name: string;
  paragraphs: string[];
  list?: string[];
}

export interface GlossarySection {
  id: string;
  title: string;
  terms: GlossaryTerm[];
}

export const glossarySections: GlossarySection[] = [
  {
    id: "topographic-concepts",
    title: "Topographic Concepts",
    terms: [
      {
        id: "prominence",
        name: "Prominence",
        paragraphs: [
          "The vertical distance between a peak's true summit and the highest col (saddle) that must be crossed to reach any higher peak. Prominence measures a peak's independent vertical rise from its surroundings and is independent of elevation. A peak with high prominence rises dramatically above adjacent terrain; a peak with low prominence sits near the height of neighboring ridges, even if its elevation is high. The standard threshold for ultra-prominent peaks is 1,500 meters (4,921 feet) of prominence.",
        ],
      },
      {
        id: "clean-prominence",
        name: "Clean Prominence",
        paragraphs: [
          "The most conservative prominence value a topographic map allows. On a contour map, a saddle's true height is known only to within one contour interval: it sits at or above the highest contour that crosses it and below the next contour up. Clean prominence is the summit elevation minus the highest elevation the key col could have, which gives the smallest prominence the contours permit. Optimistic prominence uses the lowest possible col height instead and gives the largest value; the two figures typically differ by one contour interval.",
          "The Registry ranks peaks by clean prominence unless LiDAR or a survey has measured the col, in which case the measured value replaces the map-based range. See the <a href=\"/methodology/\" class=\"glossary-link\">methodology</a> for how sources are chosen.",
        ],
      },
      {
        id: "vertical-relief",
        name: "Vertical Relief",
        paragraphs: [
          "The apparent or measured vertical rise between a high point and a lower nearby feature, such as a valley floor, trailhead, lake, road, or basin. Vertical relief describes how much a mountain rises above a specific local reference point, so it depends on where the measurement starts. A peak can have enormous vertical relief above a nearby valley even if its official topographic prominence is lower.",
        ],
      },
      {
        id: "vertical-relief-vs-prominence",
        name: "Vertical Relief vs. Prominence",
        paragraphs: [
          "Vertical relief is local; prominence is topographic. Vertical relief measures the rise from one chosen point to another, such as the climb from a valley floor to a summit. Prominence measures the summit's independent height above the key col that connects it to higher terrain. For example, a mountain face may rise thousands of feet above a valley, creating huge vertical relief, while the summit may still have modest prominence if it is connected to a higher ridge by a high saddle.",
        ],
      },
      {
        id: "topographic-isolation",
        name: "Topographic Isolation",
        paragraphs: [
          "The horizontal distance from a given peak to the nearest point of equal or greater elevation. Where prominence measures vertical independence, isolation measures horizontal separation. A peak with high isolation stands far from any equal-height terrain, regardless of how much it rises above its immediate surroundings. Isolation is typically expressed in kilometers or miles. Mount Rainier, for instance, has an isolation of roughly 1,350 kilometers to the nearest point of equal elevation in the Cascade or Sierra Nevada ranges.",
        ],
      },
      {
        id: "elevation",
        name: "Elevation",
        paragraphs: [
          "The height of a summit above mean sea level, typically expressed in feet or meters. Elevation is the most widely cited mountain statistic but is a poor predictor of a peak's visual dominance or physical distinctiveness. Two summits at the same elevation may have very different prominence values depending on their surrounding terrain.",
        ],
      },
      {
        id: "key-col",
        name: "Key Col (Saddle)",
        paragraphs: [
          "The highest mountain pass or saddle that connects a peak to higher terrain. The key col is the reference point from which prominence is calculated: prominence equals the summit elevation minus the key col elevation. The key col is sometimes called the \"connecting col\" or \"linking col.\" For how the two words differ, see <a href=\"#saddle-vs-col\" class=\"glossary-link\">Saddle vs. Col</a>.",
        ],
      },
      {
        id: "saddle-vs-col",
        name: "Saddle vs. Col",
        paragraphs: [
          "Both words name the lowest point on a ridge between two higher points, and the Registry uses them interchangeably. In general usage, a saddle is a broad, gently curved dip shaped like a riding saddle, while a col often describes a narrower, sharper notch; the word comes from French for a mountain pass, itself from the Latin for neck. In prominence work, col is the standard term for the exact low point being measured, whatever its shape. A pass is a saddle or col that a trail or road uses to cross the ridge. The <a href=\"#key-col\" class=\"glossary-link\">key col</a> is the highest such point connecting a peak to higher terrain.",
        ],
      },
      {
        id: "parent-peak",
        name: "Parent Peak",
        paragraphs: [
          "The nearest peak of greater elevation to a given summit. The parent is identified by following the ridge that contains the key col outward to the first higher summit encountered. Because parent identification depends on which ridge is chosen, there are different conventions for defining parentage; the most common in North American usage follows the \"prominence lineage\" or \"ridge walk\" method.",
        ],
      },
      {
        id: "line-parent",
        name: "Line Parent",
        paragraphs: [
          "The most prominent peak that is higher than a given summit and reachable by a path that stays at or above the key col elevation at all times. The line parent is sometimes described as the \"prominence parent\" and differs from the simple parent in that it may skip over intermediate peaks if those peaks have lower prominence. For the highest peaks in a given range, the line parent is often a peak in a distant range or, ultimately, Mount Everest.",
        ],
      },
      {
        id: "lidar",
        name: "LiDAR",
        paragraphs: [
          "LiDAR, short for Light Detection and Ranging, is a laser-based mapping method used to produce highly detailed elevation data. For peaks, LiDAR can refine summit elevations, saddle elevations, and prominence calculations beyond older topographic-map values.",
          "LiDAR values may differ from traditional map elevations by several feet, which is why some Prominence Registry peak pages note both a modern LiDAR value and an older commonly cited elevation.",
        ],
      },
      {
        id: "ultra-prominent-peak",
        name: "Ultra-Prominent Peak (Ultra)",
        paragraphs: [
          "An ultra-prominent peak, or ultra, is a peak with at least 1,500 meters of topographic prominence, equal to about 4,921 feet. In the Lower 48, this is often described as 5,000 feet of prominence because no clean-prominence peaks fall between 4,921 and 5,000 feet, so both thresholds produce the same 57-peak list. See all 57 on the <a href=\"/map/\" class=\"glossary-link\">Lower 48 ultras map</a>.",
        ],
      },
      {
        id: "isolation-contour",
        name: "Isolation Contour",
        paragraphs: [
          "A theoretical ring drawn around a peak at the radius equal to its isolation value. Any terrain touching the isolation contour is at the same elevation as the summit or higher. Isolation contours are used in mapping and analysis to visualize a peak's geographic footprint.",
        ],
      },
      {
        id: "subsidiary-summit",
        name: "Subsidiary Summit",
        paragraphs: [
          "A summit that does not meet a defined prominence threshold relative to its parent peak. Most named summits on long ridges are subsidiary to the highest point of that ridge. Whether a subsidiary summit qualifies as a distinct peak depends on which prominence threshold is applied; 300 feet (91 meters) is common for general lists, 500 feet for more selective ones, and 1,500 meters for ultra-prominent lists.",
        ],
      },
    ],
  },
  {
    id: "glacier-alpine-terrain",
    title: "Glacier and Alpine Terrain",
    terms: [
      {
        id: "bergschrund",
        name: "Bergschrund",
        paragraphs: [
          "The crevasse or gap that separates the moving glacier ice from the stationary snowfield or ice attached to the headwall above. Bergschrunds form where ice flow begins to pull away from the rock face. Crossing a bergschrund is often the crux of glaciated routes; early-season conditions typically allow easier passage when the gap is filled with consolidated snow.",
        ],
      },
      {
        id: "crevasse",
        name: "Crevasse",
        paragraphs: [
          "A crack in a glacier's surface formed by stress as ice moves over irregular terrain or bends around curves. Crevasses can range from a few inches wide to tens of feet, and may be hidden under snow bridges that appear solid. Travel on glaciated terrain generally requires roped travel and crevasse rescue proficiency.",
        ],
      },
      {
        id: "seracs",
        name: "Seracs",
        paragraphs: [
          "Columns or blocks of glacial ice formed where crevasse systems intersect. Seracs are inherently unstable and can collapse without warning; routes that traverse beneath seracs carry objective hazard that cannot be fully managed by a climbing party. Many Cascade routes carry serac exposure that dictates early start times or alternate line selection.",
        ],
      },
      {
        id: "moraine",
        name: "Moraine",
        paragraphs: [
          "An accumulation of rock debris deposited by a glacier at its margins or terminus. Lateral moraines run along the sides of a glacier; terminal moraines mark the furthest point a glacier has advanced. Moraines are common landmarks on approach trails and may provide camping sites above the glacier.",
        ],
      },
      {
        id: "glacier-travel",
        name: "Glacier Travel",
        paragraphs: [
          "Movement over glaciated terrain, typically requiring crampons, ice axe, and roped travel to manage crevasse and fall hazard. Glacier routes are rated separately from rock routes; glacier travel on steeper terrain requires additional skills including self-arrest technique and anchor placement in snow and ice.",
        ],
      },
      {
        id: "couloir",
        name: "Couloir",
        paragraphs: [
          "A steep gully on a mountain face, often holding snow or ice well into summer. Couloirs are common lines on moderate alpine routes and can offer efficient paths to ridges or summits. They also concentrate falling rock, ice, and avalanche debris; timing is critical on any couloir route.",
        ],
      },
      {
        id: "talus",
        name: "Talus",
        paragraphs: [
          "A field of angular rock fragments accumulated below a cliff face through weathering and freeze-thaw cycles. Talus travel is slower than trail travel and requires attention to unstable rocks. Much of the upper terrain on non-glaciated ultra-prominent peaks involves talus or blocky scrambling.",
        ],
      },
      {
        id: "scree",
        name: "Scree",
        paragraphs: [
          "Loose, small rock debris covering a slope. Scree slopes are common on volcanic and crumbling sedimentary terrain. Descending scree is often faster than ascending by the same route; many routes use scree gullies as descent lines.",
        ],
      },
      {
        id: "cairn",
        name: "Cairn",
        paragraphs: [
          "A pile of stacked rocks that marks a route, trail junction, or summit. Cairns guide travel across talus, slickrock, and open alpine terrain where trail tread fades or lies under snow. Some are maintained by land agencies as official route markers; others are built by passing hikers and may mark an old line, a shortcut, or no route at all, so a line of cairns is a hint rather than a guarantee. Many parks and forests ask visitors not to build new cairns or alter existing ones, since a stray cairn can lead others off route.",
        ],
      },
      {
        id: "snowfield",
        name: "Snowfield",
        paragraphs: [
          "A permanent or semi-permanent expanse of snow on a mountain face that does not flow as a true glacier. Snowfields may require crampons early in the season, and often transition to firm, icy conditions by midsummer. The distinction between a snowfield and a small glacier is typically based on whether the mass shows measurable flow.",
        ],
      },
      {
        id: "firn",
        name: "Firn",
        paragraphs: [
          "Compacted, granular snow that has survived at least one melt season and is transitioning toward glacial ice. Firn is denser and harder than new snow and holds a boot kick less readily. It is found on the accumulation zones of glaciers and on high snowfields that persist year-round.",
        ],
      },
      {
        id: "cirque",
        name: "Cirque",
        paragraphs: [
          "A bowl-shaped basin carved into a mountainside by glacial erosion. Cirques form at the head of a glacier where ice quarries into the rock over thousands of years, leaving a steep, amphitheater-like hollow. Most glaciated ultra-prominent peaks have one or more cirques visible from the approach; they are common locations for high camps, snowfields, and bergschrunds at their upper headwalls.",
        ],
      },
      {
        id: "snow-bridge",
        name: "Snow Bridge",
        paragraphs: [
          "A span of consolidated snow arching over a crevasse. Snow bridges form when windblown snow accumulates across a gap in the glacier surface. They can appear solid while holding little actual weight; early-season and cold-morning conditions generally produce more reliable bridges than late-season afternoon travel. Probing ahead and maintaining rope tension between team members are standard practice when crossing snow bridges.",
        ],
      },
      {
        id: "accumulation-zone",
        name: "Accumulation Zone",
        paragraphs: [
          "The upper portion of a glacier where annual snowfall exceeds melt, adding mass to the ice system. Below the equilibrium line lies the ablation zone, where melt exceeds accumulation and the glacier loses mass. Most climbing routes on glaciated peaks begin in or traverse through the accumulation zone, where crevassing is typically less severe than lower on the glacier. A glacier in retreat has a shrinking accumulation zone relative to its ablation zone.",
        ],
      },
      {
        id: "rimrock",
        name: "Rimrock",
        paragraphs: [
          "A ledge or outcropping of harder rock at the edge of a plateau or canyon rim, left standing after softer surrounding material has eroded away. Rimrock is common terrain in the Basin and Range province and on the approaches to some Colorado Plateau peaks.",
        ],
      },
    ],
  },
  {
    id: "climbing-classification",
    title: "Climbing Classification",
    terms: [
      {
        id: "yosemite-decimal-system",
        name: "Yosemite Decimal System (YDS)",
        paragraphs: [
          "The rating scale used throughout the Prominence Registry to classify route difficulty. The scale runs from Class 1 through Class 5 (technical rock climbing), with Class 5 subdivided into decimal grades (5.0 through 5.15+).",
        ],
        list: [
          "Class 1: Trail walking or off-trail travel on stable terrain. No hands required.",
          "Class 2: Off-trail travel over talus, scree, or rough terrain. Occasional use of hands for balance.",
          "Class 3: Scrambling with hands used regularly for upward progress. Exposure present; a fall could be serious.",
          "Class 4: Exposed scrambling or easy climbing where a fall would likely be fatal. Many parties rope up on Class 4 terrain.",
          "Class 5: Technical rock climbing requiring a rope, protection placement, and belay system. Subdivided by decimal grades.",
        ],
      },
      {
        id: "exposure",
        name: "Exposure",
        paragraphs: [
          "The consequence of a fall from a given position on a route.",
          "\"Exposure\" is a euphemism. What it describes is the distance a climber would fall, and what would stop them. A trail section rated Class 1 with a thousand-foot drop on one side is exposed. A Class 4 scramble on a wide ledge above a talus field is not particularly exposed. The rating tells you how hard the climbing is; exposure tells you what happens if you get it wrong.",
          "Exposure accumulates across the features that define a route. A couloir may be moderate in angle but expose a party to rockfall and avalanche debris funneling from above. A glacier crossing puts climbers over crevasse fields where a misstep without roped travel means a fall into ice. A ridgeline traverse above a moraine may involve no technical climbing but place a climber on terrain where a slip lands on scree hundreds of feet below. Seracs above a route introduce objective hazard that no amount of skill eliminates.",
          "A useful frame: technical difficulty measures what a climber must do; exposure measures what the mountain will do in return for a mistake. A route's YDS class captures the first; exposure must be assessed independently, route section by route section, before committing to a line.",
        ],
      },
      {
        id: "objective-hazard",
        name: "Objective Hazard",
        paragraphs: [
          "A hazard inherent to the terrain or environment that exists independent of a climber's skill level. Rockfall from above, serac collapse, avalanche paths, and crevasse fields are objective hazards. Unlike technical difficulty, objective hazard cannot be eliminated by skill or experience, only managed through timing, route selection, and situational awareness.",
        ],
      },
      {
        id: "approach",
        name: "Approach",
        paragraphs: [
          "The non-technical portion of travel between the trailhead and the point where a route's primary climbing terrain begins. Approaches range from a short walk across a parking lot to multi-day wilderness travel crossing passes, fording rivers, and gaining significant elevation before any climbing starts. Approach conditions, including trail quality, snow coverage, and water availability, are often the primary logistical variable on long routes.",
        ],
      },
      {
        id: "alpine-start",
        name: "Alpine Start",
        paragraphs: [
          "A departure time well before dawn, typically between 10 PM and 3 AM, used to reach technical terrain while temperatures are cold and conditions are favorable. On glaciated routes, an alpine start ensures travel over snow bridges and beneath seracs before daytime warming softens the snowpack and destabilizes ice. On rocky routes, it targets the summit before afternoon convective storms build. An alpine start is a timing strategy, not a difficulty rating, but its absence on certain routes is a meaningful safety failure.",
        ],
      },
      {
        id: "rope-team",
        name: "Rope Team",
        paragraphs: [
          "A group of climbers connected by a shared rope for travel on glaciated or otherwise hazardous terrain. Standard rope teams are two or three climbers; spacing between members is adjusted based on crevasse size and terrain steepness. A rope team on a glacier maintains enough tension to catch a crevasse fall before the falling climber drops below the surface. Rope team travel requires that all members understand arrest technique and crevasse rescue procedures, not just the most experienced member.",
        ],
      },
      {
        id: "bivy",
        name: "Bivy",
        paragraphs: [
          "Short for bivouac: an unplanned or minimally equipped overnight stop on a route, or a designated high camp used as a staging point for a summit push. A bivy site is any location suitable for sleeping that is not a developed campsite. Established bivy sites on ultra-prominent routes are noted in the Camping section of each peak page; unplanned bivies are a contingency that should be anticipated in gear selection on any long route where weather or pace could prevent same-day descent.",
        ],
      },
      {
        id: "wilderness-boundary",
        name: "Wilderness Boundary",
        paragraphs: [
          "The point at which a designated Wilderness Area begins, as established by the Wilderness Act of 1964 and subsequent legislation. Wilderness boundaries typically mark where permit requirements take effect, where mechanized equipment (including wheeled carts and drones) is prohibited, and where specific camping and campfire regulations apply. The wilderness boundary and the trailhead are not always the same location; some trailheads sit inside wilderness, others outside it.",
        ],
      },
    ],
  },
  {
    id: "registry-specific-terms",
    title: "Registry-Specific Terms",
    terms: [
      {
        id: "ultra-57",
        name: "Ultra 57",
        paragraphs: [
          "The common shorthand for the 57 ultra-prominent peaks in the contiguous United States. The list is derived from topographic data (primarily SRTM and high-resolution DEMs) and is widely accepted across the peak-bagging community, though minor variations exist in older sources.",
        ],
      },
      {
        id: "permit-status",
        name: "Permit Status",
        paragraphs: [
          "The classification used throughout the Registry to indicate the current access requirement for a given peak. Status values are: Open (no permit required), Limited (quota in place, first-come or advance reservation), Lottery (permit access by competitive random draw), Closed (access prohibited), and Seasonal (restrictions vary by time of year).",
        ],
      },
      {
        id: "dem",
        name: "DEM (Digital Elevation Model)",
        paragraphs: [
          "A grid of elevation values derived from remote sensing data, used to calculate prominence and isolation values. Modern DEMs used for prominence calculation typically come from the Shuttle Radar Topography Mission (SRTM) at 3-arc-second resolution or from higher-resolution LIDAR data where available. DEM-derived values may differ slightly from survey-based elevations; the Registry uses officially surveyed elevations where available.",
        ],
      },
    ],
  },
];
