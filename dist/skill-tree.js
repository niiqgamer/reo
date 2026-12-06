"use strict";

const skillTrees = { beginner: beginnerSkills };
const skillJobTabs = document.querySelector("#skill-job-tabs");
const skillJobTree = document.querySelector("#skill-job-tree");
const skillTreePoints = document.querySelector("#skill-tree-points");
const skillTreeLayout = document.querySelector("#skill-tree-layout");
const skillTreeNodes = document.querySelector("#skill-tree-nodes");
const skillTreeLinks = document.querySelector("#skill-tree-links");
const skillTreeEmpty = document.querySelector("#skill-tree-empty");
const skillDetail = document.querySelector("#skill-detail");
const skillDetailEmpty = document.querySelector("#skill-detail-empty");
const skillDetailContent = document.querySelector("#skill-detail-content");
const skillDetailName = document.querySelector("#skill-detail-name");
const skillDetailCopy = document.querySelector("#skill-detail-copy");
const learnTreeSkill = document.querySelector("#learn-tree-skill");
const castTreeSkill = document.querySelector("#cast-tree-skill");
const skillTooltip = document.querySelector("#skill-tooltip");
const skillTabsByJob = new Map();
const skillNodesById = new Map();
let skillTreeJob;
let selectedTreeSkill;
let tooltipSkillNode;
let tooltipTimer;

function skillTreeRows(skills) {
  const depths = new Map();
  const rows = [];
  let pending = Object.entries(skills);
  while (pending.length) {
    const ready = pending.filter(([, skill]) => Object.keys(skill.requires ?? {}).every(id => depths.has(id)));
    if (!ready.length) break;
    for (const [id, skill] of ready) {
      const depth = Math.max(0, ...Object.keys(skill.requires ?? {}).map(parent => depths.get(parent) + 1));
      depths.set(id, depth);
      (rows[depth] ??= []).push(id);
    }
    pending = pending.filter(([id]) => !depths.has(id));
  }
  return rows;
}

function skillDescription(id, skill, catalog) {
  const strings = translations[language.value];
  const requirements = Object.entries(skill.requires ?? {}).map(([parent, level]) =>
    `${catalog[parent].name} Lv. ${level}`);
  const requirement = requirements.length
    ? strings.requiredSkills.replace("{skills}", requirements.join(" · "))
    : strings.noSkillRequirement;
  const type = id === "firstAid" ? strings.activeRecovery : strings.passiveSkill;
  let effect;
  if (id === "firstAid") {
    effect = `HP +${skill.heal} · SP −${skill.sp} · CD ${skill.cooldown / 1000}s`;
  } else if (skill.splash) {
    effect = skill.splash.slice(1).map(({ ratio, radius }, index) => {
      const size = radius * 2 + 1;
      return `Lv. ${index + 1} · Splash ${Math.round(ratio * 100)}% · ${size}×${size}`;
    }).join("\n");
  } else if (id === "lifeProtect") {
    effect = "DEF / MDEF / Max HP / Max SP +1% / +2% / +3%";
  }
  return [type, strings[id + "Detail"], requirement, effect].filter(Boolean).join("\n");
}

function hideSkillTooltip() {
  clearTimeout(tooltipTimer);
  tooltipSkillNode?.removeAttribute("aria-describedby");
  tooltipSkillNode = null;
  if (skillTooltip.matches(":popover-open")) skillTooltip.hidePopover();
}

function showSkillTooltip(button, id, catalog) {
  hideSkillTooltip();
  const name = document.createElement("strong");
  name.textContent = catalog[id].name;
  const description = document.createElement("div");
  description.textContent = skillDescription(id, catalog[id], catalog);
  skillTooltip.replaceChildren(name, description);
  skillTooltip.showPopover();
  const anchor = button.getBoundingClientRect();
  const { width, height } = skillTooltip.getBoundingClientRect();
  const left = clamp(anchor.left + (anchor.width - width) / 2, 8, innerWidth - width - 8);
  const below = anchor.bottom + 6;
  const top = below + height < innerHeight - 8 ? below : Math.max(8, anchor.top - height - 6);
  Object.assign(skillTooltip.style, { left: left + "px", top: top + "px" });
  button.setAttribute("aria-describedby", skillTooltip.id);
  tooltipSkillNode = button;
}

function drawSkillTreeLinks() {
  const layout = skillTreeLayout.getBoundingClientRect();
  const scale = Math.min(devicePixelRatio || 1, 2);
  skillTreeLinks.width = Math.round(layout.width * scale);
  skillTreeLinks.height = Math.round(layout.height * scale);
  if (!layout.width || !layout.height) return;
  const ctx = skillTreeLinks.getContext("2d");
  ctx.scale(scale, scale);
  ctx.lineWidth = 2;
  const colors = getComputedStyle(skillTreeLayout);
  for (const [id, node] of skillNodesById) {
    const end = node.button.getBoundingClientRect();
    for (const [parent, required] of Object.entries(skillTrees[skillTreeJob][id].requires ?? {})) {
      const start = skillNodesById.get(parent).button.getBoundingClientRect();
      const x = start.left + start.width / 2 - layout.left;
      const y = start.bottom - layout.top;
      const targetX = end.left + end.width / 2 - layout.left;
      const targetY = end.top - layout.top;
      const middleY = (y + targetY) / 2;
      const met = skillTreeJob === "beginner" && beginnerSkillLevel(progress, parent) >= required;
      ctx.strokeStyle = colors.getPropertyValue(met ? "--accent" : "--muted").trim();
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, middleY);
      ctx.lineTo(targetX, middleY);
      ctx.lineTo(targetX, targetY);
      ctx.stroke();
    }
  }
}

function paintSkillTree() {
  choices.querySelector('[data-skill="firstAid"]').hidden = !beginnerSkillLevel(progress, "firstAid");
  if (!skillTreeJob || editingSlot) return;
  const strings = translations[language.value];
  const isBeginner = skillTreeJob === "beginner";
  const points = isBeginner ? availableBeginnerSkillPoints(progress) : skillPointsFor(progress);
  skillTreePoints.hidden = !isBeginner && skillTreeJob !== progress.job;
  skillTreePoints.textContent = `${strings[isBeginner ? "beginnerSkillPoints" : "skillPoints"]} · ${points}`;
  const catalog = skillTrees[skillTreeJob];
  for (const [id, node] of skillNodesById) {
    const skill = catalog[id];
    const level = isBeginner ? beginnerSkillLevel(progress, id) : 0;
    node.level.textContent = `Lv. ${level} / ${skill.max}`;
    node.button.classList.toggle("is-locked", isBeginner && !meetsBeginnerSkillRequirements(progress, skill));
    node.button.setAttribute("aria-pressed", String(id === selectedTreeSkill));
  }
  skillDetailEmpty.hidden = Boolean(selectedTreeSkill);
  skillDetailContent.hidden = !selectedTreeSkill;
  if (!selectedTreeSkill) return;
  const id = selectedTreeSkill;
  const skill = catalog[id];
  const level = isBeginner ? beginnerSkillLevel(progress, id) : 0;
  skillDetailName.textContent = skill.name;
  skillDetailCopy.textContent = skillDescription(id, skill, catalog);
  learnTreeSkill.textContent = level === skill.max ? "MAX" : strings[level ? "upgradeSkill" : "learnSkill"];
  learnTreeSkill.disabled = !isBeginner || !canLearnBeginnerSkill(progress, id);
  castTreeSkill.hidden = id !== "firstAid" || !level;
}

function openSkillTree(job) {
  hideSkillTooltip();
  skillTreeJob = job;
  selectedTreeSkill = null;
  for (const [key, button] of skillTabsByJob) {
    button.setAttribute("aria-selected", String(key === job));
    button.tabIndex = key === job ? 0 : -1;
  }
  skillJobTree.setAttribute("aria-labelledby", skillTabsByJob.get(job).id);
  const catalog = skillTrees[job] ?? {};
  skillNodesById.clear();
  skillTreeNodes.replaceChildren();
  const rows = skillTreeRows(catalog);
  skillTreeLayout.hidden = !rows.length;
  skillTreeEmpty.hidden = Boolean(rows.length);
  for (const ids of rows) {
    const row = document.createElement("div");
    row.className = "skill-tree-row";
    for (const id of ids) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "skill-tree-node";
      const icon = document.createElement("span");
      icon.className = "skill-tree-icon";
      icon.setAttribute("aria-hidden", "true");
      if (Object.hasOwn(beginnerSkillArt, id)) icon.append(makeSkillIcon(id));
      else icon.textContent = catalog[id].name.charAt(0);
      const name = document.createElement("strong");
      name.textContent = catalog[id].name;
      const level = document.createElement("span");
      level.className = "skill-tree-level";
      button.append(icon, name, level);
      button.addEventListener("pointerenter", event => {
        if (event.pointerType !== "touch") showSkillTooltip(button, id, catalog);
      });
      button.addEventListener("pointerleave", () => {
        if (!button.matches(":focus-visible")) tooltipTimer = setTimeout(hideSkillTooltip, 125);
      });
      button.addEventListener("focus", () => {
        if (button.matches(":focus-visible")) showSkillTooltip(button, id, catalog);
      });
      button.addEventListener("blur", hideSkillTooltip);
      button.addEventListener("click", () => {
        hideSkillTooltip();
        selectedTreeSkill = id;
        skillDetail.scrollTop = 0;
        paintSkillTree();
        skillDetail.scrollIntoView({ block: "nearest" });
      });
      row.append(button);
      skillNodesById.set(id, { button, level });
    }
    skillTreeNodes.append(row);
  }
  paintSkillTree();
  drawSkillTreeLinks();
}

function setupSkillTree() {
  const jobs = ["beginner", ...promotionJobs];
  for (const [index, job] of jobs.entries()) {
    const button = document.createElement("button");
    button.type = "button";
    button.id = "skill-tab-" + job;
    button.dataset.text = job;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", skillJobTree.id);
    button.addEventListener("click", () => openSkillTree(job));
    button.addEventListener("keydown", event => {
      const offsets = { ArrowLeft: -1, ArrowRight: 1, Home: -index, End: jobs.length - 1 - index };
      if (!Object.hasOwn(offsets, event.key)) return;
      event.preventDefault();
      const next = jobs[(index + offsets[event.key] + jobs.length) % jobs.length];
      openSkillTree(next);
      skillTabsByJob.get(next).focus();
    });
    skillTabsByJob.set(job, button);
    skillJobTabs.append(button);
  }
  learnTreeSkill.addEventListener("click", () => {
    if (!activeCharacter || sceneLoading || skillTreeJob !== "beginner" ||
      !learnBeginnerSkill(progress, selectedTreeSkill)) return;
    playSfx("confirm");
    paintProgress();
    drawSkillTreeLinks();
    saveCurrentPosition();
  });
  castTreeSkill.addEventListener("click", castFirstAid);
  skillTooltip.addEventListener("pointerenter", () => clearTimeout(tooltipTimer));
  skillTooltip.addEventListener("pointerleave", hideSkillTooltip);
  skillsPanel.querySelector(".panel-body").addEventListener("scroll", hideSkillTooltip, { passive: true, capture: true });
  window.addEventListener("resize", hideSkillTooltip);
  skillsPanel.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !tooltipSkillNode) return;
    event.preventDefault();
    event.stopPropagation();
    hideSkillTooltip();
  });
  new ResizeObserver(drawSkillTreeLinks).observe(skillTreeLayout);
  openSkillTree("beginner");
}
