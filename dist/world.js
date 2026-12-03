"use strict";

const town = {
  id: "gadolinium",
  name: "Gadolinium",
  width: 48,
  height: 48,
  spawn: { x: 23.5, y: 28.4 },
  portal: { x: 24.5, y: 43.5 },
  arrival: { x: 24.5, y: 41.8 },
};
const trainingDummySite = { x: 13.5, y: 41.5 };
const fieldExpansionV2 = 12;
const fieldExpansionV3 = 10;
const field = {
  id: "field-01",
  name: "Gadolinium Field 01",
  width: 80,
  height: 54,
  layoutVersion: 3,
  portal: { x: 29.5 + fieldExpansionV3, y: 3.5 },
  arrival: { x: 29.5 + fieldExpansionV3, y: 5.4 },
  hunt: true,
  tagKey: "fieldTag",
};
// Path to The Great: foothills of the giant mountain, north of town (docs/great-path.md).
// Rows above `ridge` are the mountain foot and cannot be walked; the backdrop is painted along that edge.
const greatPath = {
  id: "great-path",
  name: "Path to The Great",
  width: 72,
  height: 54,
  ridge: 3,
  portal: { x: 36, y: 51.5 },
  arrival: { x: 36, y: 49.6 },
  hunt: true,
  tagKey: "greatPathTag",
  backdrop: "great-path/backdrop",
};
const townNorthPortal = { x: 24.5, y: 2.5 };
// Every warp on a map: `to` is the map it leads to, `arrival` where the player appears there.
town.portals = [
  { ...town.portal, to: field.id, arrival: field.arrival, label: "southPortal" },
  { ...townNorthPortal, to: greatPath.id, arrival: greatPath.arrival, label: "northPortal" },
];
field.portals = [{ ...field.portal, to: town.id, arrival: town.arrival, label: "returnPortal" }];
greatPath.portals = [{ ...greatPath.portal, to: town.id, arrival: { x: 24.5, y: 6.6 }, label: "returnPortal" }];
const huntMaps = [field, greatPath];
// Monster Studio lists monsters by area, then map; an area whose only map has the same name lists its monsters directly.
const mapAreas = [
  { id: "gadolinium-field", name: "Gadolinium Field", maps: [{ id: field.id, label: "Field 01" }] },
  { id: "path-to-the-great", name: "Path to the Great", maps: [{ id: greatPath.id, label: "Path to The Great" }] },
];
const worldMaps = [town, ...huntMaps];
const mapById = id => worldMaps.find(map => map.id === id);

const beacon = { x: 24.5, y: 24.5 };
const gate = { x: 24.5, y: 5 };
const landingPad = { x: 32, y: 27, w: 10, d: 8 };
const shuttle = { x: 35, y: 28, w: 4, d: 3 };
const buildings = [
  { x: 14, y: 21, w: 4, d: 4, roof: "#ca9966", type: "shop-provisions" },
  { x: 14, y: 28, w: 4, d: 4, roof: "#cf8759", type: "shop-equipment" },
  { x: 14, y: 35, w: 4, d: 4, roof: "#b89a68", type: "shop-ores" },
  { x: 9, y: 8, w: 3, d: 3, roof: "#799a88", type: "habitat" },
  { x: 15, y: 8, w: 3, d: 3, roof: "#80a193", type: "habitat-vaulted" },
  { x: 9, y: 15, w: 3, d: 3, roof: "#80a193", type: "habitat-vaulted" },
  { x: 15, y: 15, w: 3, d: 3, roof: "#799a88", type: "habitat" },
  { x: 28, y: 8, w: 5, d: 5, roof: "#598a85", type: "colony-dome" },
  { x: 30, y: 18, w: 5, d: 4, roof: "#ba8b68", type: "workshop" },
  { x: 38, y: 19, w: 4, d: 3, roof: "#b69174", type: "workshop-annex" },
  { x: 36, y: 37, w: 5, d: 3, roof: "#ab8065", type: "freight-depot" },
];

const workshopSite = buildings.find(site => site.type === "workshop");
const wrecks = [
  { type: "colossal-wreck", x: 37, y: 5, w: 6, d: 12, width: 660, bottom: 70, heightScale: 1 },
];

// Solid bases for the valley scenery, shared by the scene, collision and minimaps.
const valleyScenery = [
  { type: "cascade", x: 2, y: 14, w: 4, d: 9, width: 435 },
  { type: "ridge", x: 2, y: 25, w: 4, d: 8, width: 382 },
  { type: "root-tree", x: 3, y: 35, w: 5, d: 6, width: 425 },
  { type: "ridge", x: 3, y: 5, w: 3, d: 6, width: 305 },
  { type: "root-tree", x: 14, y: 1, w: 6, d: 4, width: 400 },
  { type: "ridge", x: 28, y: 1, w: 6, d: 4, width: 350 },
  { type: "ridge", x: 44, y: 9, w: 3, d: 8, width: 340 },
  { type: "root-tree", x: 43, y: 23, w: 4, d: 5, width: 355 },
  { type: "ridge", x: 43, y: 33, w: 4, d: 8, width: 370 },
];

const streets = [
  { width: 4.4, points: [[24.5, 3], [24.5, 24.5], [24.5, 44.5]] },
  { width: 2.6, points: [[24.5, 18.8], [20, 18.8], [20, 21], [20, 37.8], [20, 40.5], [24.5, 40.5]] },
  { width: 3, points: [[19.8, 24.5], [24.5, 24.5], [32.5, 24.5], [39.5, 24.5]] },
  { width: 2.2, points: [[24.5, 13], [18, 13], [9, 13]] },
  { width: 1.8, points: [[12.9, 13], [12.9, 18.8], [20, 18.8]] },
  { width: 2.3, points: [[24.5, 15], [31.5, 15], [33.5, 14]] },
  { width: 2.5, points: [[24.5, 33], [31, 33], [32.2, 32.5]] },
  { width: 2.1, points: [[30.8, 33], [31.5, 36], [35.5, 39.5]] },
  { width: 2.1, points: [[20.5, 40.5], [16.5, 40.5], [14.5, 41.5]] },
];

const fieldTrails = [
  { width: 2.35, points: [[field.portal.x, field.portal.y], [39.2, 10.8], [33, 19], [31.8, 25], [36, 32], [41, 38], [44.5, 49]] },
  { width: 1.5, points: [[37.6, 13], [29, 12], [21, 14], [15, 19]] },
  { width: 1.4, points: [[34, 28.5], [50, 29], [61, 25], [68, 21]] },
];
field.trails = fieldTrails;
field.trailTexture = "trail";
greatPath.trails = [
  { width: 2.4, points: [[36, 51.5], [36, 45], [33, 38], [28, 31], [20, 25], [13, 17]] },
  { width: 2, points: [[33, 38], [42, 33], [50, 26], [57, 18]] },
  { width: 1.7, points: [[36, 45], [47, 47], [57, 44], [65, 38]] },
];
greatPath.trailTexture = "great-gravel";
const fieldMeadowColor = "#d5cda9";
const fieldMeadowPatches = [
  [12, 36, 19, 21, -.23, "#a9ad88"], [38, 30, 32, 14, -.25, "#dfd5af"],
  [73, 15, 16, 15, .31, "#b0b395"], [60, 51, 22, 11, -.18, "#c0b593"],
  [27, 9, 18, 6, -.16, "#cac29d"],
];

const planters = [[12, 11], [19, 10], [12, 18], [18, 26], [18, 33], [29, 14], [26, 20], [22, 28], [34, 25], [30, 38]];
const lamps = [[21, 7], [27, 7], [21, 15], [27, 17], [22, 21], [27, 22], [22, 27], [27, 28],
  [22, 33], [27, 34], [22, 39], [27, 40], [18, 24], [18, 31], [18, 38], [34, 34], [40, 34], [14, 14]];
const crates = [[13, 23], [13, 30], [13, 37], [36, 18], [40, 17], [41, 36], [42, 39]];
const rails = Array.from({ length: 8 }, (_, i) => [34 + i, 35.25]);

const npcs = [
  { name: "Mira", role: "provisions", x: 18.65, y: 23.5, look: { body:"female", style:3, face:0, hair:"chestnut", job:"supporter" } },
  { name: "Tavi", role: "equipment", x: 18.65, y: 30.5, look: { body:"male", style:1, face:1, hair:"umber", job:"fighter" } },
  { name: "Neris", role: "ores", x: 18.65, y: 37.5, look: { body:"female", style:1, face:4, hair:"plum", job:"spellcaster" } },
  { name: "Rook", role: "mechanic", x: 33.5, y: 22.75, look: { body:"male", style:2, face:2, hair:"chestnut", job:"fighter" }, direction:1 },
  { name: "Lyra", role: "dispatcher", x: 38.5, y: 32.55, look: { body:"female", style:2, face:2, hair:"umber", job:"ranger" }, direction:7 },
  { name: "Sola", role: "attendant", x: 27.25, y: 6.75, look: { body:"male", style:3, face:3, hair:"sand", job:"supporter" } },
  { name: "Iona", role: "guide", x: 21.55, y: 25.15, look: { body:"female", style:4, face:3, hair:"silver", eye:"moss", job:"ranger" }, direction:1 },
  { role: "resident", x: 15.5, y: 12.25, look: { body:"male", style:0, face:0, hair:"defaultLook", job:"beginner" }, direction:7 },
];

const landmarks = [
  [beacon.x, beacon.y, 195, "monument"], [gate.x, gate.y, 124, "gate"],
[32.5, 20, 118, "workshop"], [16, 30, 114, "market"],
  [13, 13, 90, "homes"], [37, 31, 89, "landing"], [40, 11, 210, "salvage"],
];

const terrainProps = {
  [town.id]: [
    [7, 5], [7, 21], [7, 26], [8, 37], [8, 41], [11, 43], [17, 44],
    [29, 43], [32, 41], [38, 43], [42, 42], [44, 29], [43, 18],
    [36, 4], [34, 5], [21, 3], [12, 4], [9, 4],
  ],

  [field.id]: [
    [4, 9], [8, 7], [5, 12], [4, 39], [9, 43], [5, 47], [12, 49], [73, 8],
    [77, 11], [76, 15], [74, 35], [76, 38], [76, 46], [59, 50], [55, 51], [33, 50],
  ],

  // [x, y, kind] — kind indexes greatPath.propKinds. Rocks are placed by hand; dry grass is scattered below.
  [greatPath.id]: [
    [4, 5, 0], [9, 4, 0], [18, 4, 1], [30, 5, 0], [34, 7, 1], [40, 4, 0], [48, 5, 1], [61, 4, 0], [68, 5, 0],
    [70, 18, 0], [69, 27, 1], [3, 15, 1], [2, 27, 0], [3, 47, 0], [7, 51, 1], [22, 46, 0], [28, 22, 1],
    [43, 17, 0], [52, 37, 1], [69, 51, 0], [62, 9, 1], [14, 10, 2], [25, 12, 2], [45, 29, 2], [58, 31, 2],
    [10, 33, 2], [31, 47, 2], [64, 44, 2], [39, 22, 5], [55, 11, 5], [7, 40, 5], [27, 35, 5], [66, 34, 5],
  ],
};
const terrainPropKinds = [
  ["basalt-ledge", 91, true], ["alien-fungi", 44, false], ["seam-rock", 60, false],
  ["blue-outcrop", 105, true], ["spore-scrub", 66, false], ["basalt-depression", 115, false],
];
greatPath.propKinds = [
  ["great-path/boulder", 128, true], ["great-path/split-rock", 92, true], ["great-path/rock-slab", 96, false],
  ["great-path/tall-grass", 70, false], ["great-path/grass-clump", 44, false], ["great-path/thorn-shrub", 66, false],
];
// Dry grass tufts across the foothills, kept off the warp.
for (let i = 0; i < 110; i++) {
  const hash = n => { const v = Math.sin(i * 91.7 + n * 47.3) * 43758.5453; return v - Math.floor(v); };
  const x = 1 + Math.floor(hash(1) * (greatPath.width - 2));
  const y = greatPath.ridge + 1 + Math.floor(hash(2) * (greatPath.height - greatPath.ridge - 2));
  if (Math.hypot(x + .5 - greatPath.portal.x, y + .5 - greatPath.portal.y) < 3) continue;
  terrainProps[greatPath.id].push([x, y, hash(3) < .4 ? 3 : 4]);
}

// Props of a map with their art name, width in px and whether they block movement.
function mapProps(map) {
  const kinds = map.propKinds ?? terrainPropKinds;
  return (terrainProps[map.id] ?? []).map(([x, y, kind], index) => {
    const [name, width, blocks] = kinds[kind ?? index % kinds.length];
    return { x, y, name, width, blocks };
  });
}

const elementSymbols = {
  Neutral: "◈", Fire: "🔥", Water: "💧", Earth: "🪨", Wind: "🌬️",
  Poison: "☠️", Dark: "🌙", Holy: "✦", Ghost: "👻",
};
