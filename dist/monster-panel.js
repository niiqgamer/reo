"use strict";

// Monster HP panel and Tab target lock. See docs/monster-panel.md.
// Loaded before game.js: top-level code must not touch game.js globals; functions may use them at run time.
const monsterPanelText = {
  th: { lockHint: "Tab เลือกเป้า", elementNeutral: "ไร้ธาตุ", elementFire: "ไฟ", elementWater: "น้ำ", elementEarth: "ดิน", elementWind: "ลม", elementPoison: "พิษ", elementDark: "มืด", elementHoly: "ศักดิ์สิทธิ์", elementGhost: "วิญญาณ", monsterPanel: "เลือดมอนสเตอร์" },
  en: { lockHint: "Tab to target", elementNeutral: "Neutral", elementFire: "Fire", elementWater: "Water", elementEarth: "Earth", elementWind: "Wind", elementPoison: "Poison", elementDark: "Dark", elementHoly: "Holy", elementGhost: "Ghost", monsterPanel: "Monster HP" },
  ja: { lockHint: "Tabでターゲット", elementNeutral: "無", elementFire: "火", elementWater: "水", elementEarth: "地", elementWind: "風", elementPoison: "毒", elementDark: "闇", elementHoly: "聖", elementGhost: "念", monsterPanel: "モンスターHP" },
};

const monsterPanelMemory = 5000;
const monsterPanelRange = 14;
const lockRange = 12;
const monsterPanel = document.querySelector("#monster-panel");
const monsterPanelParts = {
  tag: monsterPanel.querySelector(".mob-tag"),
  name: monsterPanel.querySelector(".mob-name"),
  level: monsterPanel.querySelector(".mob-level"),
  element: monsterPanel.querySelector(".mob-element"),
  elementIcon: monsterPanel.querySelector(".mob-element img"),
  elementName: monsterPanel.querySelector(".mob-element span"),
  statuses: monsterPanel.querySelector(".mob-statuses"),
  bar: monsterPanel.querySelector(".mob-hp"),
  fill: monsterPanel.querySelector(".mob-fill"),
  trail: monsterPanel.querySelector(".mob-trail"),
  value: monsterPanel.querySelector(".mob-value"),
  damage: monsterPanel.querySelector(".mob-damage"),
};
const elementTints = {
  Neutral: "#8b8f9c", Fire: "#d65a32", Water: "#2f8fc0", Earth: "#a86d33", Wind: "#3d9e72",
  Poison: "#8b4fbf", Dark: "#5a4bb0", Holy: "#b98a1c", Ghost: "#6f6ccc",
};
let lockedTarget = null;
let rememberedTarget = null;
let rememberedAt = -Infinity;
let panelMonster = null;
let panelPrevious = 0;
let panelTrail = 1;
let panelHold = 0;
let panelHits = 0;
let panelStatusKey = "";

function lockTarget(monster) {
  if (lockedTarget !== monster) playSfx("lock");
  lockedTarget = monster;
  rememberedTarget = monster;
  rememberedAt = frameTime;
}

function unlockTarget(forget = false) {
  if (lockedTarget && !forget) {
    playSfx("ui");
    rememberedTarget = lockedTarget;
    rememberedAt = frameTime;
  }
  if (forget) rememberedTarget = null;
  lockedTarget = null;
}

// Tab picks the nearest living monster; pressing again steps to the next nearest, Shift+Tab steps back.
function cycleTarget(back = false) {
  const near = zoneCombatTargets()
    .filter(monster => monster.hp && Math.hypot(monster.x - player.x, monster.y - player.y) <= lockRange)
    .sort((a, b) => Math.hypot(a.x - player.x, a.y - player.y) - Math.hypot(b.x - player.x, b.y - player.y));
  if (!near.length) return;
  const index = near.indexOf(lockedTarget);
  lockTarget(index < 0 ? near[back ? near.length - 1 : 0] : near[(index + (back ? near.length - 1 : 1)) % near.length]);
}

function shownMonster() {
  const alive = monster => monster?.hp > 0;
  if (alive(attackTarget)) return attackTarget;
  if (alive(lockedTarget)) return lockedTarget;
  if (alive(rememberedTarget) && frameTime - rememberedAt < monsterPanelMemory) return rememberedTarget;
  let best = null;
  let bestDistance = monsterPanelRange;
  for (const monster of zoneCombatTargets()) {
    if (!monster.hp || !monster.engaged) continue;
    const distance = Math.hypot(monster.x - player.x, monster.y - player.y);
    if (distance < bestDistance) {
      best = monster;
      bestDistance = distance;
    }
  }
  return best;
}

function labelMonsterPanel(monster) {
  const strings = translations[language.value];
  const dummy = monster === trainingDummy;
  monsterPanelParts.element.hidden = dummy;
  monsterPanelParts.level.hidden = dummy;
  const element = monster.kind.element ?? "Neutral";
  monsterPanelParts.tag.textContent = monster.elite ? "★ Elite" : "";
  monsterPanelParts.name.textContent = strings[monster.kind.id] ?? monster.kind.name ?? monster.kind.id;
  if (!dummy) {
    monsterPanelParts.level.textContent = "Lv " + monster.kind.level;
    monsterPanelParts.elementName.textContent = strings["element" + element] ?? element;
    monsterPanelParts.elementIcon.src = `sprites/elements/Element_${element}.webp`;
    monsterPanelParts.element.style.setProperty("--tint", elementTints[element] ?? elementTints.Neutral);
  }
  monsterPanel.classList.toggle("is-elite", monster.elite);
  panelStatusKey = "";
}

function addPanelDamage(amount, percent) {
  const number = document.createElement("span");
  number.className = "mob-hit";
  number.textContent = "-" + combatNumberFormat.format(amount);
  number.style.left = Math.max(6, Math.min(94, percent * 100)) + "%";
  number.style.setProperty("--shift", ((panelHits++ % 3) - 1) * 14 + "px");
  monsterPanelParts.damage.append(number);
  setTimeout(() => number.remove(), 950);
  while (monsterPanelParts.damage.children.length > 5) monsterPanelParts.damage.firstElementChild.remove();
}

function renderPanelStatuses(monster) {
  const locale = language.value === "th" ? 0 : language.value === "ja" ? 2 : 1;
  const active = [...monster.statuses].filter(([, status]) => status.endsAt > frameTime);
  const key = active.map(([id, status]) => id + Math.ceil((status.endsAt - frameTime) / 1000)).join("|") + locale;
  if (key === panelStatusKey) return;
  panelStatusKey = key;
  monsterPanelParts.statuses.replaceChildren(...active.map(([id, status]) => {
    const effect = combatStatuses[id];
    const chip = document.createElement("span");
    chip.style.setProperty("--tint", effect?.color ?? "#e3dfe4");
    chip.textContent = `${effect?.names[locale] ?? id} ${Math.ceil((status.endsAt - frameTime) / 1000)}s`;
    return chip;
  }));
}

function updateMonsterPanel(delta) {
  const monster = shownMonster();
  if (!monster) {
    if (panelMonster) {
      panelMonster = null;
      monsterPanel.hidden = true;
      placeChat();
    }
    return;
  }
  if (monster !== panelMonster) {
    panelMonster = monster;
    panelPrevious = monster.hp;
    panelTrail = monster.hp / monster.maxHp;
    panelHold = 0;
    monsterPanelParts.damage.replaceChildren();
    labelMonsterPanel(monster);
    monsterPanel.hidden = false;
    placeMonsterPanel();
    placeChat();
  }
  const percent = Math.max(0, Math.min(1, monster.hp / monster.maxHp));
  if (monster.hp < panelPrevious - .4) {
    addPanelDamage(Math.round(panelPrevious - monster.hp), percent);
    panelHold = .4;
    monsterPanel.classList.remove("is-hit");
    void monsterPanel.offsetWidth;
    monsterPanel.classList.add("is-hit");
  }
  if (monster.hp > panelPrevious) panelTrail = percent;
  panelPrevious = monster.hp;
  if (panelHold > 0) panelHold -= delta;
  else panelTrail = Math.max(percent, panelTrail - delta * .7);
  monsterPanelParts.fill.style.width = (percent * 100).toFixed(1) + "%";
  monsterPanelParts.trail.style.width = (panelTrail * 100).toFixed(1) + "%";
  const value = `${combatNumberFormat.format(Math.ceil(monster.hp))} / ${combatNumberFormat.format(monster.maxHp)}`;
  if (monsterPanelParts.value.textContent !== value) monsterPanelParts.value.textContent = value;
  renderPanelStatuses(monster);
}

// Top centre in landscape, above the hotkey bar in portrait; drops below the Character Card or minimap if they overlap.
function placeMonsterPanel() {
  const area = document.querySelector("#game");
  if (area.hidden || monsterPanel.hidden) return;
  monsterPanel.style.removeProperty("--mob-top");
  monsterPanel.style.removeProperty("--mob-bottom");
  const box = area.getBoundingClientRect();
  if (area.dataset.layout === "portrait") {
    const bar = document.querySelector(".bottom").getBoundingClientRect();
    monsterPanel.style.setProperty("--mob-bottom", Math.ceil(box.bottom - bar.top + 8) + "px");
    return;
  }
  const panel = monsterPanel.getBoundingClientRect();
  let top = panel.top;
  for (const selector of [".player-hud", ".minimap"]) {
    const other = document.querySelector(selector).getBoundingClientRect();
    if (panel.left < other.right && panel.right > other.left && top < other.bottom && top + panel.height > other.top) top = other.bottom + 8;
  }
  if (top !== panel.top) monsterPanel.style.setProperty("--mob-top", Math.ceil(top - box.top) + "px");
}

function drawLockRing(monster, x, y, width) {
  ctx.save();
  ctx.setLineDash([6, 4]);
  ctx.lineDashOffset = reduceMotion?.matches ? 0 : -frameTime / 50;
  drawGroundRing(x, y + 2, width * .42, width * .16, "#ffdf8a", 2);
  ctx.restore();
}

new ResizeObserver(() => { placeMonsterPanel(); placeChat(); }).observe(document.querySelector("#game"));
