"use strict";

// Items dropped by monsters lie on the field for 30 seconds (docs/combat.md#ไอเท็มบนพื้น).
// - For the first 20 seconds only the owner may pick an item up: the player who dealt more than 90% of the
//   monster's damage. With no such player, or from second 21 on, anyone may.
// - Looter monsters may steal any item from the moment it lands and drop it again when defeated.
// - Drops rarer than 1% glow in their category colour and are announced when picked up.
// - Auto fights first and picks up afterwards, by the mode chosen in Auto Setting.
// Party loot (shared or not) will hook into lootOwner and canPickGroundItem when the party system exists.
const groundItemLife = 30000;
const groundItemOwnerTime = 20000;
const groundItemBlink = 5000;
const groundItemReach = 1;
const pickupDuration = 300;
// Item image on the ground, px (was 22 before the 1.5x enlargement). The rare glow scales with it.
const groundItemSize = 33;
const groundItemScale = groundItemSize / 22;
const lootOwnerShare = .9;
const rareDropRate = 1;
const looterSight = 6;
const autoPickupSight = 10;
const autoPickupKey = "reo-auto-pickup";
const autoPickupModes = ["none", "all", "own"];
const groundItems = [];
const groundItemImages = new Map();
const autoSkippedItems = new WeakSet();
let pickupTarget = null;
let pickupByAuto = false;
// The bend-down action: the item reaches the bag when pickupDuration has passed since startedAt.
let pickupAction = null;
let autoPickupMode = autoPickupModes.includes(localStorage.getItem(autoPickupKey)) ? localStorage.getItem(autoPickupKey) : "own";

// Equipment has no loot picture: its bag icon (without the tier frame) is drawn once onto a canvas,
// which stands in for the image.
function groundItemImage(id) {
  if (!groundItemImages.has(id)) {
    const equipment = getEquipmentItem(id);
    if (equipment) {
      const icon = document.createElement("canvas");
      const source = new Image();
      source.addEventListener("load", () => {
        drawEquipmentIcon(icon, { ...equipment, tier: 0 }, source);
        icon.complete = true;
        icon.naturalWidth = icon.width;
      }, { once: true });
      source.src = equipmentIconSource(equipment);
      groundItemImages.set(id, icon);
    } else {
      const image = new Image();
      image.src = editorialSprites + "loot/" + id + ".png";
      groundItemImages.set(id, image);
    }
  }
  return groundItemImages.get(id);
}

// Rolls each entry of the monster drop table; an entry that drops gives min..max pieces (1 when not set).
function rollDrops(kind) {
  const table = kind.drops ?? (kind.loot ? [{ id: kind.loot, rate: 100 }] : []);
  return table.filter(({ id, rate }) => id && Math.random() * 100 < rate)
    .map(({ id, rate, min = 1, max = min }) => ({ id, count: min + Math.floor(Math.random() * (Math.max(min, max) - min + 1)), rate }));
}

function lootOwner(monster) {
  const total = [...monster.damageBy.values()].reduce((sum, dealt) => sum + dealt, 0);
  for (const [id, dealt] of monster.damageBy) if (total && dealt / total > lootOwnerShare) return id;
  return null;
}

// Stacks land on open spots around the monster so several drops stay clickable.
function dropGroundItems(x, y, stacks, owner = null) {
  const spots = [[0, 0], [.45, .2], [-.3, .4], [.25, -.45], [-.45, -.2], [.55, -.1], [-.1, -.55], [.1, .6]];
  stacks.forEach((stack, index) => {
    if (!stack.id || !stack.count) return;
    const [dx, dy] = spots[index % spots.length];
    const spot = { x: x + dx, y: y + dy };
    const open = walkable(Math.floor(spot.x), Math.floor(spot.y)) && clearPath({ x, y }, spot);
    groundItems.push({
      ...stack, owner, map: zone.id, x: open ? spot.x : x, y: open ? spot.y : y,
      rare: stack.rate !== undefined && stack.rate < rareDropRate,
      droppedAt: frameTime, expiresAt: frameTime + groundItemLife,
    });
  });
}

// An item the player drops from the bag lands beside them with no owner (anyone may pick it up at once)
// and no rare glow, and lies there for the usual groundItemLife.
// It lands one tile beside the player (the first open spot) so the character does not hide it.
function dropPlayerItem(id, count) {
  const spots = [[1, 0], [0, 1], [-1, 0], [0, -1], [.7, .7], [0, 0]];
  const [dx, dy] = spots.find(([dx, dy]) => {
    const spot = { x: player.x + dx, y: player.y + dy };
    return walkable(Math.floor(spot.x), Math.floor(spot.y)) && clearPath(player, spot);
  }) ?? [0, 0];
  dropGroundItems(player.x + dx, player.y + dy, [{ id, count }]);
  groundItems.at(-1).thrown = true;
  playSfx("loot");
}

// Items stay on the map they dropped on; only that map shows them and lets them be picked up.
function zoneGroundItems() {
  return groundItems.filter(item => item.map === zone.id);
}

function removeGroundItem(item) {
  const index = groundItems.indexOf(item);
  if (index >= 0) groundItems.splice(index, 1);
  if (pickupTarget === item) cancelPickup();
}

function clearGroundItems() {
  groundItems.length = 0;
  cancelPickup();
}

function cancelPickup() {
  if (!pickupTarget) return;
  pickupTarget = null;
  pickupByAuto = false;
  pickupAction = null;
  route = [];
  marker = null;
}

function ownsGroundItem(item) {
  return item.owner === activeCharacter?.id;
}

function canPickGroundItem(item) {
  return !item.owner || ownsGroundItem(item) || frameTime - item.droppedAt >= groundItemOwnerTime;
}

function withinPickupReach(item, from = player) {
  return tileDistance(from, item) <= groundItemReach && Math.hypot(from.x - item.x, from.y - item.y) <= 1.6;
}

function formatDropRate(rate) {
  return +rate.toFixed(rate < .01 ? 4 : rate < 1 ? 3 : 2) + "%";
}

function announceRareDrop(item) {
  const strings = translations[language.value];
  const text = () => translations[language.value].rareDropAnnounce
    .replace("{name}", activeCharacter.name)
    .replace("{item}", translations[language.value][item.id] ?? item.id)
    .replace("{rate}", formatDropRate(item.rate));
  postChat("system", text);
  const banner = document.querySelector("#server-announcement");
  banner.textContent = strings.rareDropAnnounce
    .replace("{name}", activeCharacter.name).replace("{item}", strings[item.id] ?? item.id).replace("{rate}", formatDropRate(item.rate));
  banner.hidden = false;
  banner.classList.remove("is-showing");
  void banner.offsetWidth;
  banner.classList.add("is-showing");
  clearTimeout(announceRareDrop.timer);
  announceRareDrop.timer = setTimeout(() => { banner.hidden = true; }, 6500);
}

function collectGroundItem(item) {
  if (!bagAdd(progress, item.id, item.count)) {
    showAction(translations[language.value].bagFull);
    playSfx("deny");
    return;
  }
  removeGroundItem(item);
  playSfx("pickup");
  postItemPickup(item.id, item.count);
  if (item.rare) announceRareDrop(item);
  paintProgress();
  saveCurrentPosition();
}

// Walk to the nearest cell touching the item; the pickup happens in updateItemPickup.
function startPickup(item, byAuto = false) {
  if (!bagCanAdd(progress, item.id, item.count)) {
    if (byAuto) autoSkippedItems.add(item);
    else {
      showAction(translations[language.value].bagFull);
      playSfx("deny");
    }
    return false;
  }
  if (!canPickGroundItem(item)) {
    if (!byAuto) {
      const seconds = Math.ceil((item.droppedAt + groundItemOwnerTime - frameTime) / 1000);
      showAction(translations[language.value].lootNotYours.replace("{n}", seconds));
    }
    return false;
  }
  pickupTarget = item;
  pickupByAuto = byAuto;
  if (withinPickupReach(item)) {
    route = [];
    marker = null;
    return true;
  }
  route = findRoute(item, player, point => withinPickupReach(item, point));
  marker = route.at(-1) ?? null;
  if (route.length) return true;
  if (byAuto) autoSkippedItems.add(item);
  pickupTarget = null;
  pickupByAuto = false;
  return false;
}

function nearestGroundItem(from, accept = () => true) {
  let nearest = null;
  let nearestDistance = Infinity;
  for (const item of zoneGroundItems()) {
    if (!accept(item)) continue;
    const distance = Math.hypot(item.x - from.x, item.y - from.y);
    if (distance < nearestDistance) {
      nearest = item;
      nearestDistance = distance;
    }
  }
  return nearest;
}

function monsterFighting() {
  return zoneCombatTargets().some(monster => monster.hp && monster.engaged);
}

function autoWantsItem(item) {
  if (autoSkippedItems.has(item) || Math.hypot(item.x - player.x, item.y - player.y) > autoPickupSight) return false;
  return autoPickupMode === "own" ? ownsGroundItem(item) : autoPickupMode === "all" && canPickGroundItem(item);
}

// Returns true while the player is busy picking something up, so combat waits.
// With Auto on, fighting always comes first: pickup waits while any monster fights the player and stops
// the moment one attacks; a target Auto picked but has not reached yet does not count as a fight.
function updateItemPickup() {
  if (pickupTarget && pickupByAuto && (!autoActive || monsterFighting())) cancelPickup();
  if (!pickupTarget && autoActive && !playerStrike && autoPickupMode !== "none"
    && !attackTarget?.engaged && !monsterFighting()) {
    const item = nearestGroundItem(player, autoWantsItem);
    if (item) {
      clearCombatTarget();
      startPickup(item, true);
    }
  }
  if (!pickupTarget) return false;
  if (!canPickGroundItem(pickupTarget)) {
    cancelPickup();
    return false;
  }
  if (pickupAction?.item === pickupTarget) {
    if (frameTime - pickupAction.startedAt < pickupDuration) return true;
    const item = pickupTarget;
    pickupTarget = null;
    pickupByAuto = false;
    pickupAction = null;
    collectGroundItem(item);
    return false;
  }
  if (withinPickupReach(pickupTarget)) {
    route = [];
    marker = null;
    const dx = pickupTarget.x - player.x, dy = pickupTarget.y - player.y;
    if (Math.hypot(dx, dy) > .05) player.direction = directionFor(dx, dy);
    pickupAction = { item: pickupTarget, startedAt: frameTime };
    return true;
  }
  if (!route.length && !startPickup(pickupTarget, pickupByAuto)) return false;
  return true;
}

function updateGroundItems() {
  for (const item of [...groundItems]) if (frameTime >= item.expiresAt) removeGroundItem(item);
}

function groundItemAt(screenX, screenY) {
  let found = null;
  for (const item of zoneGroundItems()) {
    const [x, y] = project(item.x, item.y);
    if (Math.abs(screenX - x) <= groundItemSize / 2 + 4 && screenY >= y - groundItemSize - 6 && screenY <= y + 6) found = item;
  }
  return found;
}

// Rare drop glow (แบบ 4 จัดเต็ม): a burst when it lands, then a light pillar, a turning rune ring,
// rotating rays and rising sparkles. The colour follows the item category.
const rareGlowColors = {
  usable: ["#5fd16a", "#d9ffc8"],
  equipment: ["#ffc93a", "#fff1a8"],
  artifact: ["#b77cff", "#f0dcff"],
  card: ["#b77cff", "#f0dcff"],
  etc: ["#4fb4ff", "#d6f0ff"],
};
const rareBurstTime = 1200;

// The category comes from the Item DB (items.js); base equipment comes from the equipment catalog.
function groundItemCategory(item) {
  const category = itemDbById.get(item.id)?.category;
  if (category in rareGlowColors) return category;
  return typeof equipmentItemCatalog !== "undefined" && equipmentItemCatalog.has(item.id) ? "equipment" : "etc";
}

function rareSpark(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.lineTo(x + r * .28, y - r * .28);
  ctx.lineTo(x + r, y);
  ctx.lineTo(x + r * .28, y + r * .28);
  ctx.lineTo(x, y + r);
  ctx.lineTo(x - r * .28, y + r * .28);
  ctx.lineTo(x - r, y);
  ctx.lineTo(x - r * .28, y - r * .28);
  ctx.closePath();
  ctx.fill();
}

// Drawn under the item: pillar, ring and rays.
function drawRareGlowBack(item, x, y, strength) {
  const still = reduceMotion?.matches;
  const t = still ? 0 : frameTime / 1000;
  const [main, light] = rareGlowColors[groundItemCategory(item)];
  const k = groundItemScale;
  const center = y - 12 * k;
  ctx.save();
  // Light pillar
  const width = 9 + (still ? 0 : Math.sin(t * 4) * 1.6);
  const beam = ctx.createLinearGradient(0, y - 120, 0, y);
  beam.addColorStop(0, main + "00");
  beam.addColorStop(1, main + "88");
  ctx.globalAlpha = strength * .8;
  ctx.fillStyle = beam;
  ctx.fillRect(x - width, y - 120, width * 2, 120);
  ctx.fillStyle = light + "aa";
  ctx.fillRect(x - 1.5, y - 120, 3, 120);
  // Rune ring on the ground with a ripple
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = main;
  ctx.beginPath();
  ctx.ellipse(x, y, 21 * k, 8 * k, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = light;
  ctx.beginPath();
  ctx.ellipse(x, y, 16.5 * k, 6.2 * k, 0, 0, Math.PI * 2);
  ctx.stroke();
  for (let index = 0; index < 12; index++) {
    const angle = t * 1.2 + index * Math.PI / 6;
    ctx.fillStyle = index % 2 ? main : light;
    ctx.fillRect(x + Math.cos(angle) * 19 * k - 1.2, y + Math.sin(angle) * 7.1 * k - .9, 2.4, 1.8);
  }
  if (!still) {
    const ripple = (t * .8) % 1;
    ctx.globalAlpha = strength * .8 * (1 - ripple);
    ctx.strokeStyle = main;
    ctx.beginPath();
    ctx.ellipse(x, y, (21 + ripple * 16) * k, (8 + ripple * 6) * k, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Rays turning behind the item
  ctx.globalAlpha = strength * .7;
  ctx.translate(x, center);
  ctx.rotate(t * .7);
  ctx.fillStyle = main + "59";
  for (let index = 0; index < 12; index++) {
    ctx.rotate(Math.PI / 6);
    const reach = (25 + (still ? 0 : Math.sin(t * 3 + index) * 4)) * k;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-2.8 * k, -reach);
    ctx.lineTo(2.8 * k, -reach);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  ellipse(x, center, 11 * k, 11 * k, light + "55");
}

// Drawn over the item: rising sparkles, twinkles and the landing burst.
function drawRareGlowFront(item, x, y, strength) {
  if (reduceMotion?.matches) return;
  const t = frameTime / 1000;
  const [main, light] = rareGlowColors[groundItemCategory(item)];
  const k = groundItemScale;
  const center = y - 12 * k;
  ctx.save();
  for (let index = 0; index < 6; index++) {
    const rise = (t * .6 + index / 6) % 1;
    ctx.globalAlpha = strength * (1 - rise);
    rareSpark(x + Math.sin(index * 2.1 + t * 2) * 7 * k, y - rise * 110, 1.8, light);
  }
  for (let index = 0; index < 5; index++) {
    const twinkle = Math.max(0, Math.sin(t * 3 + index * 1.7));
    const angle = index * 1.26;
    ctx.globalAlpha = strength * twinkle;
    rareSpark(x + Math.cos(angle) * 22 * k, center + Math.sin(angle) * 16 * k, 2 + twinkle * 1.8, "#fffbe8");
  }
  const age = frameTime - item.droppedAt;
  if (age < rareBurstTime) {
    const burst = age / rareBurstTime;
    for (let index = 0; index < 16; index++) {
      const angle = index * Math.PI / 8;
      const reach = (6 + burst * 40) * k;
      ctx.globalAlpha = 1 - burst;
      rareSpark(x + Math.cos(angle) * reach, center + Math.sin(angle) * reach * .8 - burst * 12, 2.4, index % 2 ? main : light);
    }
    ctx.globalAlpha = .6 * (1 - burst);
    ellipse(x, center, 22 * k * (1 - burst) + 2, 22 * k * (1 - burst) + 2, "#fffbe6");
  }
  ctx.restore();
}

function groundItemVisuals(view) {
  return zoneGroundItems().filter(item => inView(view, ...project(item.x, item.y), item.rare ? 130 : 40)).map(item => ({
    depth: item.x + item.y - .3,
    draw() {
      const [x, y] = project(item.x, item.y);
      const left = item.expiresAt - frameTime;
      const blinking = left < groundItemBlink && !reduceMotion?.matches && Math.floor(frameTime / 180) % 2;
      const landing = reduceMotion?.matches ? 0 : Math.max(0, 1 - (frameTime - item.droppedAt) / 260);
      ctx.globalAlpha = blinking ? .35 : 1;
      ellipse(x, y, 15, 6, "#2b231a33");
      const rareStrength = left < groundItemBlink ? .45 : 1;
      if (item.rare) drawRareGlowBack(item, x, y, rareStrength);
      if (item === pickupTarget) ellipse(x, y, 21, 9, "#ffe1a988");
      const image = groundItemImage(item.id);
      const size = groundItemSize;
      const top = y - size - 2 - Math.sin(landing * Math.PI) * 14;
      if (image.complete && image.naturalWidth) ctx.drawImage(image, x - size / 2, top, size, size);
      else ellipse(x, y - 12, 9, 9, "#d8b46a");
      if (item.rare) drawRareGlowFront(item, x, y, rareStrength);
      if (item.count > 1) {
        ctx.font = "700 10px " + gameFont;
        ctx.fillStyle = "#fff8e4";
        ctx.strokeStyle = "#3b2c1d";
        ctx.lineWidth = 3;
        ctx.textAlign = "left";
        ctx.strokeText("×" + item.count, x + 9, y - 2);
        ctx.fillText("×" + item.count, x + 9, y - 2);
      }
      // Name under the item, in the glow colour for rare drops.
      ctx.font = "700 10px " + gameFont;
      ctx.lineJoin = "round";
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#3b2c1d";
      ctx.fillStyle = item.rare ? rareGlowColors[groundItemCategory(item)][1] : "#fff8e4";
      ctx.textAlign = "center";
      const name = bagItemName(item.id);
      ctx.strokeText(name, x, y + 14);
      ctx.fillText(name, x, y + 14);
      ctx.globalAlpha = 1;
    },
  }));
}

// Looter: an idle monster rushes to an item it can see inside its territory and keeps it until it is defeated.
function updateLooter(monster, home, delta) {
  if (frameTime < (monster.nextLootSearch ?? 0)) return false;
  const visible = item => tileDistance(monster, item) <= looterSight && tileDistance(home, item) <= monsterLeash && clearPath(monster, item);
  if (!groundItems.includes(monster.lootTarget) || !visible(monster.lootTarget)) monster.lootTarget = nearestGroundItem(monster, visible);
  const item = monster.lootTarget;
  if (!item) return false;
  if (Math.hypot(monster.x - item.x, monster.y - item.y) <= .6) {
    removeGroundItem(item);
    monster.stolen.push({ id: item.id, count: item.count, rate: item.rate });
    monster.lootTarget = null;
    monster.chaseRoute = [];
    addCombatText(monster, translations[language.value].combatSteal, "#ffe08a");
    playSfx("loot");
    return true;
  }
  if (frameTime >= monster.nextRoute || !monster.chaseRoute.length) {
    monster.nextRoute = frameTime + 400;
    monster.chaseRoute = findRoute(item, monster);
    if (!monster.chaseRoute.length) {
      monster.lootTarget = null;
      monster.nextLootSearch = frameTime + 2000;
      return false;
    }
  }
  monster.wanderTarget = null;
  moveMonster(monster, delta);
  return true;
}

function setAutoPickupMode(value) {
  autoPickupMode = autoPickupModes.includes(value) ? value : "own";
  localStorage.setItem(autoPickupKey, autoPickupMode);
  for (const input of document.querySelectorAll('[name="auto-pickup"]')) input.checked = input.value === autoPickupMode;
}

function setupAutoPickupSetting() {
  for (const input of document.querySelectorAll('[name="auto-pickup"]')) {
    input.checked = input.value === autoPickupMode;
    input.addEventListener("change", () => setAutoPickupMode(input.value));
  }
}

// Grab cursor over ground items: a cream glove that opens and closes, with a gold sparkle when it grabs.
const grabCursorFrames = [false, true].map(closed => {
  const fill = "#fff5dc";
  const line = "#3b2c1d";
  const part = (x, y, width, height, extra = "") =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="1.8" fill="${fill}" stroke="${line}" stroke-width="1.6"${extra}/>`;
  const fingers = closed
    ? [6.5, 10, 13.5, 17].map(x => part(x, 11, 3.6, 5.5)).join("")
    : [[6.5, 4, 12], [10, 2, 14], [13.5, 3, 13], [17, 5.5, 11]].map(([x, y, height]) => part(x, y, 3.6, height)).join("");
  const thumb = closed ? part(3.5, 15, 6, 3.6) : part(1.5, 12, 6.5, 3.6, ' transform="rotate(-30 4.75 13.8)"');
  const palm = `<rect x="6" y="${closed ? 13 : 11}" width="15" height="${closed ? 11 : 13}" rx="4" fill="${fill}" stroke="${line}" stroke-width="1.6"/>`;
  const cuff = `<rect x="7" y="24" width="13" height="5" rx="1.5" fill="#c98d4f" stroke="${line}" stroke-width="1.6"/>`;
  const spark = closed ? '<path d="M25 4l1 2.4 2.4 1-2.4 1L25 11l-1-2.6-2.4-1 2.4-1z" fill="#ffd84a" stroke="#8a5a12" stroke-width=".8"/>' : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">${fingers}${palm}${thumb}${cuff}${spark}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 12 12, pointer`;
});
const grabCursorSequence = [0, 1, 1, 0];
let grabCursorTimer = null;
let grabCursorStep = 0;

function setGrabCursor(active) {
  if (active === Boolean(grabCursorTimer)) return;
  if (!active) {
    clearInterval(grabCursorTimer);
    grabCursorTimer = null;
    canvas.style.cursor = "";
    return;
  }
  grabCursorStep = 0;
  canvas.style.cursor = grabCursorFrames[0];
  grabCursorTimer = setInterval(() => {
    grabCursorStep = (grabCursorStep + 1) % grabCursorSequence.length;
    canvas.style.cursor = grabCursorFrames[grabCursorSequence[grabCursorStep]];
  }, reduceMotion?.matches ? 100000 : 190);
}
