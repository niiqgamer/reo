"use strict";

const equipmentLevelSets = { beginner: [1], fighter: [10, 25, 50], ranger: [10, 25, 50], spellcaster: [10, 25, 50], supporter: [10, 25, 50] };
const equipmentSlotKeys = ["weapon", "headgear", "aboveBody", "aura", "facialDecor", "necklace", "bodyArmor", "shield", "trouser", "footgear", "leftRing", "rightRing", "leftBracelet", "rightBracelet"];
const equipmentWeaponFamilies = {
  beginner: [{ type: "dagger", key: "dagger", row: "dagger", hands: 1 }],
  fighter: [
    { type: "sword", key: "sword", row: "swordA", hands: 1, sets: 3 },
    { type: "greatsword", key: "greatsword", row: "greatsword", hands: 2 },
    { type: "axe1h", key: "axe1h", row: "axe1h", hands: 1 },
    { type: "axe2h", key: "axe2h", row: "axe2h", hands: 2 },
  ],
  ranger: [
    { type: "bow", key: "bow", row: "bow", hands: 2 }, { type: "crossbow", key: "crossbow", row: "crossbow", hands: 2 },
    { type: "rifle", key: "rifle", row: "rifle", hands: 2 }, { type: "thrown", key: "thrown", row: "thrown", hands: 2 },
  ],
  spellcaster: [
    { type: "orb", key: "orb", row: "orb", hands: 1 }, { type: "dualOrb", key: "dualOrb", row: "dualOrb", hands: 2 },
    { type: "wand", key: "wand", row: "wand", hands: 1 }, { type: "staff", key: "staff", row: "staff", hands: 2 },
  ],
  supporter: [
    { type: "staff1h", key: "staff1h", row: "staff1h", hands: 1 }, { type: "staff2h", key: "staff2h", row: "staff2h", hands: 2 },
    { type: "book", key: "book", row: "book", hands: 1 }, { type: "codex", key: "codex", row: "codex", hands: 2 },
  ],
};

// Vertical centers of the generated source rows, normalized to the atlas height.
const equipmentRows = {
  beginner: { dagger: .07, shield: .20, headgear: .33, bodyArmor: .48, aboveBody: .48, aura: .20, facialDecor: .33, necklace: .33, arm: .64, trouser: .81, footgear: .95, ring: .33, bracelet: .64 },
  fighter: { swordA: .04, swordB: .115, swordC: .19, greatsword: .255, axe1h: .32, axe2h: .41, shield: .52, headgear: .60, facialDecor: .60, bodyArmor: .70, aboveBody: .70, aura: .52, arm: .80, trouser: .88, footgear: .965, necklace: .60, ring: .52, bracelet: .80 },
  ranger: { bow: .055, crossbow: .15, rifle: .26, thrown: .36, headgear: .43, facialDecor: .43, bodyArmor: .53, aboveBody: .53, aura: .90, arm: .63, trouser: .74, footgear: .83, necklace: .90, ring: .95, bracelet: .985, shield: .43 },
  spellcaster: { orb: .045, dualOrb: .13, wand: .22, staff: .31, shield: .40, headgear: .49, facialDecor: .49, bodyArmor: .58, aboveBody: .58, aura: .90, arm: .67, trouser: .76, footgear: .84, necklace: .90, ring: .95, bracelet: .985 },
  supporter: { staff1h: .045, staff2h: .13, book: .215, codex: .30, shield: .39, headgear: .48, facialDecor: .48, bodyArmor: .57, aboveBody: .57, aura: .90, arm: .66, trouser: .75, footgear: .84, necklace: .90, ring: .95, bracelet: .985 },
};

const equipmentItemCatalog = new Map();
const equipmentDefenseBase = { headgear: 1, aboveBody: 0, aura: 0, facialDecor: 0, necklace: 1, bodyArmor: 4, shield: 4, trouser: 2, footgear: 2, leftRing: 1, rightRing: 1, leftBracelet: 1, rightBracelet: 1 };
const equipmentCropHeight = { weapon: .075, bow: .11, crossbow: .10, rifle: .09, thrown: .09, shield: .095, headgear: .09, facialDecor: .075, bodyArmor: .12, aboveBody: .10, aura: .075, necklace: .06, arm: .085, trouser: .11, footgear: .09, ring: .055, bracelet: .06 };

function registerEquipmentItem({ job, slot, level, tier, family, nameKey, variant = "", hands = 0, cropRow = "" }) {
  const levelId = String(level).padStart(2, "0");
  const familyId = variant ? `${family}-${variant}` : family;
  // tier 0 = a single fixed piece with no tiers (the Beginner dagger); its ID has no -t<n> suffix.
  const id = `${job}-${familyId}-lv${levelId}` + (tier ? `-t${tier}` : "");
  const rowKey = slot === "weapon" ? familyId : slot === "shield" ? "shield"
    : ["leftRing", "rightRing"].includes(slot) ? "ring"
      : ["leftBracelet", "rightBracelet"].includes(slot) ? "bracelet"
        : slot === "necklace" ? "necklace"
          : ["aboveBody", "aura", "facialDecor"].includes(slot) ? slot
            : slot === "bodyArmor" ? "bodyArmor" : slot === "headgear" ? "headgear"
              : slot === "trouser" ? "trouser" : slot === "footgear" ? "footgear" : "arm";
  const cropKey = slot === "weapon" ? (cropRow || family)
    : Object.hasOwn(equipmentRows[job], rowKey) ? rowKey : rowKey;
  const attack = slot === "weapon" ? Math.round(level / 5 + Math.max(1, tier) * 2) : 0;
  const defense = Math.round((equipmentDefenseBase[slot] ?? 0) * (1 + level / 25) * (.55 + Math.max(1, tier) * .25));
  const item = {
    id, job, slot, level, tier, family, variant, nameKey, hands, attack, defense,
    // Every tier of one design shares a group and one icon; the tier shows as a badge.
    group: id.replace(/-t\d+$/, ""),
    atlas: `sprites/equipment-basics/equipment-${job}-lv${levelId}.png`,
    row: equipmentRows[job][cropKey] ?? equipmentRows[job][rowKey] ?? .5,
    cropHeight: equipmentCropHeight[cropKey] ?? equipmentCropHeight[slot] ?? .085,
  };
  equipmentItemCatalog.set(id, item);
  return item;
}

for (const [job, levels] of Object.entries(equipmentLevelSets)) {
  for (const level of levels) {
    for (const family of equipmentWeaponFamilies[job]) {
      const sets = family.sets && level === 10 ? family.sets : 1;
      for (let set = 1; set <= sets; set++) {
        const row = family.sets && level === 10 ? `sword${String.fromCharCode(64 + set)}` : family.row;
        // Beginner has one starter dagger with no tiers (tier 0); it cannot be unequipped and is lost on promotion.
        for (const tier of job === "beginner" ? [0] : [1, 2, 3, 4, 5]) registerEquipmentItem({
          job, slot: "weapon", level, tier, family: family.type, nameKey: family.key, hands: family.hands,
          variant: family.sets && level === 10 ? `set${set}` : "",
          cropRow: row,
        });
      }
    }
    const slots = equipmentSlotKeys.filter(slot => slot !== "weapon" && slot !== "shield" && !(job === "ranger" && slot === "shield"));
    if (job !== "ranger") slots.push("shield");
    for (const slot of slots) for (let tier = 1; tier <= 5; tier++) registerEquipmentItem({
      job, slot, level, tier, family: slot, nameKey: slot,
    });
  }
}

function getEquipmentItem(id) { return equipmentItemCatalog.get(id) ?? null; }

function equipmentWeaponItem(job, weaponType, preferredLevel = 10) {
  const levels = equipmentLevelSets[job] ?? [];
  const level = levels.includes(preferredLevel) ? preferredLevel : levels[0];
  for (const item of equipmentItemCatalog.values()) {
    if (item.job === job && item.slot === "weapon" && item.family === weaponType && item.level === level && item.tier <= 1) return item;
  }
  return [...equipmentItemCatalog.values()].find(item => item.job === job && item.slot === "weapon" && item.level === level && item.tier <= 1) ?? null;
}

function equipmentDefaultLoadout(job) {
  const weapon = equipmentWeaponItem(job, equipmentWeaponFamilies[job]?.[0]?.type, equipmentLevelSets[job]?.[0]);
  const loadout = weapon ? { weapon: weapon.id } : {};
  if (job !== "ranger") {
    const shield = [...equipmentItemCatalog.values()].find(item => item.job === job && item.slot === "shield" && item.tier === 1 && item.level === equipmentLevelSets[job][0]);
    if (shield) loadout.shield = shield.id;
  }
  return loadout;
}

function equipmentStatsFor(loadout = {}) {
  const result = { attack: 0, defense: 0 };
  for (const id of Object.values(loadout ?? {})) {
    const item = getEquipmentItem(id);
    if (!item) continue;
    result.attack += item.attack;
    result.defense += item.defense;
  }
  return result;
}

// One icon per group (all tiers of one design) at sprites/equipment-icons/<group>.png, listed in equipmentIconGroups
// (items.js). A group without its own file uses the ★1 cell of its atlas for every tier.
const equipmentTierColors = ["#9a9a8a", "#5aa05a", "#4b84c4", "#9a5cc4", "#d9a032"];

function equipmentIconSource(item) {
  const own = typeof equipmentIconGroups !== "undefined" && equipmentIconGroups.includes(item.group);
  return own ? `sprites/equipment-icons/${item.group}.png` : item.atlas;
}

// sourceImage is either the group's own icon or the job atlas (a path under equipment-basics/).
function drawEquipmentIcon(canvas, item, sourceImage) {
  canvas.width = 96;
  canvas.height = 96;
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, 96, 96);
  let sourceX = 0, sourceY = 0, sourceWidth = sourceImage.naturalWidth, sourceHeight = sourceImage.naturalHeight;
  if (sourceImage.src.includes("equipment-basics/")) {
    sourceWidth = sourceImage.naturalWidth / 5;
    sourceHeight = Math.round(sourceImage.naturalHeight * item.cropHeight);
    sourceY = Math.max(0, Math.min(sourceImage.naturalHeight - sourceHeight, Math.round(sourceImage.naturalHeight * item.row - sourceHeight / 2)));
  }
  const ratio = Math.min(76 / sourceWidth, 76 / sourceHeight);
  const width = sourceWidth * ratio;
  const height = sourceHeight * ratio;
  context.drawImage(sourceImage, sourceX, sourceY, sourceWidth, sourceHeight, (96 - width) / 2, (96 - height) / 2, width, height);
  if (item.tier) drawEquipmentTierBadge(context, item.tier);
}

// Tier badge (style D): a rounded border in the tier colour and ★n in the bottom-right corner.
function drawEquipmentTierBadge(context, tier) {
  const color = equipmentTierColors[tier - 1] ?? equipmentTierColors[0];
  context.save();
  context.strokeStyle = color;
  context.lineWidth = 5;
  context.beginPath();
  context.roundRect(2.5, 2.5, 91, 91, 16);
  context.stroke();
  context.font = "bold 21px sans-serif";
  context.textAlign = "right";
  context.textBaseline = "alphabetic";
  context.lineJoin = "round";
  context.lineWidth = 5;
  context.strokeStyle = "#ffffff";
  context.strokeText(`★${tier}`, 88, 88);
  context.fillStyle = color;
  context.fillText(`★${tier}`, 88, 88);
  context.restore();
}

function equipmentItemLabel(item, strings) {
  if (!item) return "";
  const name = strings[item.nameKey] ?? item.nameKey;
  return `${name} · Lv.${item.level}` + (item.tier ? ` ${"★".repeat(item.tier)}` : "");
}
