"use strict";

const progressionVersion = 1;
const promotionJobs = Object.keys(jobOutfits).filter(job => job !== "beginner");
const primaryStats = ["str", "agi", "vit", "int", "dex", "luk"];
const maxPrimaryStat = 99;
const startingStatPoints = 48;

function defaultStats() {
  return Object.fromEntries(primaryStats.map(stat => [stat, 1]));
}

function statBudget(level) {
  let points = startingStatPoints;
  for (let previous = 1; previous < level; previous++) points += Math.floor(previous / 5) + 3;
  return points;
}

function statRaiseCost(value) {
  return Math.floor((value - 1) / 10) + 2;
}

function statPointsSpent(stats) {
  let points = 0;
  for (const key of primaryStats) {
    for (let value = 1; value < stats[key]; value++) points += statRaiseCost(value);
  }
  return points;
}

function restoreStats(stored, baseLevel) {
  const stats = defaultStats();
  for (const key of primaryStats) {
    if (Number.isFinite(stored?.[key])) stats[key] = Math.min(maxPrimaryStat, Math.max(1, Math.floor(stored[key])));
  }
  return statPointsSpent(stats) <= statBudget(baseLevel) ? stats : defaultStats();
}

function skillPointsFor(progress) {
  return progress.jobLevel - 1;
}

function statBonus(stats, key) {
  return stats[key] - 1;
}

function attackDamage(level, stats, type, base) {
  const key = { melee: "str", ranged: "dex", magic: "int" }[type];
  return base + (level - 1) * 2 + Math.floor(statBonus(stats, key) / 4);
}

function attackSpeedFactor(stats) {
  return Math.max(.65, 1 - statBonus(stats, "agi") * .004);
}

// RO-style accuracy: HIT = Lv + DEX, FLEE = Lv + AGI.
// Chance to land a blow = 80% + attacker HIT − defender FLEE (1 point = 1%).
const baseHitChance = .8;
const minHitChance = .05;
const maxDodgeChance = .95;

function hitRating(level, stats) {
  return level + stats.dex;
}

function fleeRating(level, stats) {
  return level + stats.agi;
}

// Monsters without their own stats (such as the training dummy) count as Lv 1 with AGI/DEX 1.
function monsterHitRating(monster) {
  return (monster.kind?.level ?? 1) + (monster.kind?.dex ?? 1);
}

function monsterFleeRating(monster) {
  return (monster.kind?.level ?? 1) + (monster.kind?.agi ?? 1);
}

function attackHitChance(level, stats, monster) {
  return Math.max(minHitChance, Math.min(1, baseHitChance + (hitRating(level, stats) - monsterFleeRating(monster)) / 100));
}

function attackDodgeChance(level, stats, monster) {
  const hitChance = baseHitChance + (monsterHitRating(monster) - fleeRating(level, stats)) / 100;
  return 1 - Math.max(1 - maxDodgeChance, Math.min(1 - minHitChance, hitChance));
}

function attackCriticalChance(stats) {
  return .08 + statBonus(stats, "luk") * .003;
}

function maximumHpFor(level, stats) {
  return Math.round((100 + (level - 1) * 13) * (1 + statBonus(stats, "vit") * .01));
}

function maxSpFor(stats) {
  return Math.round(50 * (1 + statBonus(stats, "int") * .01));
}

// Each entry is the EXP to advance from its level (level 1 is at index 0).
// https://irowiki.org/wiki/Base_EXP_Chart — Renewal, Normal Base EXP
const baseExperience = [
  548, 894, 1486, 2173, 3152, 3732, 4112, 4441, 4866, 5337,
  5804, 5883, 6106, 6424, 7026, 7624, 7981, 8336, 8689, 9134,
  9670, 10296, 11012, 12095, 12986, 13872, 14753, 15628, 16498, 17362,
  18221, 19074, 19923, 20947, 21604, 23334, 24606, 25871, 26682, 27932,
  29175, 29969, 31636, 32856, 33194, 34836, 36468, 38523, 40565, 42165,
  43754, 45334, 46903, 48463, 50013, 51976, 53084, 54605, 56116, 57618,
  58277, 60593, 63721, 66005, 69097, 72171, 74407, 77445, 89404, 103722,
  113105, 124848, 130898, 136110, 143684, 149620, 154725, 158216, 175461, 194586,
  215795, 239316, 265401, 294329, 326410, 361988, 401444, 445201, 493727, 547543,
  607225, 673412, 746813, 828215, 918490, 1018605, 1129632, 1252761,
];

// https://irowiki.org/wiki/Job_Experience — Renewal, Novice and First Class
const beginnerJobExperience = [10, 18, 28, 40, 91, 151, 205, 268, 340];
const firstClassJobExperience = [
  60, 130, 260, 460, 780, 1060, 1300, 1560, 1910, 2290,
  2680, 2990, 3340, 3740, 4360, 4970, 5330, 6120, 6700, 8090,
  8920, 9970, 11080, 12690, 14440, 15850, 17400, 19220, 21060, 22870,
  24910, 26840, 29080, 31320, 33300, 37110, 40500, 43570, 46180, 53510,
  57200, 60310, 65690, 70090, 72130, 77540, 83320, 90120, 97180,
];

function jobExperienceFor(job) {
  return job === "beginner" ? beginnerJobExperience : firstClassJobExperience;
}

function normalizeExperience(progress, levelKey, expKey, requirements, legacyRequirement) {
  const level = Math.min(requirements.length + 1, Math.max(1, Math.floor(progress[levelKey])));
  const needed = requirements[level - 1];
  progress[levelKey] = level;
  if (needed === undefined) {
    progress[expKey] = 0;
    return;
  }
  const exp = legacyRequirement ? progress[expKey] / legacyRequirement * needed : progress[expKey];
  progress[expKey] = Math.min(needed - 1, Math.floor(exp));
}

function addExperience(progress, levelKey, expKey, requirements, award) {
  const cap = requirements.length + 1;
  if (progress[levelKey] >= cap) return 0;

  let experience = progress[expKey] + award;
  while (progress[levelKey] < cap && experience >= requirements[progress[levelKey] - 1]) {
    experience -= requirements[progress[levelKey] - 1];
    progress[levelKey]++;
  }
  if (progress[levelKey] === cap) {
    progress[expKey] = 0;
    return award - experience;
  }
  progress[expKey] = experience;
  return award;
}

function canChooseArchetype(progress) {
  return progress.job === "beginner" && progress.jobLevel === beginnerJobExperience.length + 1;
}

function chooseArchetype(progress, job) {
  if (!canChooseArchetype(progress) || !promotionJobs.includes(job)) return false;
  progress.beginnerSkillPoints = skillPointsFor(progress);
  progress.job = job;
  progress.jobLevel = 1;
  progress.jobExp = 0;
  // The Beginner dagger and all other Beginner gear leave the bag. The new job starts unarmed
  // with its starter weapon in the bag to equip by hand (it goes in even when the bag is full).
  progress.weapon = "unarmed";
  const pieces = progress.bag.equipment;
  pieces.forEach((entry, index) => { if (getEquipmentItem(entry?.id)?.job === "beginner") pieces[index] = null; });
  const starter = equipmentDefaultLoadout(job).weapon;
  if (starter && !bagCount(progress, starter) && !bagAdd(progress, starter)) pieces.push({ id: starter });
  normalizeLoadout(progress);
  bagSyncWorn(progress);
  return true;
}
