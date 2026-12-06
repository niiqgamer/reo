"use strict";

const statForm = document.querySelector("#stat-form");
const statRows = new Map();
let statDraft = null;

function clearStatDraft() {
  statDraft = null;
}

function paintStatPanel() {
  if (!activeCharacter) return;
  const strings = translations[language.value];
  const stats = statDraft ?? progress.stats;
  const remaining = statBudget(progress.baseLevel) - statPointsSpent(stats);
  const percent = value => (value * 100).toFixed(1).replace(/\.0$/, "") + "%";
  const job = jobCombat[progress.job];
  const equipment = equipmentStatsFor(progress.equipment);
  const { defense, magicDefense } = defensesFor(progress, equipment);
  document.querySelector("#stat-points").textContent = remaining;
  const preview = document.querySelector("#stat-combat-preview");
  preview.replaceChildren(...[
    `${strings.previewStats} · ${job.type === "magic" ? "MATK" : "ATK"} ${attackDamage(progress.baseLevel, stats, job.type, job.damage) + equipment.attack}`,
    `HP ${maximumHpFor(progress, stats)} · SP ${maxSpFor(progress, stats)}`,
    `DEF ${formatDefense(defense)} · MDEF ${formatDefense(magicDefense)}`,
    `ASPD ${(weaponCycle * attackSpeedFactor(stats) / 1000).toFixed(2)}s · HIT ${hitRating(progress.baseLevel, stats)}`,
    `FLEE ${fleeRating(progress.baseLevel, stats)} · CRIT ${percent(attackCriticalChance(stats))}`,
  ].map(value => {
    const line = document.createElement("span");
    line.textContent = value;
    return line;
  }));
  for (const [key, row] of statRows) {
    const value = stats[key];
    const cost = statRaiseCost(value);
    const stat = key.toUpperCase();
    row.value.textContent = value;
    row.cost.textContent = value === maxPrimaryStat ? "MAX" : strings.statCost.replace("{points}", cost);
    row.minus.disabled = value <= progress.stats[key];
    row.plus.disabled = value >= maxPrimaryStat || remaining < cost;
    row.minus.setAttribute("aria-label", strings.decreaseStat.replace("{stat}", stat));
    row.plus.setAttribute("aria-label", strings.increaseStat.replace("{stat}", stat));
  }
  const changed = primaryStats.some(key => stats[key] !== progress.stats[key]);
  statForm.querySelector('[type="submit"]').disabled = !changed;
  statForm.querySelector('[type="reset"]').disabled = !changed;
}

function changeStatDraft(key, change) {
  if (!activeCharacter || sceneLoading) return;
  const stats = statDraft ?? { ...progress.stats };
  const value = stats[key] + change;
  if (value < progress.stats[key] || value > maxPrimaryStat) return;
  const candidate = { ...stats, [key]: value };
  if (statPointsSpent(candidate) > statBudget(progress.baseLevel)) return;
  statDraft = candidate;
  paintStatPanel();
}

function setupStats() {
  const container = document.querySelector("#stat-rows");
  for (const key of primaryStats) {
    const row = document.createElement("div");
    const name = document.createElement("strong");
    const value = document.createElement("span");
    const cost = document.createElement("small");
    const minus = document.createElement("button");
    const plus = document.createElement("button");
    name.textContent = key.toUpperCase();
    minus.type = plus.type = "button";
    minus.textContent = "−";
    plus.textContent = "+";
    minus.addEventListener("click", () => changeStatDraft(key, -1));
    plus.addEventListener("click", () => changeStatDraft(key, 1));
    row.append(name, value, cost, minus, plus);
    container.append(row);
    statRows.set(key, { value, cost, minus, plus });
  }
  statForm.addEventListener("reset", event => {
    event.preventDefault();
    clearStatDraft();
    paintStatPanel();
  });
  statForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!activeCharacter || sceneLoading || !statDraft) return;
    if (statPointsSpent(statDraft) > statBudget(progress.baseLevel)) return;
    progress.stats = statDraft;
    playSfx("confirm");
    clearStatDraft();
    paintProgress();
    saveCurrentPosition();
  });
}
