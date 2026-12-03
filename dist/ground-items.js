"use strict";

// Items dropped by monsters lie on the field for 30 seconds (docs/combat.md#ไอเท็มบนพื้น).
// - For the first 20 seconds only the owner may pick an item up: the player who dealt more than 90% of the
//   monster's damage. With no such player, or from second 21 on, anyone may.
// - Looter monsters may steal any item from the moment it lands and drop it again when defeated.
// - Drops rarer than 1% glow gold and are announced when picked up.
// - Auto fights first and picks up afterwards, by the mode chosen in Auto Setting.
// Party loot (shared or not) will hook into lootOwner and canPickGroundItem when the party system exists.
const groundItemLife = 30000;
const groundItemOwnerTime = 20000;
const groundItemBlink = 5000;
const groundItemReach = 1;
const pickupDuration = 300;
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

function groundItemImage(id) {
  if (!groundItemImages.has(id)) {
    const image = new Image();
    image.src = editorialSprites + "loot/" + id + ".png";
    groundItemImages.set(id, image);
  }
  return groundItemImages.get(id);
}

// Rolls each entry of the species drop table; Elite drops two of each item that drops.
function rollDrops(kind, elite) {
  const table = kind.drops ?? (kind.loot ? [{ id: kind.loot, rate: 100 }] : []);
  return table.filter(({ id, rate }) => id && Math.random() * 100 < rate)
    .map(({ id, rate }) => ({ id, count: elite ? 2 : 1, rate }));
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
      ...stack, owner, x: open ? spot.x : x, y: open ? spot.y : y,
      rare: stack.rate !== undefined && stack.rate < rareDropRate,
      droppedAt: frameTime, expiresAt: frameTime + groundItemLife,
    });
  });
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
  removeGroundItem(item);
  progress.items[item.id] = (Number(progress.items[item.id]) || 0) + item.count;
  playSfx("pickup");
  postItemPickup(item.id, item.count);
  if (item.rare) announceRareDrop(item);
  paintProgress();
  saveCurrentPosition();
}

// Walk to the nearest cell touching the item; the pickup happens in updateItemPickup.
function startPickup(item, byAuto = false) {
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
  for (const item of groundItems) {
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
  return fieldMonsters.some(monster => monster.hp && monster.engaged);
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
  for (const item of groundItems) {
    const [x, y] = project(item.x, item.y);
    if (Math.abs(screenX - x) <= 15 && screenY >= y - 26 && screenY <= y + 6) found = item;
  }
  return found;
}

function drawRareGlow(x, y) {
  const turn = reduceMotion?.matches ? 0 : frameTime / 900;
  ellipse(x, y - 11, 17, 15, "#ffd84a2e");
  for (let index = 0; index < 6; index++) {
    const angle = turn + index * Math.PI / 3;
    const size = 1.6 + (index % 2) * 1.1;
    ctx.fillStyle = index % 2 ? "#fff1a8" : "#ffc93a";
    ctx.beginPath();
    ctx.arc(x + Math.cos(angle) * 15, y - 11 + Math.sin(angle) * 8, size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function groundItemVisuals(view) {
  return groundItems.filter(item => inView(view, ...project(item.x, item.y), 40)).map(item => ({
    depth: item.x + item.y - .3,
    draw() {
      const [x, y] = project(item.x, item.y);
      const left = item.expiresAt - frameTime;
      const blinking = left < groundItemBlink && !reduceMotion?.matches && Math.floor(frameTime / 180) % 2;
      const landing = reduceMotion?.matches ? 0 : Math.max(0, 1 - (frameTime - item.droppedAt) / 260);
      ctx.globalAlpha = blinking ? .35 : 1;
      ellipse(x, y, 10, 4, "#2b231a33");
      if (item.rare) drawRareGlow(x, y);
      if (item === pickupTarget) ellipse(x, y, 14, 6, "#ffe1a988");
      const image = groundItemImage(item.id);
      const size = 22;
      const top = y - size - 2 - Math.sin(landing * Math.PI) * 14;
      if (image.complete && image.naturalWidth) ctx.drawImage(image, x - size / 2, top, size, size);
      else ellipse(x, y - 8, 6, 6, "#d8b46a");
      if (item.count > 1) {
        ctx.font = "700 10px " + gameFont;
        ctx.fillStyle = "#fff8e4";
        ctx.strokeStyle = "#3b2c1d";
        ctx.lineWidth = 3;
        ctx.textAlign = "left";
        ctx.strokeText("×" + item.count, x + 6, y - 2);
        ctx.fillText("×" + item.count, x + 6, y - 2);
      }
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
