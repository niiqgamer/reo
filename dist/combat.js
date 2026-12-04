"use strict";

const meleeReach = 0.65;
const jobCombat = {
  beginner: { type: "melee", range: meleeReach, damage: 12 },
  fighter: { type: "melee", range: meleeReach, damage: 12 },
  ranger: { type: "ranged", range: 9, damage: 10 },
  spellcaster: { type: "magic", range: 7, damage: 13 },
  supporter: { type: "magic", range: 5, damage: 9 },
};
const starterDaggerThrustImpact = 240;
const starterDaggerThrustClipImpacts = [380];
const beginnerComboLength = 1350;
const beginnerComboImpacts = [290,630,910];
const beginnerComboClipImpacts = [380,840,1210];
const beginnerComboShares = [.30,.60,1];
let starterComboTarget = null;
const monsterCombat = {
  melee: { range: 2, sight: 3 },
  ranged: { range: 9, sight: 9 },
  magic: { range: 7, sight: 7 },
};
const monsterMotion = {
  "web-jelly": { stride: .74, lift: 6, stretch: .13, lean: .025 },
  sporecap: { stride: .50, lift: 1.4, stretch: .045, lean: .05 },
  "ring-crawler": { stride: .34, lift: .7, stretch: .036, lean: .027 },
  "drift-ray": { stride: .92, lift: 2.6, stretch: .042, lean: .07 },
};
// Species added in Monster Studio walk with this gait until they get their own entry above.
const defaultMonsterMotion = { stride: .5, lift: 1.4, stretch: .045, lean: .05 };
const monsterNameFields = { th: "nameTh", en: "nameEn", ja: "nameJa" };

function monsterName(kind) {
  return kind.names?.[monsterNameFields[language.value]] || translations[language.value][kind.id] || kind.name || kind.id;
}

// Each species lives on one hunting map (`map` in monsters.js; Field 01 when it is not set).
const speciesMap = kind => kind.map ?? field.id;
// Normal and Elite records of one species share motion, hover and sounds through `family`.
const monsterFamily = kind => kind.family ?? kind.id;

// Monster Studio counts may exceed the placed nests: the rest spawn on random open cells of the map for this session.
// Random spawns keep this many cells away from every warp so arrivals are not crowded.
const portalSpawnClearance = 5;

function randomSpawnCells(map, taken) {
  const blocked = new Set(mapProps(map).filter(prop => prop.blocks).map(({ x, y }) => `${x},${y}`));
  const cells = [];
  for (let y = Math.max(1, map.ridge ?? 0); y < map.height - 1; y++) {
    for (let x = 1; x < map.width - 1; x++) {
      const key = `${x},${y}`;
      if (!blocked.has(key) && !taken.has(key) && map.portals.every(portal => Math.hypot(x + .5 - portal.x, y + .5 - portal.y) >= portalSpawnClearance)) cells.push([x + .5, y + .5]);
    }
  }
  return cells;
}

function spawnPointsFor(kind, openCells) {
  const pick = count => Array.from({ length: Math.max(0, count) }, () => {
    if (!openCells.length) return null;
    const index = Math.floor(Math.random() * openCells.length);
    const [cell] = openCells.splice(index, 1);
    return cell;
  }).filter(Boolean);
  return [...kind.nests, ...pick((kind.count ?? kind.nests.length) - kind.nests.length)];
}

function rollBytes(kind) {
  const low = kind.byteMin ?? kind.byte ?? 0;
  const high = Math.max(low, kind.byteMax ?? low);
  return low + Math.floor(Math.random() * (high - low + 1));
}

const monsterAttackCycle = 1500;
const monsterWindup = 450;
const monsterLeash = 14;
const eliteMeleeSight = 5;
const combatStatuses = {
  poison: { names: ["ติดพิษ", "Poisoned", "毒"], color: "#b5ef82", duration: 3000, interval: 1000, damage: 2 },
  burn: { names: ["ไฟไหม้", "Burning", "炎上"], color: "#ffad6f", duration: 1500, interval: 750, damage: 3 },
  chill: { names: ["เย็นจัด", "Chilled", "冷気"], color: "#a9e4ff", duration: 3000, movement: "slow" },
  haste: { names: ["เร่งฝีเท้า", "Haste", "加速"], color: "#a5efd8", movement: "haste" },
  stun: { names: ["มึนงง", "Stunned", "気絶"], color: "#ffe288", duration: 800 },
  curse: { names: ["โดนสาป", "Cursed", "呪い"], color: "#e2b3fa", duration: 4000 },
  petrify: { names: ["แข็งเป็นหิน", "Petrified", "石化"], color: "#e3dfe4", duration: 2000 },
};
const playerStatuses = new Map();
const dummyDpsWindow = 10000;
const trainingDummy = {
  ...trainingDummySite,
  kind: { id: "training-dummy", name: "Training Dummy" },
  hp: 2_000_000_000,
  maxHp: 2_000_000_000,
  statuses: new Map(),
  damageTotal: 0,
  nextReportAt: null,
  dps: 0,
};
const townCombatTargets = [trainingDummy];
let autoActive = false;
let nextAutoSearch = 0;
const autoUnreachableUntil = new Map();

const openSpawnCells = new Map(huntMaps.map(map => [map.id, randomSpawnCells(map, new Set(species
  .filter(kind => speciesMap(kind) === map.id).flatMap(kind => kind.nests)
  .map(([x, y]) => `${Math.floor(x)},${Math.floor(y)}`)))]));
// Monsters of every hunting map; zoneCombatTargets() gives the ones on the current map.
const fieldMonsters = species.flatMap(kind =>
  spawnPointsFor(kind, openSpawnCells.get(speciesMap(kind)) ?? []).map((point, index) => [kind, point, index]),
).map(([kind, [x, y], index]) => {
  // Elite is its own record (elite: true) with its own HP, damage and rewards; the flag only drives Elite visuals.
  const elite = Boolean(kind.elite);
  const maxHp = kind.hp;
  return {
    kind, map: speciesMap(kind), x, y, homeX: x, homeY: y, index, elite, maxHp, hp: maxHp, returnsAt: 0, hitUntil: 0,
    engaged: false, strikeAt: 0, nextAttack: 0, nextRoute: 0, chaseRoute: [], statuses: new Map(),
    facing: index % 2 ? -1 : 1, gaitDistance: 0, lastMoveAt: -Infinity, wanderTarget: null, nextWanderAt: null,
    stolen: [], lootTarget: null, damageBy: new Map(),
  };
});

const monstersByMap = new Map(huntMaps.map(map => [map.id, fieldMonsters.filter(monster => monster.map === map.id)]));

function zoneCombatTargets() {
  return zone === town ? townCombatTargets : monstersByMap.get(zone.id) ?? [];
}

function updateDummyDps() {
  const dummy = trainingDummy;
  if (dummy.nextReportAt === null || frameTime < dummy.nextReportAt) return;
  const windows = 1 + Math.floor((frameTime - dummy.nextReportAt) / dummyDpsWindow);
  dummy.dps = windows === 1 ? Math.round(dummy.damageTotal / (dummyDpsWindow / 1000)) : 0;
  dummy.damageTotal = 0;
  dummy.nextReportAt += windows * dummyDpsWindow;
}

function resetMonsters() {
  clearCombatEffects();
  clearGroundItems();
  for (const monster of fieldMonsters) respawnMonster(monster);
}

function maximumHp() {
  return maximumHpFor(progress.baseLevel, progress.stats);
}

function paintProgress() {
  if (!activeCharacter) return;
  const strings = translations[language.value];
  const put = (id, text) => { document.querySelector("#" + id).textContent = text; };
  const levels = strings.baseLevel + " " + progress.baseLevel + " · " + strings.jobLevel + " " + progress.jobLevel;
  put("hud-name", activeCharacter.name);
  put("hud-tier", progress.job === "beginner" ? "C0" : "C1");
  put("hud-job", strings[progress.job]);
  put("hud-base", "Base Lv. " + progress.baseLevel);
  put("hud-level-job", "Job Lv. " + progress.jobLevel);
  put("hud-bytes", combatNumberFormat.format(progress.byte) + " Bytes");
  put("profile-name", activeCharacter.name);
  put("profile-levels", levels);
  put("status-job", strings[progress.job]);
  put("status-base", progress.baseLevel);
  put("status-job-level", progress.jobLevel);
  put("status-defense", equipmentStatsFor(progress.equipment).defense);
  put("profile-hp", progress.hp + " / " + maximumHp());
  put("profile-sp", progress.sp + " / " + maxSpFor(progress.stats));
  put("status-skill-points", skillPointsFor(progress));
  put("status-beginner-points", progress.beginnerSkillPoints);
  document.querySelector("#status-beginner-points-label").hidden = progress.job === "beginner";
  document.querySelector("#status-beginner-points").hidden = progress.job === "beginner";
  if (!document.querySelector("#status").hidden) paintStatPanel();
  for (const [key, current, max] of [["hp", progress.hp, maximumHp()], ["sp", progress.sp, maxSpFor(progress.stats)]]) {
    const label = document.getElementById("hud-" + key);
    label.textContent = combatNumberFormat.format(current) + " / " + combatNumberFormat.format(max);
    label.parentElement.style.setProperty("--filled", Math.min(100, Math.max(0, current / max * 100)) + "%");
  }
  put("byte-balance", progress.byte);
  put("token-balance", progress.token);
  put("shop-balance", progress.token);
  renderEquippedSlots();
  refreshEquipmentPicker();
  renderInventory();
  put("field-kills", strings.kills + " " + progress.kills);
  const meters = [
    ["exp", progress.baseExp, baseExperience[progress.baseLevel - 1], "EXP"],
    ["job-exp", progress.jobExp, jobExperienceFor(progress.job)[progress.jobLevel - 1], "Job EXP"],
  ];
  for (const [id, value, needed, unit] of meters) {
    const bar = document.querySelector("#" + id);
    const capped = needed === undefined;
    bar.max = needed ?? 1;
    bar.value = capped ? 1 : value;
    // The bar shows only the percentage; the hover title and screen readers still get the exact amounts.
    const percent = capped ? "100.000%" : `${(bar.value / bar.max * 100).toFixed(3)}%`;
    const detail = capped
      ? `${unit} ${percent} (MAX)`
      : `${unit} ${percent} (${combatNumberFormat.format(bar.value)} / ${combatNumberFormat.format(bar.max)})`;
    bar.title = detail;
    bar.nextElementSibling.textContent = percent;
    bar.setAttribute("aria-valuetext", detail);
  }
}

function showAction(message) {
  clearTimeout(actionTimer);
  actionStatus.textContent = message;
  actionTimer = setTimeout(clearActionStatus, 2700);
}

function clearActionStatus() {
  actionStatus.textContent = "";
}

function awardCombat(monster) {
  const { kind } = monster;
  const oldBase = progress.baseLevel;
  const oldJob = progress.jobLevel;
  const baseAward = addExperience(progress, "baseLevel", "baseExp", baseExperience, kind.base);
  const jobAward = addExperience(progress, "jobLevel", "jobExp", jobExperienceFor(progress.job), kind.job);
  const byteAward = rollBytes(kind);
  progress.kills++;
  progress.byte += byteAward;
  // Loot and anything a Looter stole fall on the ground; see ground-items.js.
  dropGroundItems(monster.x, monster.y, [...rollDrops(kind), ...monster.stolen], lootOwner(monster));
  monster.stolen = [];
  const baseGained = progress.baseLevel > oldBase;
  const jobGained = progress.jobLevel > oldJob;
  const strings = translations[language.value];
  const rewards = [];
  playSfx("loot");
  playSfx("coins");
  if (baseGained || jobGained) {
    playSfx(baseGained ? "base-level" : "job-level");
    progress.hp = maximumHp();
    progress.sp = maxSpFor(progress.stats);
  }
  if (baseGained) {
    const points = statBudget(progress.baseLevel) - statBudget(oldBase);
    queueLevelUp("base", progress.baseLevel, points);
    rewards.push(`${strings.baseLevel} ${progress.baseLevel} · +${points} ${strings.statPoints}`);
  }
  if (jobGained) {
    const points = progress.jobLevel - oldJob;
    queueLevelUp("job", progress.jobLevel, points);
    rewards.push(`${strings.jobLevel} ${progress.jobLevel} · +${points} ${strings.skillPoints}`);
  }
  postCombatRewards(byteAward, baseAward, jobAward);
  if (rewards.length) showAction(rewards.join(" · "));
  if (baseGained) postLevelUp("baseLevel", "statPoints", progress.baseLevel, statBudget(progress.baseLevel) - statBudget(oldBase));
  if (jobGained) postLevelUp("jobLevel", "skillPoints", progress.jobLevel, progress.jobLevel - oldJob);
  paintProgress();
  saveCurrentPosition();
}

function monsterDimensions(monster) {
  if (monster === trainingDummy) return { width: 52, height: 82, hover: 0 };
  return {
    width: monster.elite ? 79 : 58,
    height: monster.elite ? 65 : 48,
    hover: monsterFamily(monster.kind) === "drift-ray" ? 11 : 0,
  };
}

function monsterPose(monster, hover) {
  if (reduceMotion?.matches || combatImmobilized(monster)) return { lift: 0, stretch: 0, lean: 0 };
  const motion = monsterMotion[monsterFamily(monster.kind)] ?? defaultMonsterMotion;
  const weight = Math.max(0, 1 - (frameTime - monster.lastMoveAt) / 140);
  const step = Math.sin(monster.gaitDistance / motion.stride * Math.PI * 2) * weight;
  const idle = Math.sin(frameTime / 540 + monster.homeX + monster.index) * (1 - weight);
  return {
    lift: hover ? step * motion.lift + idle * 1.25 : Math.max(0, step) * motion.lift,
    stretch: step * motion.stretch + idle * (hover ? .008 : .017),
    lean: step * motion.lean,
  };
}

function monsterAt(screenX, screenY) {
  let match = null;
  for (const monster of zoneCombatTargets()) {
    if (!monster.hp) continue;
    const [x, y] = project(monster.x, monster.y);
    const { width, height, hover } = monsterDimensions(monster);
    const { lift, stretch } = monster === trainingDummy ? { lift: 0, stretch: 0 } : monsterPose(monster, hover);
    const top = y - height - hover - Math.max(0, lift + height * stretch);
    if (Math.abs(screenX - x) <= width / 2 && screenY <= y + 5 && screenY >= top) {
      if (!match || monster.x + monster.y > match.x + match.y) match = monster;
    }
  }
  return match;
}

// White flash over a monster that was just hit, as in the original game's drawMon.
function drawHitGlow(x, y, radius, alpha) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
  glow.addColorStop(0, `rgba(255,255,255,${alpha})`);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.restore();
}

function monsterVisual(monster) {
  return {
    depth: monster.x + monster.y,
    draw() {
      const { width, height, hover } = monsterDimensions(monster);
      const [x, y] = project(monster.x, monster.y);
      if (monster === trainingDummy) {
        if (monster === lockedTarget) drawLockRing(monster, x, y, width);
        const image = sprites[monster.kind.id];
        if (spriteReady(image)) {
          const w = Math.min(width, height * image.naturalWidth / image.naturalHeight);
          const h = w * image.naturalHeight / image.naturalWidth;
          ctx.drawImage(image, x - w / 2, y - h, w, h);
        }
        return;
      }
      const { lift, stretch, lean } = monsterPose(monster, hover);
      const hitLeft = reduceMotion?.matches ? 0 : Math.max(0, monster.hitUntil - frameTime) / 1000;
      const hit = hitLeft ? Math.sin(frameTime * .09) * 2.2 : 0;
      const shadowScale = 1 - Math.max(0, lift) * .018;
      ellipse(x, y + 1, width * .32 * shadowScale, width * .11 * shadowScale, "#614c584e");
      if (monster === attackTarget || monster.elite) {
        drawGroundRing(x, y + 2, width * 0.36, width * 0.13, monster.elite ? "#edb77b9a" : "#ece2f1a1", 1.6);
      }
      if (monster === lockedTarget) drawLockRing(monster, x, y, width);
      if (monster.strikeAt) {
        drawGroundRing(x, y + 1, width * 0.43, width * 0.16, "#ff987d", 2.2);
      }
      const image = sprites[monster.kind.id];
      if (spriteReady(image)) {
        const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
        const w = image.naturalWidth * scale;
        const h = image.naturalHeight * scale;
        ctx.save();
        ctx.translate(x + hit, y - hover - lift);
        // monster.facing is the way it looks on screen (1 right, -1 left); art drawn facing left is mirrored first.
        ctx.scale(monster.kind.artFacing === "left" ? -monster.facing : monster.facing, 1);
        ctx.rotate(lean);
        ctx.scale(1 - stretch * .4, 1 + stretch);
        ctx.drawImage(image, -w / 2, -h, w, h);
        ctx.restore();
        if (hitLeft) drawHitGlow(x + hit, y - hover - lift - h * .55, h * .55, Math.min(.8, hitLeft * 5));
      }
    },
  };
}

function drawMonsterStatus(monster, x, y) {
  if (monster === trainingDummy) {
    const { height } = monsterDimensions(monster);
    const dps = combatNumberFormat.format(monster.dps);
    drawWorldLabel(`[${dps}] DPS in 10 sec.`, x, y - height * viewport.zoom - 23, true);
    drawUnitMeter(x, y + 8, monster.hp, monster.maxHp, "#ef7f88");
    return;
  }
  const { element = "Neutral", level } = monster.kind;
  const name = monsterName(monster.kind);
  const image = sprites["element-" + element];
  const icon = spriteReady(image) ? image : null;
  const symbol = icon ? "" : (elementSymbols[element] ?? elementSymbols.Neutral) + " ";
  const label = `${symbol}${monster.elite ? "Elite " : ""}${name} [LV.${level}]`;
  drawUnitMeter(x, y, monster.hp, monster.maxHp, "#ef7f88");
  drawWorldLabel(label, x, y + 17, monster.elite, icon, false);
}

function chooseMonster(monster) {
  if (attackTarget === monster) return;
  clearCombatTarget();
  attackTarget = monster;
  lockTarget(monster);
  nextChase = 0;
  route = [];
  marker = null;
}

function clearCombatTarget() {
  attackTarget = null;
  playerStrike = null;
  starterComboTarget = null;
}

function setAutoActive(enabled) {
  if (autoActive === enabled || (enabled && !canUseAuto())) return false;
  autoActive = enabled;
  nextAutoSearch = 0;
  autoUnreachableUntil.clear();
  clearCombatTarget();
  unlockTarget(true);
  route = [];
  marker = null;
  if (enabled) setSitting(false, true);
  refreshAutoUI();
  return true;
}

function updateAutoTarget() {
  if (!autoActive || attackTarget || frameTime < nextAutoSearch) return;
  nextAutoSearch = frameTime + 200;
  let nearest = null;
  let nearestDistance = Infinity;
  // Monsters already fighting the player come first, so Auto turns on whatever is attacking.
  const fighting = zoneCombatTargets().some(monster => monster.hp && monster.engaged);
  for (const monster of zoneCombatTargets()) {
    if (!monster.hp || (fighting && !monster.engaged) || (autoUnreachableUntil.get(monster) ?? 0) > frameTime) continue;
    const distance = Math.hypot(monster.x - player.x, monster.y - player.y);
    if (distance >= nearestDistance) continue;
    nearest = monster;
    nearestDistance = distance;
  }
  if (nearest) chooseMonster(nearest);
}

function tileDistance(from, to) {
  return Math.max(Math.abs(Math.floor(from.x) - Math.floor(to.x)), Math.abs(Math.floor(from.y) - Math.floor(to.y)));
}

function canStrike(from, to, range) {
  const distance = tileDistance(from, to);
  return distance >= 1 && distance <= range && clearPath(from, to, to === trainingDummy);
}

function canPlayerStrike(from, target, {type, range}) {
  if (type !== "melee") return canStrike(from, target, range);
  return tileDistance(from, target) === 1
    && Math.hypot(from.x - target.x, from.y - target.y) <= range
    && clearPath(from, target, target === trainingDummy);
}

function meleeApproachPoint(target, x, y) {
  // Stay inside the neighboring tile so the attacker and target occupy different tiles.
  const inset = 0.04;
  return {
    x: clamp(target.x, x + inset, x + 1 - inset),
    y: clamp(target.y, y + inset, y + 1 - inset),
  };
}

function statusesFor(target) {
  return target === player ? playerStatuses : target.statuses;
}

function hasCombatStatus(target, status) {
  return statusesFor(target).get(status)?.endsAt > frameTime;
}

function combatImmobilized(target) {
  return hasCombatStatus(target, "stun") || hasCombatStatus(target, "petrify");
}

function monsterMoveSpeedFactor(monster) {
  if (combatImmobilized(monster)) return 0;
  return hasCombatStatus(monster, "chill") ? 0.65 : 1;
}

function playerMoveSpeed() {
  if (combatImmobilized(player)) return 0;
  let speed = 5;
  for (const [id, status] of playerStatuses) {
    if (status.endsAt <= frameTime) continue;
    const movement = combatStatuses[id].movement;
    if (movement === "slow") return 3;
    if (movement === "haste") speed = 7;
  }
  return speed;
}

function applyCombatStatus(target, id, durationMs) {
  if (target === trainingDummy) return;
  const effect = combatStatuses[id];
  if (!effect) return;
  const duration = durationMs ?? effect.duration;
  if (!Number.isFinite(duration) || duration <= 0) return;
  const statuses = statusesFor(target);
  const previous = statuses.get(id);
  statuses.set(id, {
    endsAt: frameTime + duration,
    nextTick: previous?.nextTick ?? frameTime + effect.interval,
  });
  if (!previous) playSfx("status");
  addCombatStatusText(target, id, effect);
  if (!combatImmobilized(target)) return;
  if (target === player) {
    if (playerStrike && !playerStrike.released) playerStrike = null;
  } else {
    target.strikeAt = 0;
  }
}

function monsterStatusChance(status, monster) {
  const resisted = status === "stun" || status === "poison";
  const percent = monster?.kind.statusChance;
  return (percent ?? 25) / 100 * (resisted ? 1 - statBonus(progress.stats, "vit") * .005 : 1);
}

function updateCombatStatuses(target) {
  const statuses = statusesFor(target);
  for (const [id, status] of statuses) {
    const effect = combatStatuses[id];
    while (effect.damage && status.nextTick <= Math.min(status.endsAt, frameTime)) {
      status.nextTick += effect.interval;
      if (!applyCombatDamage(target, effect.damage, effect.color)) return false;
    }
    if (status.endsAt <= frameTime) statuses.delete(id);
  }
  return true;
}

function clearCombatEffects() {
  playerStatuses.clear();
  clearCombatVisuals();
  trainingDummy.hp = trainingDummy.maxHp;
  trainingDummy.damageTotal = 0;
  trainingDummy.nextReportAt = null;
  trainingDummy.dps = 0;
  for (const monster of fieldMonsters) {
    monster.statuses.clear();
    monster.engaged = false;
    monster.strikeAt = 0;
    monster.nextAttack = 0;
    monster.nextRoute = 0;
    monster.chaseRoute = [];
    monster.wanderTarget = null;
    monster.nextWanderAt = null;
    monster.lastMoveAt = -Infinity;
  }
}

function applyCombatDamage(target, amount, color, source = null, critical = "") {
  if (source) {
    statusesFor(target).delete("petrify");
    addCombatImpact(target, source, color, critical);
    playSfx(critical || (target === player ? "hurt" : target === trainingDummy ? "dummy" : "hit"));
  } else if (target === player) {
    playSfx("hurt");
  }
  if (target === player) {
    const defense = equipmentStatsFor(progress.equipment).defense;
    const mitigation = Math.min(.65, defense / (defense + 40));
    amount = Math.max(1, Math.round(amount * (1 - mitigation)));
  }
  addCombatText(target, amount, color, critical);
  if (target === player) {
    progress.hp = Math.max(0, progress.hp - amount);
    if (!progress.hp) {
      playSfx("defeat-player");
      progress.hp = maximumHp();
      changeZone(town, town.spawn).then(entered => {
        if (entered) showAction(translations[language.value].defeated);
      });
      return false;
    }
    paintProgress();
    saveCurrentPosition();
    return true;
  }

  if (target === trainingDummy) {
    updateDummyDps();
    target.nextReportAt ??= frameTime + dummyDpsWindow;
    target.damageTotal += amount;
    target.hp -= amount;
    if (target.hp < target.maxHp * .99) target.hp = target.maxHp;
    return true;
  }
  // Damage per player decides who owns the drops (ground-items.js). In this client every hit, status ticks
  // included, comes from the local player; other players' damage will be added here when the game goes online.
  const dealt = Math.min(target.hp, amount);
  if (activeCharacter && (source === player || !source)) {
    target.damageBy.set(activeCharacter.id, (target.damageBy.get(activeCharacter.id) ?? 0) + dealt);
  }
  target.hp = Math.max(0, target.hp - amount);
  target.hitUntil = frameTime + 160;
  if (target.hp) {
    if (source) engageMonster(target);
    return true;
  }

  if (attackTarget === target) attackTarget = null;
  if (lockedTarget === target || rememberedTarget === target) unlockTarget(true);
  target.engaged = false;
  target.strikeAt = 0;
  target.chaseRoute = [];
  target.statuses.clear();
  target.returnsAt = frameTime + (target.elite ? 23000 : 11000);
  playSfx(monsterFamily(target.kind) === "web-jelly" ? "defeat-jelly" : "defeat-monster");
  addCombatDefeat(target);
  awardCombat(target);
  return false;
}

function engageMonster(monster) {
  if (monster === trainingDummy) return;
  if (!monster.engaged) monster.nextRoute = 0;
  monster.wanderTarget = null;
  monster.nextWanderAt = null;
  monster.engaged = true;
}

function respawnMonster(monster) {
  monster.x = monster.homeX;
  monster.y = monster.homeY;
  monster.hp = monster.maxHp;
  monster.hitUntil = monster.returnsAt = monster.nextAttack = monster.nextRoute = 0;
  monster.gaitDistance = 0;
  monster.lastMoveAt = -Infinity;
  monster.wanderTarget = null;
  monster.nextWanderAt = null;
  monster.stolen = [];
  monster.lootTarget = null;
  monster.chaseRoute = [];
  monster.damageBy.clear();
}

// Run-away: below half HP the monster backs off from the player at a slow trot inside its territory.
// Returns false when it is cornered, so it turns and fights.
const runAwaySpeed = 1.6;

function fleeMonster(monster, home, delta) {
  monster.strikeAt = 0;
  if (frameTime >= monster.nextRoute || !monster.chaseRoute.length) {
    monster.nextRoute = frameTime + 500;
    monster.chaseRoute = [];
    const away = Math.atan2(monster.y - player.y, monster.x - player.x);
    for (const turn of [0, .5, -.5, 1, -1, 1.6, -1.6]) {
      const point = { x: monster.x + Math.cos(away + turn) * 1.5, y: monster.y + Math.sin(away + turn) * 1.5 };
      if (tileDistance(home, point) <= monsterLeash && clearPath(monster, point)) {
        monster.chaseRoute = [point];
        break;
      }
    }
  }
  const point = monster.chaseRoute[0];
  if (!point) return false;
  if (moveMonsterToward(monster, point, delta, runAwaySpeed)) monster.chaseRoute.shift();
  return true;
}

function faceMonster(monster, dx, dy) {
  const screenX = dx - dy;
  if (Math.abs(screenX) > Math.hypot(dx, dy) * .1) monster.facing = Math.sign(screenX);
}

function moveMonsterToward(monster, point, delta, speed) {
  const dx = point.x - monster.x;
  const dy = point.y - monster.y;
  const distance = Math.hypot(dx, dy);
  const travel = Math.min(distance, delta * speed * monsterMoveSpeedFactor(monster));
  if (travel > 0) {
    faceMonster(monster, dx, dy);
    if (frameTime - monster.lastMoveAt > 180) monster.gaitDistance = 0;
    monster.gaitDistance += travel;
    monster.lastMoveAt = frameTime;
  }
  if (travel === distance) {
    monster.x = point.x;
    monster.y = point.y;
    return true;
  }
  monster.x += dx / distance * travel;
  monster.y += dy / distance * travel;
  return false;
}

function moveMonster(monster, delta) {
  const point = monster.chaseRoute[0];
  if (point && moveMonsterToward(monster, point, delta, 2.7)) monster.chaseRoute.shift();
}

function wanderMonster(monster, home, delta) {
  if (monster === attackTarget) {
    monster.wanderTarget = null;
    return;
  }
  if (monster.wanderTarget) {
    if (!moveMonsterToward(monster, monster.wanderTarget, delta, 1.05)) return;
    monster.wanderTarget = null;
    monster.nextWanderAt = frameTime + 1100 + Math.random() * 1800;
    return;
  }

  monster.nextWanderAt ??= frameTime + 450 + noise(home.x, home.y) * 2400;
  if (frameTime < monster.nextWanderAt) return;
  const angle = Math.random() * Math.PI * 2;
  const reach = .65 + Math.random() * .25;
  const point = { x: home.x + Math.cos(angle) * reach, y: home.y + Math.sin(angle) * reach };
  if (Math.hypot(monster.x - point.x, monster.y - point.y) >= .4 && clearPath(monster, point)) {
    monster.wanderTarget = point;
  } else {
    monster.nextWanderAt = frameTime + 1100 + Math.random() * 1800;
  }
}

function updateMonster(monster, delta) {
  if (!monster.hp) {
    if (frameTime < monster.returnsAt) return true;
    respawnMonster(monster);
  }
  if (!updateCombatStatuses(monster)) return true;

  const home = { x: monster.homeX, y: monster.homeY };
  const type = monster.kind.attackType;
  const { range, sight } = monsterCombat[type];
  const detectionRange = monster.elite && type === "melee" ? eliteMeleeSight : sight;
  const withinTerritory = tileDistance(home, player) <= monsterLeash;
  if (monster.engaged && !withinTerritory) {
    monster.engaged = false;
    monster.strikeAt = 0;
    monster.nextRoute = 0;
    monster.chaseRoute = [];
  }
  if (!monster.engaged && withinTerritory && monster.kind.aggressive
    && tileDistance(monster, player) <= detectionRange && clearPath(monster, player)) {
    engageMonster(monster);
    if (monster.elite) playSfx("elite-alert");
  }
  if (combatImmobilized(monster)) return true;
  // Immobile monsters (nests, eggs, cocoons) never move; they only strike what is already in range.
  const immobile = monster.kind.immobile;

  if (!monster.engaged) {
    if (immobile) return true;
    if (monster.kind.looter && updateLooter(monster, home, delta)) return true;
    if (tileDistance(monster, home) > 1 || Math.hypot(monster.x - home.x, monster.y - home.y) > 1.2) {
      if (frameTime >= monster.nextRoute) {
        monster.nextRoute = frameTime + 500;
        monster.chaseRoute = findRoute(home, monster);
      }
      moveMonster(monster, delta);
    } else {
      wanderMonster(monster, home, delta);
    }
    return true;
  }

  if (!immobile && monster.kind.runAway && monster.hp < monster.maxHp * .5 && fleeMonster(monster, home, delta)) return true;

  if (!canStrike(monster, player, range)) {
    monster.strikeAt = 0;
    if (immobile) return true;
    if (frameTime >= monster.nextRoute) {
      monster.nextRoute = frameTime + 400;
      monster.chaseRoute = findRoute(player, monster, point => canStrike(point, player, range));
    }
    moveMonster(monster, delta);
    return true;
  }

  if (monster.chaseRoute.length) {
    monster.chaseRoute = [];
    monster.nextRoute = 0;
  }
  if (!monster.strikeAt) {
    faceMonster(monster, player.x - monster.x, player.y - monster.y);
    if (frameTime >= monster.nextAttack) {
      monster.strikeAt = frameTime + monsterWindup;
      monster.nextAttack = frameTime + monsterAttackCycle;
    }
    return true;
  }
  if (frameTime < monster.strikeAt) return true;
  monster.strikeAt = 0;
  if (type !== "melee") playSfx("attack-" + type);
  const dodge = attackDodgeChance(progress.baseLevel, progress.stats, monster);
  if (dodge && Math.random() < dodge) {
    playSfx("miss");
    addCombatText(player, translations[language.value].combatMiss, "#e3dfe4");
    return true;
  }
  const curse = hasCombatStatus(monster, "curse") ? 0.8 : 1;
  const damage = Math.round(monster.kind.damage * curse);
  if (!applyCombatDamage(player, damage, damageColors[type], monster)) return false;
  const status = monster.kind.status;
  if (status && Math.random() < monsterStatusChance(status, monster)) applyCombatStatus(player, status);
  return true;
}

function resolvePlayerStrike(strike,baseDamage = strike.damage) {
  if (strike.hitChance < 1 && Math.random() >= strike.hitChance) {
    engageMonster(strike.target);
    playSfx("miss");
    addCombatText(strike.target, translations[language.value].combatMiss, "#e3dfe4");
    return;
  }
  const critical = Math.random() < strike.criticalChance;
  const magic = strike.type === "magic";
  const curse = hasCombatStatus(player, "curse") ? .8 : 1;
  const multiplier = critical ? (magic ? 1.6 : 1.5) : 1;
  const amount = Math.round(baseDamage * multiplier * curse);
  applyCombatDamage(strike.target, amount, damageColors[strike.type], player, critical ? (magic ? "overload" : "critical") : "");
}

function beginnerComboHits(baseDamage,speed) {
  const budget = Math.round(baseDamage*beginnerComboLength/weaponCycle);
  let previous = 0;
  return beginnerComboImpacts.map((time,index) => {
    const cumulative = Math.round(budget*beginnerComboShares[index]);
    const damage = cumulative-previous;
    previous = cumulative;
    return {time:time*speed,damage};
  });
}

function updatePlayerCombo(strike,elapsed) {
  const {target,combo} = strike;
  if (combatImmobilized(player) || target.hp && !canPlayerStrike(player, target, strike)) {
    playerStrike = null;
    return;
  }
  while (target.hp && combo.hits[combo.next]?.time <= elapsed) {
    playSfx("attack-" + strike.type);
    const hit = combo.hits[combo.next++];
    resolvePlayerStrike(strike,hit.damage);
  }
  if (elapsed >= strike.motion.length) playerStrike = null;
}

function updateCombat(delta) {
  updateCombatVisuals();
  // Items the player drops can lie in town too, so ground items tick on every map.
  updateGroundItems();
  if (!updateCombatStatuses(player)) return;
  if (zone === town) {
    updateDummyDps();
  } else {
    for (const monster of zoneCombatTargets()) {
      if (!updateMonster(monster, delta)) return;
    }
  }

  if (playerStrike) {
    const strike = playerStrike;
    const elapsed = frameTime - strike.startedAt;
    if (strike.combo) {
      updatePlayerCombo(strike,elapsed);
      return;
    }
    if (!strike.target.hp) {
      playerStrike = null;
      return;
    }
    if (!strike.released && elapsed >= strike.motion.impact) {
      if (!canPlayerStrike(player, strike.target, strike) || combatImmobilized(player)) {
        playerStrike = null;
        return;
      }
      strike.released = true;
      playSfx("attack-" + strike.type);
    }
    if (strike.released && strike.hitAt === undefined && elapsed >= strike.motion.impact + strike.flight) {
      strike.hitAt = frameTime;
      resolvePlayerStrike(strike);
    }
    if (elapsed >= Math.max(strike.motion.length, strike.motion.impact + strike.flight + 155)) playerStrike = null;
    return;
  }
  if (combatImmobilized(player)) return;
  if (updateItemPickup()) return;
  updateAutoTarget();
  if (!attackTarget) return;
  const monster = attackTarget;
  const dx = monster.x - player.x;
  const dy = monster.y - player.y;
  const weapon = dollWeapon(progress.weapon);
  const attack = jobCombat[progress.job];
  const { type, range, damage } = attack;
  if (!canPlayerStrike(player, monster, attack)) {
    if (frameTime >= nextChase || (type === "melee" && !route.length)) {
      nextChase = frameTime + 400;
      const inRange = point => canPlayerStrike(point, monster, attack);
      const approachPoint = type === "melee" ? (x, y) => meleeApproachPoint(monster, x, y) : null;
      route = findRoute(monster, player, inRange, approachPoint);
      if (!route.length) {
        attackTarget = null;
        if (autoActive) {
          autoUnreachableUntil.set(monster, frameTime + 4000);
          if (lockedTarget === monster || rememberedTarget === monster) unlockTarget(true);
        } else {
          showAction(translations[language.value].lostTarget);
          playSfx("deny");
        }
      }
    }
    return;
  }
  route = [];
  nextChase = 0;
  player.direction = directionFor(dx, dy);
  if (frameTime < nextStrike) return;
  const stats = progress.stats;
  const speed = attackSpeedFactor(stats);
  const starter = wearsStarterDagger(activeCharacter?.look,progress.job,progress.weapon);
  const combo = starter && starterComboTarget === monster;
  const baseMotion = attackMotions[weapon.motion];
  const impact = combo ? beginnerComboImpacts[0] : starter ? starterDaggerThrustImpact : baseMotion.impact;
  const length = combo ? beginnerComboLength : starter ? weaponCycle : baseMotion.length;
  const motion = { ...baseMotion, impact:impact*speed, length:length*speed };
  const baseDamage = attackDamage(progress.baseLevel, stats, type, damage) + equipmentStatsFor(progress.equipment).attack;
  const flight = weapon.projectile ? Math.round(65 + Math.hypot(dx, dy) * 46) : 0;
  const origin = editorialAvatar.usesRig(activeCharacter?.look) && weapon.projectile
    ? editorialAvatar.projectileOrigin(progress.weapon,player.direction,...project(player.x,player.y),rigWorldScale*playerDisplayScale)
    : null;
  playerStrike = {
    target: monster, startedAt: frameTime, direction: player.direction, weapon, motion, flight,
    origin: origin ?? project(player.x, player.y, 30*playerDisplayScale), type, range,
    damage: baseDamage,
    hitChance: attackHitChance(progress.baseLevel, stats, monster), criticalChance: attackCriticalChance(stats),
  };
  if(combo)playerStrike.combo={hits:beginnerComboHits(baseDamage,speed),next:0};
  starterComboTarget = starter ? monster : null;
  nextStrike = frameTime + (combo ? motion.length : weaponCycle*speed);
}

function drawStrikeEffect(strike) {
  const projectile = strike.weapon.projectile;
  if (!projectile || strike.hitAt !== undefined || reduceMotion?.matches) return;
  const travel = (frameTime - strike.startedAt - strike.motion.impact) / strike.flight;
  if (travel < 0) return;
  const [x, groundY] = project(strike.target.x, strike.target.y);
  const { height, hover } = monsterDimensions(strike.target);
  const y = groundY - height * 0.52 - hover;
  const [startX, startY] = strike.origin;
  const toX = startX + (x - startX) * travel;
  const toY = startY + (y - startY) * travel;
  const distance = Math.hypot(x - startX, y - startY) || 1;
  const trail = projectile === "arrow" ? 20 : 13;
  ctx.save();
  ctx.strokeStyle = projectile === "spell" ? damageColors.magic : "#ffe3ae";
  ctx.lineWidth = projectile === "spell" ? 3 : 1.7;
  ctx.beginPath();
  ctx.moveTo(toX - (x - startX) / distance * trail, toY - (y - startY) / distance * trail);
  ctx.lineTo(toX, toY);
  ctx.stroke();
  ctx.restore();
  if (projectile === "spell") ellipse(toX, toY, 4, 3.5, damageColors.magic);
}
