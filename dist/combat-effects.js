"use strict";

const damageColors = { melee: "#fff1ce", ranged: "#cefa98", magic: "#9addff" };
// Critical and Overload hits are ported from hitFx, hfxDraw and the damage pop in the original reo.github.io game.
const criticalRampGold = ["#ffffff", "#fff2a8", "#ffd84a", "#f29a1d", "#a3441a"];
const criticalEffects = {
  critical: {
    labels: { en: "Critical!", th: "คริติคอล!", ja: "クリティカル！" },
    color: "#ffd84a",
    ramp: criticalRampGold,
  },
  overload: {
    labels: { en: "Overload!", th: "เกินพิกัด!", ja: "オーバーロード！" },
    color: "#ff8a3c",
    ramp: ["#ffffff", "#ffd0a0", "#ff9a4a", "#e0501e", "#7a1e12"],
  },
};
const combatNumberFormat = new Intl.NumberFormat("en-US");
const damageDigitColors = ["#edd088", "#ed9b81", "#b1c795", "#ec9caf", "#f0b47d", "#a5c7db", "#f4dea0", "#de8e81", "#91bfc0", "#c0afd6"];
const incomingDamageColor = "#ed525b";
const damageTextStroke = 3;
const damageTextStrokeColor = "#402a31";
const damageNumberRasterScale = 2;
let damagePaperGrain;
const combatPixelPattern = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
const criticalTextDuration = 1150;
const criticalImpactDuration = 1000;
const defeatColors = {
  Neutral: "#ccd4df", Fire: "#ff825a", Water: "#53d3ff", Earth: "#d99a5b",
  Wind: "#76dfb0", Poison: "#bc77ec", Dark: "#8272d9", Holy: "#ffda72", Ghost: "#a9a8f8",
};
// Death crumble ported from crumbleFx in the original reo.github.io game.
const defeatDuration = 1450;
const defeatBodyTime = 450;
const defeatHomeTime = 550;
const defeatFlashTime = 950;
const defeatFlashLength = 350;
const defeatEliteColor = "#ffd76a";
const combatShakeTime = 300;
let combatText = [];
let combatStatusText = [];
let combatImpacts = [];
let combatDefeats = [];
let levelUpEffects = [];
let combatHitStopUntil = 0;
let combatHitStopReadyAt = 0;
let combatShakeUntil = 0;
let combatShakeFrame = -1;
let combatShakeOffset = [0, 0];

document.fonts?.load('800 28px "Noto Sans Thai"', "0123456789, Critical! คริติคอล! เกินพิกัด! ติดพิษ ไฟไหม้ เย็นจัด มึนงง โดนสาป แข็งเป็นหิน").catch(() => {});

const combatClamp = value => Math.min(1, Math.max(0, value));
const combatLerp = (from, to, amount) => from + (to - from) * amount;
const combatEaseOut = value => 1 - (1 - value) ** 3;

function clearCombatVisuals() {
  combatText = [];
  combatStatusText = [];
  combatImpacts = [];
  combatDefeats = [];
  levelUpEffects = [];
  combatHitStopUntil = combatHitStopReadyAt = combatShakeUntil = 0;
}

function combatCameraOffset() {
  // Random jitter that shrinks over 0.3 s, held for the whole frame so clicks line up with what is drawn.
  if (combatShakeFrame !== frameTime) {
    combatShakeFrame = frameTime;
    const remaining = Math.max(0, combatShakeUntil - frameTime) / 1000;
    const strength = combatShakeSetting.checked && !reduceMotion?.matches ? remaining : 0;
    combatShakeOffset = strength ? [(Math.random() - .5) * strength * 24, (Math.random() - .5) * strength * 14] : [0, 0];
  }
  return combatShakeOffset;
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

function drawLevelUps(labelLift) {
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
    const labelY = y - 112 - labelLift - (still ? 0 : combatEaseOut(age) * 25) - effect.lane * 40;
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

function addCombatText(target, value, color, critical = "") {
  const damage = typeof value === "number";
  const previous = combatText.findLast(entry =>
    entry.target === target && Boolean(entry.stack) === damage && frameTime - entry.startedAt < 360
  );
  const lane = previous ? (previous.lane + 1) % (damage ? 4 : 3) : 0;
  const style = criticalEffects[critical];
  const duration = style ? criticalTextDuration : 760;
  let stack;
  if (damage) {
    const prior = lane ? previous.stack : null;
    let x = Math.round(Math.random() * 28 - 14);
    if (prior && Math.abs(x - prior.x) < 6) x = prior.x + (prior.x < 0 ? 8 : -8);
    stack = {
      x,
      y: prior ? prior.y + 11 + Math.floor(Math.random() * 6) : 0,
      startedAt: prior?.startedAt ?? frameTime,
      duration: prior?.duration ?? duration,
      lift: prior?.lift ?? (style ? 36 : 27),
    };
  }
  if (combatText.length >= 48) combatText.shift();
  combatText.push({
    target, text: damage ? combatNumberFormat.format(value) : value, color: style?.color ?? color,
    style, lane, stack, drift: style ? (Math.random() - .5) * 18 : 0, startedAt: frameTime, duration,
  });
}

function makeDamagePaperGrain() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const brush = canvas.getContext("2d");
  const image = brush.createImageData(canvas.width, canvas.height);
  let seed = 1;
  for (let index = 0; index < image.data.length; index += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const tone = seed >>> 31 ? 255 : 0;
    image.data.set([tone, tone, tone, seed >>> 26 & 31], index);
  }
  brush.putImageData(image, 0, 0);
  return canvas;
}

function paintDamageText(text, size, solidColor, splitDigits = false) {
  const scale = damageNumberRasterScale;
  const font = `800 ${size}px ${gameFont}`;
  const canvas = document.createElement("canvas");
  const brush = canvas.getContext("2d");
  brush.font = font;
  const padding = damageTextStroke + 1;
  let advance = 0;
  let previousDigit = false;
  let previousColor = -1;
  const glyphs = Array.from(splitDigits ? text : [text], (character, column) => {
    const digit = splitDigits && character >= "0" && character <= "9";
    const metrics = brush.measureText(character);
    if (digit && previousDigit) advance -= size * .09;
    const x = padding + advance + metrics.actualBoundingBoxLeft;
    advance += metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight;
    if (splitDigits && !digit) advance += size * .08;
    previousDigit = digit;
    let color = solidColor ?? "#f4dea0";
    if (digit && !solidColor) {
      const choices = damageDigitColors.length - (previousColor >= 0 ? 1 : 0);
      let index = Math.floor(Math.random() * choices);
      if (previousColor >= 0 && index >= previousColor) index++;
      previousColor = index;
      color = damageDigitColors[index];
    }
    const y = size + (digit ? (column % 2 ? 1 : -1) * size * .04 : 0);
    return { character, x, y, color };
  });
  canvas.width = Math.ceil((advance + padding * 2) * scale);
  canvas.height = size * 2 * scale;
  const layer = document.createElement("canvas");
  layer.width = canvas.width;
  layer.height = canvas.height;
  const ink = layer.getContext("2d");
  ink.font = `800 ${size * scale}px ${gameFont}`;
  ink.textBaseline = "middle";
  ink.lineWidth = damageTextStroke * scale;
  ink.lineJoin = "round";
  ink.strokeStyle = damageTextStrokeColor;
  damagePaperGrain ??= makeDamagePaperGrain();
  const paper = ink.createPattern(damagePaperGrain, "repeat");

  for (const [index, { character, x, y, color }] of glyphs.entries()) {
    const drawGlyph = () => ink.fillText(character, x * scale, y * scale);
    if (index > 0) {
      ink.fillStyle = "#000";
      ink.save();
      ink.shadowColor = "rgba(47, 27, 18, .47)";
      ink.shadowBlur = size * .085 * scale;
      ink.shadowOffsetX = -size * .045 * scale;
      ink.shadowOffsetY = size * .055 * scale;
      drawGlyph();
      ink.restore();
      ink.globalCompositeOperation = "destination-out";
      drawGlyph();
      brush.globalCompositeOperation = "source-atop";
      brush.drawImage(layer, 0, 0);
      brush.globalCompositeOperation = "source-over";
      ink.clearRect(0, 0, layer.width, layer.height);
      ink.globalCompositeOperation = "source-over";
    }
    ink.fillStyle = color;
    drawGlyph();
    ink.globalCompositeOperation = "source-atop";
    ink.fillStyle = paper;
    ink.fillRect(0, 0, layer.width, layer.height);
    ink.globalCompositeOperation = "destination-over";
    ink.strokeText(character, x * scale, y * scale);
    brush.drawImage(layer, 0, 0);
    ink.clearRect(0, 0, layer.width, layer.height);
    ink.globalCompositeOperation = "source-over";
  }
  return canvas;
}

function drawDamageNumber(entry, size) {
  const solidColor = entry.target === player ? incomingDamageColor : entry.style?.color;
  const image = entry.number ??= paintDamageText(entry.text, size, solidColor, true);
  drawDamageTextImage(image);
}

function drawDamageTextImage(image, y = 0) {
  const width = image.width / damageNumberRasterScale;
  const height = image.height / damageNumberRasterScale;
  ctx.drawImage(image, -width / 2, y - height / 2, width, height);
}

function drawCombatText() {
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#0d0c11";
  const still = reduceMotion?.matches;
  for (const entry of combatText) {
    const age = combatClamp((frameTime - entry.startedAt) / entry.duration);
    const [x, y] = project(entry.target.x, entry.target.y);
    const monster = entry.target === player ? null : monsterDimensions(entry.target);
    const height = monster ? monster.height + monster.hover + 28 : 93;
    const stack = entry.stack;
    const textX = x + (stack?.x ?? [0, -25, 25][entry.lane]);
    const rise = stack ? stack.lift * combatEaseOut(combatClamp((frameTime - stack.startedAt) / stack.duration))
      : combatEaseOut(age) * 27;
    const textY = y - height - (stack?.y ?? 0) - (still ? 0 : rise);
    if (entry.style) {
      drawCriticalNumber(entry, age, textX, textY, still);
      continue;
    }
    const scale = age < .075 ? combatLerp(.55, 1.19, combatEaseOut(age / .075))
      : combatLerp(1.19, 1, combatEaseOut(combatClamp((age - .075) / .065)));
    ctx.save();
    ctx.translate(textX, textY);
    if (!still) ctx.scale(scale, scale);
    ctx.globalAlpha = Math.min(1, (1 - age) / .26);
    if (stack) {
      drawDamageNumber(entry, 22);
    } else {
      ctx.fillStyle = entry.color;
      ctx.font = `800 22px ${gameFont}`;
      ctx.lineWidth = 4.2;
      ctx.strokeText(entry.text, 0, 0);
      ctx.fillText(entry.text, 0, 0);
    }
    ctx.restore();
  }
  ctx.restore();
}

// Pops from 0.1x to 1.5x and settles at 1x while tilting -12°, 8°, -5°, 3° and back to level.
function drawCriticalNumber(entry, age, x, y, still) {
  const eased = combatEaseOut(age);
  const phase = (from, to) => (age - from) / (to - from);
  const scale = still ? 1 : age < .09 ? .1 + 1.4 * phase(0, .09) : age < .16 ? 1.5 - .5 * phase(.09, .16) : 1;
  const tilt = still ? 0 : age < .09 ? -12 + 20 * phase(0, .09) : age < .16 ? 8 - 13 * phase(.09, .16)
    : age < .24 ? -5 + 8 * phase(.16, .24) : age < .32 ? 3 - 3 * phase(.24, .32) : 0;
  const size = 30;
  ctx.save();
  ctx.globalAlpha = age < .05 && !still ? age / .05 : age > .7 ? (1 - age) / .3 : 1;
  ctx.translate(x + (still ? 0 : entry.drift * eased), y);
  ctx.rotate(tilt * Math.PI / 180);
  ctx.scale(scale, scale);
  drawDamageNumber(entry, size);
  const label = entry.style.labels[language.value] ?? entry.style.labels.en;
  if (entry.labelText !== label) {
    entry.labelImage = paintDamageText(label, 12, entry.style.color);
    entry.labelText = label;
  }
  drawDamageTextImage(entry.labelImage, -size * .78);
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

function drawCombatStatusText(view, levelLabelLift) {
  if (!combatStatusText.length) return;
  const locale = language.value === "th" ? 0 : language.value === "ja" ? 2 : 1;
  const font = gameFont;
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
    const extraRoom = target === player && levelTextVisible ? 62 + levelLabelLift : 0;
    let damageClearance = 63;
    for (const hit of combatText) {
      if (hit.target === target && hit.stack) {
        damageClearance = Math.max(damageClearance, hit.stack.y + hit.stack.lift + (hit.style ? 34 : 14));
      }
    }
    const above = groundY - combatTextHeight - damageClearance - extraRoom;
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

function combatPixelLine(x0, y0, x1, y1, color) {
  const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 1.6));
  ctx.fillStyle = color;
  for (let step = 0; step <= steps; step++) {
    const x = Math.round(combatLerp(x0, x1, step / steps) / 2) * 2;
    const y = Math.round(combatLerp(y0, y1, step / steps) / 2) * 2;
    ctx.fillRect(x, y, 2, 2);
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

function addCombatImpact(target, source, color, critical) {
  const size = target === player ? 48 : monsterDimensions(target).height;
  const hover = target === player ? 0 : monsterDimensions(target).hover;
  const style = criticalEffects[critical];
  if (style && target !== player && !reduceMotion?.matches) {
    if (frameTime >= combatHitStopReadyAt) {
      combatHitStopUntil = frameTime + 60;
      combatHitStopReadyAt = frameTime + 400;
    }
    combatShakeUntil = Math.max(combatShakeUntil, frameTime + combatShakeTime);
  }
  const [x, y] = project(target.x, target.y, size * .54 + hover);
  const [sourceX, sourceY] = project(source.x, source.y, size * .54);
  if (combatImpacts.length >= 20) combatImpacts.shift();
  combatImpacts.push({
    x, y, color, style, angle: Math.atan2(y - sourceY, x - sourceX), size, lift: size * .54 + hover,
    pieces: style ? criticalPieces(style, size) : null,
    startedAt: frameTime, duration: style ? criticalImpactDuration : 260,
  });
}

function criticalPieces(style, height) {
  const scale = Math.max(.8, Math.min(1.8, height / 36));
  const spread = scale * 2;
  const ramp = style.ramp;
  const random = Math.random;
  const ringsShowing = combatImpacts.filter(effect => effect.pieces && frameTime - effect.startedAt < 400).length;
  const pieces = [{ kind: "disc", duration: 50, radius: 13 }];
  if (ringsShowing < 6) pieces.push({ kind: "ring", duration: 400, from: 5, to: 48, width: 7 });
  for (let i = 0; i < 10; i++) {
    pieces.push({ kind: "ray", duration: 170, angle: i / 10 * Math.PI * 2 + random() * .25, from: 12, to: 40 });
  }
  for (let i = 0; i < 18; i++) {
    const angle = random() * Math.PI * 2;
    const speed = 70 + random() * 120;
    pieces.push({
      kind: "spark", duration: 500 + random() * 350, size: random() < .4 ? 3 : 2, gravity: 240 * spread,
      vx: Math.cos(angle) * speed * spread, vy: (Math.sin(angle) * speed - 40) * spread,
    });
  }
  for (let i = 0; i < 5; i++) {
    const angle = random() * Math.PI * 2;
    const speed = 14 + random() * 26;
    pieces.push({
      kind: "star", duration: 700 + random() * 300, gravity: 0,
      ox: Math.cos(angle) * 10 * spread, oy: Math.sin(angle) * 8 * spread,
      vx: Math.cos(angle) * speed * spread, vy: (-18 - random() * 14) * spread,
    });
  }
  return { scale, spread, ramp, list: pieces };
}

const criticalRampColor = (ramp, progress) => ramp[Math.min(ramp.length - 1, Math.max(0, Math.floor(progress * ramp.length)))];

function drawCriticalPixelDisc(x, y, radius) {
  const centerX = Math.round(x / 2);
  const centerY = Math.round(y / 2);
  ctx.fillStyle = "#ffffff";
  for (let dy = -radius; dy <= radius; dy++) {
    const half = Math.floor(Math.sqrt(radius * radius - dy * dy));
    ctx.fillRect((centerX - half) * 2, (centerY + dy) * 2, (half * 2 + 1) * 2, 2);
  }
}

// Round ring on the 2px grid that dissolves through the ordered-dither pattern as it fades.
function drawCriticalPixelRing(x, y, radius, width, age, ramp) {
  const inner = Math.max(0, radius - width / 2);
  const outer = radius + width / 2;
  const centerX = Math.round(x / 2);
  const centerY = Math.round(y / 2);
  const reach = Math.ceil(outer);
  for (let dy = -reach; dy <= reach; dy++) {
    const outerSquared = outer * outer - dy * dy;
    if (outerSquared < 0) continue;
    const outerX = Math.floor(Math.sqrt(outerSquared));
    const innerSquared = inner * inner - dy * dy;
    const innerX = innerSquared > 0 ? Math.ceil(Math.sqrt(innerSquared)) : 0;
    for (let side = -1; side <= 1; side += 2) {
      for (let dx = innerX; dx <= outerX; dx++) {
        if (dx === 0 && side === 1) continue;
        const px = side * dx;
        if (combatPixelPattern[(centerY + dy) & 3][(centerX + px) & 3] / 16 >= 1 - age) continue;
        const edge = Math.abs(Math.hypot(px, dy) - radius);
        ctx.fillStyle = criticalRampColor(ramp, Math.min(.99, age * .8 + edge / (width / 2) * .3));
        ctx.fillRect((centerX + px) * 2, (centerY + dy) * 2, 2, 2);
      }
    }
  }
}

function drawCriticalCombatImpact({ x, y, lift, pieces }, elapsed) {
  const { scale, spread, ramp, list } = pieces;
  const ground = y + lift;
  for (const piece of list) {
    if (elapsed >= piece.duration) continue;
    const age = elapsed / piece.duration;
    const seconds = elapsed / 1000;
    if (piece.kind === "disc") {
      drawCriticalPixelDisc(x, y, Math.round(piece.radius * scale * (1 - age * .4)));
    } else if (piece.kind === "ring") {
      const radius = (piece.from + (piece.to - piece.from) * combatEaseOut(age)) * scale;
      drawCriticalPixelRing(x, y, radius, (piece.width * (1 - age) + 1) * scale, age, ramp);
    } else if (piece.kind === "ray") {
      const reach = (piece.from + (piece.to - piece.from) * combatEaseOut(age)) * spread;
      const length = (12 * (1 - age) + 2) * spread;
      const cos = Math.cos(piece.angle);
      const sin = Math.sin(piece.angle);
      combatPixelLine(x + cos * (reach - length), y + sin * (reach - length) * .8, x + cos * reach, y + sin * reach * .8,
        criticalRampColor(criticalRampGold, age * .9));
    } else {
      const px = x + (piece.ox ?? 0) + piece.vx * seconds;
      let py = y + (piece.oy ?? 0) + piece.vy * seconds + .5 * piece.gravity * seconds * seconds;
      if (piece.gravity && py > ground) py = ground - Math.min(6, (py - ground) * .3);
      const color = criticalRampColor(ramp, age);
      if (piece.kind === "star") {
        const arm = (Math.floor(seconds * 18) % 2 === 0 ? 3 : 2) * spread;
        combatPixelLine(px - arm, py, px + arm, py, color);
        combatPixelLine(px, py - arm, px, py + arm, color);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(Math.round(px / 2) * 2, Math.round(py / 2) * 2, 2, 2);
      } else {
        const size = age > .7 ? 1 : piece.size;
        ctx.fillStyle = color;
        ctx.fillRect(Math.round(px / 2) * 2, Math.round(py / 2) * 2, 2 * size, 2 * size);
      }
    }
  }
}

function addCombatDefeat(monster) {
  const { width, height, hover } = monsterDimensions(monster);
  const image = sprites[monster.kind.id + (monster.elite ? "-elite" : "")];
  const ready = spriteReady(image);
  const scale = ready ? Math.min(width / image.naturalWidth, height / image.naturalHeight) : 0;
  const [x, y] = project(monster.x, monster.y, hover);
  const color = defeatColors[monster.kind.element] ?? defeatColors.Neutral;
  if (combatDefeats.length >= 12) combatDefeats.shift();
  combatDefeats.push({
    x, y, depth: monster.x + monster.y, color, elite: monster.elite, image: ready ? image : null, width: ready ? image.naturalWidth * scale : width,
    height: ready ? image.naturalHeight * scale : height, shards: defeatShards(monster.elite, height, color),
    facing: monster.facing, pose: monsterPose(monster, hover),
    startedAt: frameTime, duration: defeatDuration,
  });
}

function defeatShards(elite, height, base) {
  const size = height / 48;
  const reach = Math.min(1.8, size);
  const colors = [base, base, "#ffffff", elite ? defeatEliteColor : base];
  return Array.from({ length: elite ? 38 : 22 }, (_, index) => ({
    angle: Math.random() * Math.PI * 2, reach: (18 + Math.random() * 42) * reach, up: 14 + Math.random() * 34,
    lift: height * (.15 + Math.random() * .7), offset: (Math.random() - .5) * 16 * size,
    size: 2.6 + Math.random() * 3 * Math.min(1.6, size), rotation: Math.random() * Math.PI * 2, spin: (Math.random() - .5) * 14,
    color: colors[index % colors.length], turnAt: 450 + Math.random() * 300, flutter: Math.random() * Math.PI * 2,
    bend: (Math.random() - .5) * 90,
  }));
}

function drawCombatDefeat(effect, elapsed) {
  const [footX, footY] = project(player.x, player.y);
  const targetY = footY - 30;
  const seconds = elapsed / 1000;
  ctx.lineCap = "round";
  if (effect.elite && elapsed < 800) {
    const age = elapsed / 800;
    ctx.globalAlpha = 1 - age;
    ctx.strokeStyle = defeatEliteColor;
    ctx.lineWidth = 4 * (1 - age) + 1;
    ctx.beginPath();
    ctx.ellipse(effect.x, effect.y, 90 * age, 45 * age, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (const shard of effect.shards) {
    const scatter = Math.min(1, elapsed / shard.turnAt);
    const eased = combatEaseOut(scatter);
    const flutter = Math.sin(seconds * 7 + shard.flutter) * 5 * eased;
    const startX = effect.x + shard.offset + Math.cos(shard.angle) * shard.reach * eased + flutter;
    const startY = effect.y - shard.lift + Math.sin(shard.angle) * shard.reach * .5 * eased - shard.up * eased;
    if (elapsed < shard.turnAt) {
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = Math.min(1, seconds * 12);
      ctx.fillStyle = shard.color;
      ctx.save();
      ctx.translate(startX, startY);
      ctx.rotate(shard.rotation + shard.spin * seconds);
      ctx.fillRect(-shard.size, -shard.size * .7, shard.size * 2, shard.size * 1.4);
      ctx.restore();
      continue;
    }
    const home = (elapsed - shard.turnAt) / defeatHomeTime;
    if (home >= 1) continue;
    const position = progress => {
      const pull = progress * progress;
      const arc = Math.sin(progress * Math.PI);
      return [startX + (footX - startX) * pull + arc * shard.bend, startY + (targetY - startY) * pull - arc * 28];
    };
    const [x, y] = position(home);
    const [tailX, tailY] = position(Math.max(0, home - .12));
    const radius = shard.size * (1 - home * .55);
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = .6;
    ctx.strokeStyle = shard.color;
    ctx.lineWidth = radius * 1.1;
    ctx.beginPath();
    ctx.moveTo(tailX, tailY);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = shard.color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x, y, radius * .45, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalCompositeOperation = "source-over";
  const flash = (elapsed - defeatFlashTime) / defeatFlashLength;
  if (flash >= 0 && flash < 1) {
    const radius = effect.elite ? 70 : 44;
    ctx.globalAlpha = 1 - flash;
    ctx.strokeStyle = effect.elite ? defeatEliteColor : effect.color;
    ctx.lineWidth = 4 * (1 - flash) + 1;
    ctx.beginPath();
    ctx.ellipse(footX, footY, radius * flash, radius * flash * .5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function dyingMonsterVisuals(view) {
  if (reduceMotion?.matches) return [];
  return combatDefeats.filter(effect =>
    effect.image && frameTime - effect.startedAt < defeatBodyTime && inView(view, effect.x, effect.y, 95)
  ).map(effect => ({
    depth: effect.depth,
    draw() {
      const age = combatClamp((frameTime - effect.startedAt) / defeatBodyTime);
      const scale = 1 - age * .3;
      const width = effect.width * scale;
      const height = effect.height * scale;
      const { lift, stretch, lean } = effect.pose;
      ctx.save();
      ctx.globalAlpha = 1 - age * age;
      ctx.translate(effect.x, effect.y - lift * (1 - age));
      ctx.scale(effect.facing, 1);
      ctx.rotate(lean * (1 - age));
      ctx.scale(1 - stretch * .4, 1 + stretch);
      ctx.drawImage(effect.image, -width / 2, -height, width, height);
      ctx.restore();
    },
  }));
}

function drawCombatEffects(view) {
  const still = reduceMotion?.matches;
  for (const effect of combatImpacts) {
    if (!inView(view, effect.x, effect.y, effect.style ? 230 : 128)) continue;
    const age = combatClamp((frameTime - effect.startedAt) / effect.duration);
    ctx.save();
    ctx.globalAlpha = still || !effect.style ? 1 - age : 1;
    if (still) drawCombatRing(effect.x, effect.y, 15, .66, effect.style?.color ?? effect.color, 2);
    else if (effect.style) drawCriticalCombatImpact(effect, frameTime - effect.startedAt);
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
