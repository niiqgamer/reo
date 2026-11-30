"use strict";

const damageColors = { melee: "#fff1ce", ranged: "#cefa98", magic: "#9addff" };
const criticalEffects = {
  critical: {
    labels: { en: "Critical!", th: "คริคิคอล!", ja: "クリティカル！" },
    colors: ["#fff7d9", "#fff0a2", "#ffe154", "#ee9a23", "#a65524"],
  },
  overload: {
    labels: { en: "Overload!", th: "เกินพิกัด!", ja: "オーバーロード！" },
    colors: ["#fff3db", "#ffd2a6", "#ff9a42", "#ed612b", "#9e3526"],
  },
};
const combatNumberFormat = new Intl.NumberFormat("en-US");
const combatPixelPattern = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
const combatParticles = Array.from({ length: 49 }, (_, index) => ({
  angle: index * 2.39996,
  reach: .42 + (index * 17 % 23) / 32,
  size: 2 + (index * 7 + Math.floor(index / 4)) % 5,
  turn: index % 2 === 0 ? 1 : -1,
}));
const defeatScatterTime = 370;
const defeatPullTime = 740;
const defeatCollectTime = 1320;
let combatText = [];
let combatStatusText = [];
let combatImpacts = [];
let combatDefeats = [];
let levelUpEffects = [];

document.fonts?.load('800 28px Kanit', "18 Critical! คริคิคอล! เกินพิกัด! ติดพิษ ไฟไหม้ เย็นจัด มึนงง โดนสาป แข็งเป็นหิน").catch(() => {});

const combatClamp = value => Math.min(1, Math.max(0, value));
const combatLerp = (from, to, amount) => from + (to - from) * amount;
const combatEaseOut = value => 1 - (1 - value) ** 3;

function clearCombatVisuals() {
  combatText = [];
  combatStatusText = [];
  combatImpacts = [];
  combatDefeats = [];
  levelUpEffects = [];
}

function updateCombatVisuals() {
  const visible = effect => frameTime - effect.startedAt < effect.duration;
  combatText = combatText.filter(visible);
  combatStatusText = combatStatusText.filter(visible);
  combatImpacts = combatImpacts.filter(visible);
  combatDefeats = combatDefeats.filter(visible);
  levelUpEffects = levelUpEffects.filter(visible);
}

function queueLevelUp(type, level, points) {
  const previous = levelUpEffects.at(-1);
  const startedAt = previous ? Math.max(frameTime, previous.startedAt + 900) : frameTime;
  const overlaps = previous && startedAt < previous.startedAt + previous.duration;
  const lane = overlaps ? 1 - previous.lane : 0;
  levelUpEffects.push({ type, level, points, startedAt, lane, duration: 1750 });
}

function drawLevelUps() {
  const [x, y] = project(player.x, player.y);
  const strings = translations[language.value];
  const still = reduceMotion?.matches;
  for (const effect of levelUpEffects) {
    const age = (frameTime - effect.startedAt) / effect.duration;
    if (age < 0 || age >= 1) continue;
    const base = effect.type === "base";
    const color = base ? "#ffe154" : "#bdb8ff";
    ctx.save();
    if (!still && age < .64) {
      const pulse = age / .64;
      const radius = 15 + combatEaseOut(pulse) * 31;
      ctx.globalAlpha = (1 - pulse) * .8;
      drawCombatRing(x, y, radius, .43, color, 2);
      for (let i = 0; i < 10; i++) {
        const angle = i * Math.PI / 5 + pulse * (base ? 1 : -1);
        const offset = 12 + i % 4 * 4;
        const sparkX = x + Math.cos(angle) * offset;
        const sparkY = y + Math.sin(angle) * offset * .45 - pulse * (45 + i % 3 * 13);
        combatPixelLine(sparkX, sparkY, sparkX, sparkY - 4 - i % 3, color);
      }
    }
    const labelY = y - 112 - (still ? 0 : combatEaseOut(age) * 25) - effect.lane * 40;
    ctx.globalAlpha = Math.min(1, (1 - age) / .24);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.fillStyle = color;
    ctx.strokeStyle = "#0d0c11";
    ctx.lineWidth = 4;
    const level = (base ? strings.baseLevel : strings.jobLevel) + " " + effect.level;
    const points = "+" + effect.points + " " + (base ? strings.statPoints : strings.skillPoints);
    ctx.font = `800 23px ${gameFont}`;
    ctx.strokeText(level, x, labelY);
    ctx.fillText(level, x, labelY);
    ctx.font = `700 14px ${gameFont}`;
    ctx.strokeText(points, x, labelY + 19);
    ctx.fillText(points, x, labelY + 19);
    ctx.restore();
  }
}

function addCombatText(target, text, color, critical = "") {
  const previous = combatText.findLast(entry => entry.target === target && frameTime - entry.startedAt < 360);
  const lane = previous ? (previous.lane + 1) % 3 : 0;
  const style = criticalEffects[critical];
  if (combatText.length >= 48) combatText.shift();
  combatText.push({ target, text, color: style?.colors[2] ?? color, style, lane, startedAt: frameTime, duration: style ? 1250 : 760 });
}

function drawCombatText() {
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#0d0c11";
  const still = reduceMotion?.matches;
  const labelFont = language.value === "ja" ? "Stick, Kanit, sans-serif" : "Kanit, sans-serif";
  for (const entry of combatText) {
    const age = combatClamp((frameTime - entry.startedAt) / entry.duration);
    const [x, y] = project(entry.target.x, entry.target.y);
    const monster = entry.target === player ? null : monsterDimensions(entry.target);
    const height = monster ? monster.height + monster.hover + 28 : 93;
    const critical = Boolean(entry.style);
    const peak = critical ? .085 : .075;
    const settle = critical ? .17 : .14;
    const overshoot = critical ? 1.48 : 1.19;
    const scale = age < peak ? combatLerp(.55, overshoot, combatEaseOut(age / peak))
      : combatLerp(overshoot, 1, combatEaseOut(combatClamp((age - peak) / (settle - peak))));
    const recoil = critical && age < .32 ? Math.sin(age * 72) * (1 - age / .32) * .14 : 0;
    const lift = still ? 0 : combatEaseOut(age) * (critical ? 31 : 27);
    ctx.save();
    ctx.translate(x + [0, -25, 25][entry.lane], y - height - lift);
    if (!still) {
      ctx.rotate(recoil);
      ctx.scale(scale, scale);
    }
    ctx.globalAlpha = Math.min(1, (1 - age) / .26);
    ctx.fillStyle = entry.color;
    if (critical) {
      const label = entry.style.labels[language.value] ?? entry.style.labels.en;
      ctx.font = `800 15px ${labelFont}`;
      ctx.lineWidth = 4;
      ctx.strokeText(label, 0, -21);
      ctx.fillText(label, 0, -21);
    }
    ctx.font = `800 ${critical ? 33 : 22}px ${labelFont}`;
    ctx.lineWidth = critical ? 6 : 4.2;
    ctx.strokeText(entry.text, 0, 0);
    ctx.fillText(entry.text, 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

function addCombatStatusText(target, id, effect) {
  const current = combatStatusText.find(entry => entry.target === target && entry.id === id);
  if (current) {
    current.startedAt = frameTime;
    return;
  }
  combatStatusText.push({ target, id, effect, startedAt: frameTime, duration: 1450 });
}

function drawCombatStatusText(view) {
  if (!combatStatusText.length) return;
  const locale = language.value === "th" ? 0 : language.value === "ja" ? 2 : 1;
  const font = locale === 2 ? "Stick, Kanit, sans-serif" : "Kanit, sans-serif";
  const groups = new Map();
  for (const entry of combatStatusText) {
    if (!groups.has(entry.target)) groups.set(entry.target, []);
    groups.get(entry.target).push(entry);
  }
  const levelTextVisible = levelUpEffects.some(effect => frameTime >= effect.startedAt && frameTime < effect.startedAt + effect.duration);
  const rowHeight = 26;
  const maxWidth = Math.max(1, view.right - view.left - 16);
  ctx.save();
  ctx.font = `800 18px ${font}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#0d0c11";
  ctx.lineWidth = 3;
  for (const [target, entries] of groups) {
    const [x, groundY] = project(target.x, target.y);
    if (!inView(view, x, groundY, 75)) continue;
    const monster = target === player ? null : monsterDimensions(target);
    const combatTextHeight = monster ? monster.height + monster.hover + 28 : 93;
    const extraRoom = target === player && levelTextVisible ? 62 : 0;
    const above = groundY - combatTextHeight - 63 - extraRoom;
    const fitsAbove = above - (entries.length - 1) * rowHeight >= view.top + 24;
    const below = Math.min(groundY + 28, view.bottom - 14 - (entries.length - 1) * rowHeight);
    for (const [index, entry] of entries.entries()) {
      const age = combatClamp((frameTime - entry.startedAt) / entry.duration);
      const label = entry.effect.names[locale] + (locale === 2 ? "！" : "!");
      const halfWidth = Math.min(ctx.measureText(label).width, maxWidth) / 2 + 7;
      const labelX = Math.max(view.left + halfWidth, Math.min(view.right - halfWidth, x));
      const labelY = fitsAbove ? above - index * rowHeight : below + index * rowHeight;
      ctx.globalAlpha = Math.min(1, (1 - age) / .22);
      ctx.fillStyle = entry.effect.color;
      ctx.strokeText(label, labelX, labelY, maxWidth);
      ctx.fillText(label, labelX, labelY, maxWidth);
    }
  }
  ctx.restore();
}

function addCombatImpact(target, source, color, critical) {
  const size = target === player ? 48 : monsterDimensions(target).height;
  const hover = target === player ? 0 : monsterDimensions(target).hover;
  const style = criticalEffects[critical];
  const [x, y] = project(target.x, target.y, size * .54 + hover);
  const [sourceX, sourceY] = project(source.x, source.y, size * .54);
  if (combatImpacts.length >= 20) combatImpacts.shift();
  combatImpacts.push({
    x, y, color, style, angle: Math.atan2(y - sourceY, x - sourceX), size,
    startedAt: frameTime, duration: style ? 650 : 260,
  });
}

function combatPixelLine(x0, y0, x1, y1, color) {
  const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 1.6));
  ctx.fillStyle = color;
  for (let step = 0; step <= steps; step++) {
    const x = Math.round(combatLerp(x0, x1, step / steps) / 2) * 2;
    const y = Math.round(combatLerp(y0, y1, step / steps) / 2) * 2;
    ctx.fillRect(x, y, 2, 2);
  }
}

function drawCombatPixelRing(x, y, radius, thickness, age, colors) {
  const maxY = Math.ceil((radius + thickness) * .55 / 2);
  const maxX = Math.ceil((radius + thickness) / 2);
  const centerX = Math.round(x / 2);
  const centerY = Math.round(y / 2);
  for (let dy = -maxY; dy <= maxY; dy++) {
    const ellipseY = dy * 2 / .55;
    const outerX = Math.min(maxX, Math.floor(Math.sqrt(Math.max(0, (radius + thickness) ** 2 - ellipseY ** 2)) / 2));
    const innerX = Math.ceil(Math.sqrt(Math.max(0, (radius - thickness) ** 2 - ellipseY ** 2)) / 2);
    for (let dx = -outerX; dx <= outerX; dx++) {
      if (Math.abs(dx) < innerX || combatPixelPattern[(centerY + dy) & 3][(centerX + dx) & 3] / 16 > 1 - age) continue;
      const edge = Math.abs(Math.hypot(dx * 2, ellipseY) - radius);
      if (edge > thickness) continue;
      ctx.fillStyle = colors[Math.min(4, Math.floor(age * 3 + edge / thickness * 1.9))];
      ctx.fillRect((centerX + dx) * 2, (centerY + dy) * 2, 2, 2);
    }
  }
}

function drawCombatRing(x, y, radius, ratio, color, lineWidth) {
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.ellipse(x, y, radius, radius * ratio, 0, 0, Math.PI * 2);
  ctx.stroke();
}

function drawNormalCombatImpact({ x, y, color, angle }, age) {
  const dx = Math.cos(angle + Math.PI / 2) * 23;
  const dy = Math.sin(angle + Math.PI / 2) * 23;
  if (age < .56) {
    const tip = combatEaseOut(combatClamp(age / .38));
    const tail = combatClamp((age - .23) / .34);
    const x0 = x + combatLerp(-dx, dx, tail);
    const x1 = x + combatLerp(-dx, dx, tip);
    const y0 = y + combatLerp(-dy, dy, tail);
    const y1 = y + combatLerp(-dy, dy, tip);
    combatPixelLine(x0, y0, x1, y1, "#fff7e8");
    combatPixelLine(x0, y0 + 3, x1, y1 + 3, color);
  }
  ctx.fillStyle = color;
  for (let i = 0; i < 7; i++) {
    const reach = (13 + i * 3) * combatEaseOut(age);
    ctx.fillRect(Math.round((x + Math.cos(i * 2.4) * reach) / 2) * 2,
      Math.round((y - reach * .65 + i % 3 * 6) / 2) * 2, 2 + (i % 2) * 2, 2);
  }
}

function drawCriticalCombatImpact({ x, y, style, size }, age) {
  const colors = style.colors;
  const reach = size > 50 ? 105 : 79;
  const spread = combatEaseOut(age);
  const flash = Math.max(0, 1 - age / .28);
  const halo = ctx.createRadialGradient(x, y, 2, x, y, 44 + 30 * spread);
  halo.addColorStop(0, "#fff8e6");
  halo.addColorStop(.31, colors[2]);
  halo.addColorStop(1, colors[2] + "00");
  ctx.globalAlpha = flash * .86;
  ctx.fillStyle = halo;
  ctx.fillRect(x - 78, y - 78, 156, 156);
  if (age < .14) ellipse(x, y, 15 * flash, 10 * flash, "#fff8e6");
  ctx.globalAlpha = flash;
  combatPixelLine(x - 42 * flash, y, x + 42 * flash, y, colors[0]);
  combatPixelLine(x, y - 34 * flash, x, y + 34 * flash, colors[0]);

  ctx.globalAlpha = 1 - age;
  const radius = 12 + reach * spread;
  drawCombatPixelRing(x, y + 5, radius, 1.5 + 5 * (1 - spread), age, colors);
  if (radius > 13) drawCombatRing(x, y + 5, radius - 13, .49, colors[2], 1.7);
  if (radius > 26) {
    ctx.setLineDash([5, 7]);
    drawCombatRing(x, y + 5, radius - 26, .49, colors[1], 1.4);
    ctx.setLineDash([]);
  }
  for (let i = 0; i < 20; i++) {
    const angle = i * Math.PI / 10 + (style === criticalEffects.overload ? .16 : 0);
    const distance = 14 + reach * spread * (.63 + i % 4 * .13);
    const length = (i % 4 === 0 ? 28 : 15) - spread * 8;
    const dx = Math.cos(angle);
    const dy = Math.sin(angle) * .74;
    const endX = x + dx * distance;
    const endY = y + dy * distance;
    combatPixelLine(endX - dx * length, endY - dy * length, endX, endY, colors[Math.min(4, Math.floor(age * 4) + i % 2)]);
    if (i % 4 === 0 && age > .19) {
      const arm = 3 + Math.round(Math.sin(age * 44 + i)) * 2;
      combatPixelLine(endX - arm, endY, endX + arm, endY, colors[0]);
      combatPixelLine(endX, endY - arm, endX, endY + arm, colors[0]);
    }
  }
}

function addCombatDefeat(monster, color) {
  const { width, height, hover } = monsterDimensions(monster);
  const image = sprites[monster.kind.id + (monster.elite ? "-elite" : "")];
  const ready = spriteReady(image);
  const scale = ready ? Math.min(width / image.naturalWidth, height / image.naturalHeight) : 0;
  const [x, y] = project(monster.x, monster.y, hover);
  if (combatDefeats.length >= 12) combatDefeats.shift();
  combatDefeats.push({
    x, y, color, image: ready ? image : null, width: ready ? image.naturalWidth * scale : width,
    height: ready ? image.naturalHeight * scale : height, radius: monster.elite ? 86 : 61,
    startedAt: frameTime, duration: 1490,
  });
}

function drawCombatDefeat(effect, elapsed) {
  const { x, y, color, image, width, height, radius } = effect;
  const [playerX, playerY] = project(player.x, player.y, 29);
  if (elapsed >= defeatCollectTime) {
    const arrival = 1 - combatClamp((elapsed - defeatCollectTime) / (effect.duration - defeatCollectTime));
    ctx.globalAlpha = arrival * .75;
    drawCombatRing(playerX, playerY + 10, 12 + (1 - arrival) * 19, .46, color, 2);
    return;
  }
  const scatter = combatEaseOut(combatClamp(elapsed / defeatScatterTime));
  const held = combatClamp((elapsed - defeatScatterTime) / (defeatPullTime - defeatScatterTime));
  const drift = (1 - Math.cos(held * Math.PI)) / 2;
  const pull = combatClamp((elapsed - defeatPullTime) / (defeatCollectTime - defeatPullTime));
  const inward = pull * pull;
  for (const [index, particle] of combatParticles.entries()) {
    const row = Math.floor(index / 7);
    const col = index % 7;
    const shell = radius * particle.reach * scatter + drift * 3;
    const offsetX = (col + .5) / 7 - .5;
    const offsetY = (row + .5) / 7 - .5;
    const fromX = x + offsetX * width + Math.cos(particle.angle) * shell;
    const fromY = y - height / 2 + offsetY * height + Math.sin(particle.angle) * shell * .67 - drift * (3 + index % 5);
    const toX = combatLerp(fromX, playerX, inward);
    const toY = combatLerp(fromY, playerY, inward) + Math.sin(pull * Math.PI) * 28 * particle.turn * particle.reach;
    if (pull > .18 && index % 3 === 0) {
      const tail = (1 - inward) * pull * .16;
      ctx.globalAlpha = .53 * (1 - pull);
      combatPixelLine(toX, toY, toX + (fromX - playerX) * tail, toY + (fromY - playerY) * tail, color);
    }
    ctx.save();
    ctx.translate(toX, toY);
    ctx.rotate(particle.turn * (scatter * 2.2 + drift * .36 + pull * 2.2));
    const pieceWidth = width / 7 * (1 - .65 * inward);
    const pieceHeight = height / 7 * (1 - .65 * inward);
    const glow = combatClamp((pull - .24) / .46);
    if (image && glow < 1) {
      const sampleWidth = image.naturalWidth / 7;
      const sampleHeight = image.naturalHeight / 7;
      ctx.globalAlpha = 1 - glow;
      ctx.drawImage(image, col * sampleWidth, row * sampleHeight, sampleWidth, sampleHeight,
        -pieceWidth / 2, -pieceHeight / 2, pieceWidth, pieceHeight);
    }
    if (index % 2 === 0 || !image || glow > 0) {
      ctx.globalAlpha = (1 - pull * .8) * (image && index % 2 ? glow : .75);
      ctx.fillStyle = index % 5 ? color : "#fff4d9";
      const size = particle.size * (1 - inward * .62);
      ctx.fillRect(-size / 2, -size / 2, size, size);
    }
    ctx.restore();
  }
}

function drawCombatEffects(view) {
  const still = reduceMotion?.matches;
  for (const effect of combatImpacts) {
    if (!inView(view, effect.x, effect.y, 128)) continue;
    const age = combatClamp((frameTime - effect.startedAt) / effect.duration);
    ctx.save();
    ctx.globalAlpha = 1 - age;
    if (still) drawCombatRing(effect.x, effect.y, 15, .66, effect.style?.colors[2] ?? effect.color, 2);
    else if (effect.style) drawCriticalCombatImpact(effect, age);
    else drawNormalCombatImpact(effect, age);
    ctx.restore();
  }
  if (still) return;
  const [playerX, playerY] = project(player.x, player.y);
  for (const effect of combatDefeats) {
    if (!inView(view, effect.x, effect.y, 128) && !inView(view, playerX, playerY, 128)) continue;
    ctx.save();
    drawCombatDefeat(effect, frameTime - effect.startedAt);
    ctx.restore();
  }
}
