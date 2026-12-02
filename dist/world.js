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
const shiftFieldX = ([x, y]) => [x + fieldExpansionV3, y];
const field = {
  id: "field-01",
  name: "Gadolinium Field 01",
  width: 80,
  height: 54,
  layoutVersion: 3,
  portal: { x: 29.5 + fieldExpansionV3, y: 3.5 },
  arrival: { x: 29.5 + fieldExpansionV3, y: 5.4 },
};

const beacon = { x: 24.5, y: 24.5 };
const gate = { x: 24.5, y: 5 };
const landingPad = { x: 32, y: 27, w: 10, d: 8 };
const shuttle = { x: 35, y: 28, w: 4, d: 3 };
const buildings = [
  { x: 10, y: 15, w: 5, d: 4, roof: "#b89173", type: "workshop" },
  { x: 11, y: 9, w: 4, d: 3, roof: "#b89173", type: "workshop-annex" },
  { x: 30, y: 17, w: 4, d: 4, roof: "#af8bc2", type: "shop-provisions" },
  { x: 31, y: 10, w: 4, d: 3, roof: "#bd997a", type: "shop-equipment" },
  { x: 39, y: 16, w: 4, d: 4, roof: "#9b7db9", type: "shop-ores" },
  { x: 14, y: 25, w: 3, d: 3, roof: "#729997", type: "habitat" },
  { x: 8, y: 26, w: 3, d: 3, roof: "#729997", type: "habitat-vaulted" },
  { x: 13, y: 33, w: 3, d: 3, roof: "#789c9a", type: "habitat" },
  { x: 7, y: 35, w: 3, d: 3, roof: "#789c9a", type: "habitat-vaulted" },
  { x: 17, y: 36, w: 3, d: 3, roof: "#789c9a", type: "habitat-vaulted" },
  { x: 9, y: 21, w: 3, d: 3, roof: "#789c9a", type: "habitat" },
  { x: 6, y: 30, w: 3, d: 3, roof: "#789c9a", type: "habitat" },
  { x: 35, y: 38, w: 4, d: 3, roof: "#b89173", type: "freight-depot" },
  { x: 40, y: 35, w: 4, d: 3, roof: "#b89173", type: "workshop-annex" },
  { x: 28, y: 8, w: 3, d: 3, roof: "#729997", type: "habitat-vaulted" },
  { x: 38, y: 9, w: 3, d: 3, roof: "#729997", type: "habitat" },
];

const wrecks = [
  { type: "colossal-wreck", x: 2, y: 11, w: 6, d: 15, width: 1040, bottom: 106, heightScale: 1.23, offsetX: -105 },
  { type: "dish-wreck", x: 6, y: 7, w: 4, d: 3, width: 180, bottom: 28 },
];
const streets = [
  { width: 3.6, points: [[24.5, 2], [24.5, 6], [23.2, 11], [21.8, 17], [22, 21], [24.5, 24.5], [24.1, 30], [22.7, 35], [23.4, 39.5], [24.5, 43.5]] },
  { width: 2.9, points: [[8.6, 20.2], [10.7, 20], [14.6, 19.9], [17.4, 20.4], [19.7, 22.4], [24.5, 24.5], [28.4, 22.8], [33.4, 21.7], [37.1, 22.5], [43, 21.3]] },
  { width: 2.3, points: [[24, 12], [29.4, 13.6], [34.3, 14.5], [37.3, 13.7], [41.7, 13.7], [44.2, 17.9], [43, 21.3]] },
  { width: 2.25, points: [[14.3, 20], [15.8, 15.2], [16.8, 12], [15.4, 10.1], [11.1, 8], [10.35, 10.35], [8.75, 12.4], [8.65, 16.6], [8.6, 20.2]] },
  { width: 1.85, points: [[8.6, 20.2], [8.53, 22.6], [8.55, 24.65], [7.4, 26.25], [5.65, 27.4], [2.3, 27.1]] },
  { width: 2.5, points: [[22.7, 35], [18, 33.1], [14.1, 30.4], [10.3, 29.9], [9.2, 32], [10.9, 36.8], [15.9, 37.6], [18, 33.1]] },
  { width: 2.2, points: [[10.1, 29.8], [11.8, 26], [12.4, 23.5], [13.5, 20]] },
  { width: 2.7, points: [[24.5, 25], [28.1, 27.8], [30.4, 31.9], [34.1, 33.3], [37.5, 35.7], [41, 39], [43.5, 37.3]] },
];
const originalFieldTrails = [
  { width: 2.55, points: [[29.5, 3.5], [29.6, 8], [27, 12.3], [28.5, 18.8], [32.5, 22.6], [34.1, 27.8], [31.8, 33]] },
  { width: 1.7, points: [[27.1, 12.3], [23.4, 13.2], [20.5, 15.7], [19, 22.1], [22.3, 27.2], [26.5, 29], [32, 33]] },
  { width: 1.55, points: [[29.6, 8], [35.5, 10.4], [39.3, 13.3], [40.9, 18.9], [40.3, 24.2], [34.3, 27.8]] },
  // Basalt clearing and crystal clearing. Both trails rejoin the original paths.
  { width: 1.8, points: [[23.4, 13.2], [17.6, 11.2], [12.2, 9.6], [7.7, 11.2], [5.8, 17.2], [6.2, 23.6], [10, 28.3], [15.4, 29.2], [22.3, 27.2]] },
  { width: 1.8, points: [[39.3, 13.3], [45.4, 10.7], [51.3, 10.8], [54.8, 15.4], [54.5, 22.2], [51.4, 27.8], [45.3, 29.6], [40.3, 24.2]] },
];
const fieldTrails = [
  ...originalFieldTrails.map(({ width, points }) => ({ width, points: points.map(shiftFieldX) })),
  { width: 1.85, points: [[22.2, 9.6], [14.3, 7.8], [7.7, 10.3], [5.5, 18.8], [6.4, 27.3], [11.6, 33.1], [20, 38.4], [30.5, 39.7]] },
  { width: 1.85, points: [[61.3, 10.8], [69.7, 8.7], [74.8, 12.4], [74.1, 21.6], [71.9, 29.1], [66.7, 35.9], [57.6, 39.8]] },
  { width: 2.35, points: [[41.8, 33], [40.9, 37.2], [41.4, 42.3], [44.9, 47.4], [50.7, 49.4], [57.6, 45.1], [57.6, 39.8], [55.3, 29.6]] },
  { width: 1.7, points: [[25.4, 29.2], [27.9, 34.4], [30.5, 39.7], [27.8, 45.4], [33.3, 49.6], [39.2, 49.3], [44.9, 47.4]] },
  { width: 1.55, points: [[20, 38.4], [18.7, 44.3], [21.6, 48.4], [27.1, 49.9], [33.3, 49.6]] },
  { width: 1.65, points: [[66.7, 35.9], [70.4, 40.8], [69.3, 46.6], [64.5, 49], [57.6, 45.1]] },
];

const planters = [[18, 19], [20, 23], [20, 27], [27, 24], [25, 19], [29, 22], [35, 23], [16, 22], [18, 31], [10, 33], [37, 26], [42, 23], [21, 32]];
const lamps = [[22, 6], [26, 7], [21, 14], [24, 15], [17, 20], [20, 21], [28, 21], [27, 26],
  [30, 23], [34, 22], [38, 22], [43, 22], [15, 23], [12, 27], [15, 31], [18, 34], [25, 31], [26, 35],
  [21, 37], [26, 40], [22, 42], [28, 30], [32, 34], [38, 35], [40, 33], [34, 13], [42, 12]];
const crates = [[8, 19], [14, 10], [35, 19], [40, 27], [42, 31], [40, 40], [7, 12], [15, 17]];
const rails = Array.from({ length: 9 }, (_, i) => [33 + i, 35.25]);
const npcs = [
  { name: "Mira", role: "provisions", x: 34.65, y: 19.5, look: { body:"female", style:3, face:0, hair:"chestnut", job:"supporter" } },
  { name: "Tavi", role: "equipment", x: 35.65, y: 12.5, look: { body:"male", style:1, face:1, hair:"umber", job:"fighter" } },
  { name: "Neris", role: "ores", x: 43.65, y: 18.75, look: { body:"female", style:1, face:4, hair:"plum", job:"spellcaster" } },
  { name: "Rook", role: "mechanic", x: 15.75, y: 17.55, look: { body:"male", style:2, face:2, hair:"chestnut", job:"fighter" }, direction:1 },
  { name: "Lyra", role: "dispatcher", x: 39.5, y: 32.55, look: { body:"female", style:2, face:2, hair:"umber", job:"ranger" }, direction:7 },
  { name: "Sola", role: "attendant", x: 27.25, y: 6.75, look: { body:"male", style:3, face:3, hair:"sand", job:"supporter" } },
  { name: "Iona", role: "guide", x: 20.55, y: 25.15, look: { body:"female", style:4, face:3, hair:"silver", eye:"moss", job:"ranger" }, direction:1 },
  { role: "resident", x: 12.6, y: 30.4, look: { body:"male", style:0, face:0, hair:"defaultLook", job:"beginner" }, direction:7 },
];

const landmarks = [
  [beacon.x, beacon.y, 195, "monument"], [gate.x, gate.y, 124, "gate"],
  [12.5, 17, 118, "workshop"], [32, 19, 114, "market"],
  [14.5, 27, 90, "homes"], [37, 31, 89, "landing"], [5, 18.5, 274, "salvage"],
];

const terrainProps = {
  [town.id]: [
    [2, 4], [6, 5], [9, 6], [17, 5], [19, 8], [32, 4], [37, 6], [44, 7], [45, 13], [45, 26],
    [45, 32], [43, 42], [39, 44], [35, 45], [31, 38], [29, 42], [20, 44], [15, 43], [10, 42],
    [4, 40], [3, 33], [4, 25], [4, 20], [6, 23], [18, 11], [18, 29], [30, 15], [29, 34], [27, 9],
    [12, 39], [16, 40], [32, 37], [37, 24], [42, 25], [45, 20], [28, 36], [17, 28], [32, 24],
  ],
  [field.id]: [
    ...[
      [15, 5], [18, 5], [24, 4], [33, 4], [41, 4], [45, 6], [36, 6], [20, 8], [16, 10], [43, 9], [46, 11],
      [22, 10], [31, 10], [34, 13], [23, 18], [15, 16], [18, 14], [27, 16], [35, 17], [44, 16], [46, 20],
      [37, 21], [29, 23], [22, 22], [16, 23], [46, 26], [42, 28], [37, 28], [31, 27], [26, 25], [15, 29],
      [19, 31], [24, 32], [28, 33], [35, 33], [40, 32], [45, 31], [16, 33], [43, 23], [32, 18],
      [3, 9], [4, 28], [7, 14], [9, 19], [10, 22], [51, 8],
      [4, 22], [8, 30], [4, 19], [52, 16], [11, 17], [56, 18],
      [49, 12], [50, 23], [6, 27], [54, 25], [56, 12], [54, 28],
      [9, 6], [5, 7], [10, 24], [51, 30], [56, 29], [57, 23],
    ].map(shiftFieldX),
    [4, 6], [7, 7], [10, 10], [3, 14], [7, 16], [9, 19], [3, 23], [5, 25], [9, 27],
    [5, 34], [9, 36], [13, 36], [14, 40], [16, 46], [19, 50], [23, 46], [26, 47],
    [18, 35], [24, 35], [28, 38], [33, 37], [36, 39], [39, 35], [46, 39],
    [32, 44], [36, 46], [35, 51], [40, 47], [43, 51], [47, 45], [48, 51],
    [51, 36], [51, 43], [53, 51], [55, 41], [56, 47], [59, 36], [61, 44], [62, 51],
    [66, 45], [69, 50], [73, 47], [74, 42], [73, 37], [67, 39], [69, 34], [75, 34],
    [76, 27], [69, 26], [75, 22], [77, 18], [70, 17], [73, 15], [77, 10], [73, 7], [68, 6],
  ],
};
const terrainPropKinds = [
  ["basalt-ledge", 91, true], ["alien-fungi", 44, false], ["seam-rock", 60, false],
  ["blue-outcrop", 105, true], ["spore-scrub", 66, false], ["basalt-depression", 115, false],
];

const elementSymbols = {
  Neutral: "◈", Fire: "🔥", Water: "💧", Earth: "🪨", Wind: "🌬️",
  Poison: "☠️", Dark: "🌙", Holy: "✦", Ghost: "👻",
};
const species = [
  { id: "web-jelly", element: "Fire", level: 5, attackType: "melee", eliteStatus: "burn", hp: 22, damage: 4, base: 300, job: 80, byte: 5, loot: "jelly-thread",
    nests: [[35, 9], [41, 8], [44, 8], [35, 16], [19.5, 12.6], [18.7, 16.8],
      [14.8, 8.5], [9.5, 11.4], [5.5, 15.9], [6.7, 21.5], [69.4, 10.4], [73.5, 12.6]],
    eliteNests: [[32.7, 12.5], [8.5, 14.5]] },
  { id: "sporecap", element: "Poison", level: 6, attackType: "magic", status: "poison", hp: 26, damage: 4, base: 320, job: 100, byte: 6, loot: "spore-cap",
    nests: [[29.6, 16.8], [32, 15.5], [29.8, 21.5], [33.5, 24.7], [14.4, 17.5], [18.3, 20.7], [17.6, 25.7], [21.4, 26.6],
      [7.4, 24.5], [8.5, 29.5], [12.5, 33.5], [17.6, 37.4], [19.5, 42.4], [19.9, 47.6], [24.6, 49.7], [29.7, 45.5]],
    eliteNests: [[29.6, 26.2], [21.5, 41.5]] },
  { id: "ring-crawler", element: "Earth", level: 7, attackType: "melee", status: "stun", eliteStatus: "petrify", hp: 31, damage: 5, base: 340, job: 124, byte: 7, loot: "ring-fragment",
    nests: [[44.8, 15], [48, 15.9], [47.8, 20], [53, 19], [60.6, 13.2], [64.1, 16.7], [62.8, 20.4], [65.7, 22.7],
      [73.7, 18.5], [74.5, 25.5], [71.2, 29.8], [69.2, 32.5], [65.7, 35.2], [71.5, 41.5], [70.4, 46.5], [64.5, 47.6]],
    eliteNests: [[51.8, 12.5], [71.5, 25.5]] },
  { id: "drift-ray", element: "Water", level: 8, attackType: "ranged", status: "chill", eliteStatus: "curse", hp: 29, damage: 6, base: 360, job: 148, byte: 8, loot: "drift-membrane",
    nests: [[38.4, 25], [45, 24.3], [46.6, 29], [41.7, 31], [62.5, 25.7], [59.3, 28.4],
      [35.6, 40.5], [41.5, 40.5], [39.5, 48.5], [45.5, 48.5], [51.6, 48.5], [56.4, 43.6]],
    eliteNests: [[49.6, 29.7], [49.5, 46.5]] },
];
