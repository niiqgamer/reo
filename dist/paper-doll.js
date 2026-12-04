"use strict";

const jobOutfits = {
  beginner: "default",
  fighter: "fighter",
  ranger: "ranger",
  spellcaster: "spellcaster",
  supporter: "supporter",
};
const outfitSprites = {
  default: { male: "doll-male-default", female: "doll-female-default", walkMale: "explorer", walkFemale: "explorer-female" },
  fighter: { male: "outfit-fighter-male", female: "outfit-fighter-female", walkMale: "outfit-fighter-walk-male", walkFemale: "outfit-fighter-walk-female" },
  ranger: { male: "outfit-ranger-male", female: "outfit-ranger-female", walkMale: "outfit-ranger-walk-male", walkFemale: "outfit-ranger-walk-female" },
  spellcaster: { male: "outfit-spellcaster-male", female: "outfit-spellcaster-female", walkMale: "outfit-spellcaster-walk-male", walkFemale: "outfit-spellcaster-walk-female" },
  supporter: { male: "outfit-supporter-male", female: "outfit-supporter-female", walkMale: "outfit-supporter-walk-male", walkFemale: "outfit-supporter-walk-female" },
};

const dollAssets = {
  "doll-male-base": "sprites/paper-doll/male-base.png",
  "doll-female-base": "sprites/paper-doll/female-base.png",
  "doll-male-default": "sprites/paper-doll/male-default.png",
  "doll-female-default": "sprites/paper-doll/female-default.png",
};

const weaponTypes = {
  unarmed: { motion: "thrust" },
  dagger: { motion: "thrust", size: 80, grip: [0.18, 0.5] },
  sword: { motion: "sweep", size: 154, grip: [0.15, 0.5] },
  greatsword: { motion: "heavySweep", size: 214, grip: [0.22, 0.5], offGrip: [0.11, 0.5], twoHanded: true },
  axe1h: { motion: "sweep" },
  axe2h: { motion: "heavySweep", twoHanded: true },
  bow: { motion: "draw", size: 183, grip: [0.65, 0.5], offGrip: [0.08, 0.5], projectile: "arrow", twoHanded: true },
  crossbow: { motion: "aim", size: 168, grip: [0.16, 0.53], offGrip: [0.49, 0.53], projectile: "bolt", twoHanded: true },
  rifle: { motion: "aim", projectile: "bolt", twoHanded: true },
  thrown: { motion: "thrust", projectile: "thrown", twoHanded: true },
  orb: { motion: "cast", projectile: "spell" },
  dualOrb: { motion: "cast", projectile: "spell", twoHanded: true },
  wand: { motion: "cast", size: 132, grip: [0.29, 0.52], projectile: "spell", paperSprite: "scepter1h" },
  staff: { motion: "cast", size: 192, grip: [0.44, 0.53], offGrip: [0.32, 0.53], projectile: "spell", paperSprite: "scepter2h", twoHanded: true },
  staff1h: { motion: "cast", size: 148, grip: [0.36, 0.46], projectile: "spell" },
  staff2h: { motion: "cast", size: 204, grip: [0.44, 0.51], offGrip: [0.11, 0.51], projectile: "spell", twoHanded: true },
  book: { motion: "cast", projectile: "spell" },
  codex: { motion: "cast", projectile: "spell", twoHanded: true },
};
const jobWeapons = {
  beginner: ["dagger"],
  fighter: ["sword", "greatsword", "axe1h", "axe2h"],
  ranger: ["bow", "crossbow", "rifle", "thrown"],
  spellcaster: ["wand", "orb", "dualOrb", "staff"],
  supporter: ["staff1h", "staff2h", "book", "codex"],
};

function shieldForWeapon(job, weapon) {
  if (job === "ranger" || weaponTypes[weapon].twoHanded) return "";
  return job === "beginner" ? "starterShield" : "shieldEquipment";
}

function normalizeLoadout(progress) {
  const equipment = progress.equipment && typeof progress.equipment === "object" ? progress.equipment : {};
  progress.equipment = equipment;
  // Beginner always holds the starter dagger (the v2 sprites draw it into the body), so old unarmed saves get it back.
  if (progress.job === "beginner") progress.weapon = "dagger";
  let weaponItem = getEquipmentItem(equipment.weapon);
  if (progress.weapon === "unarmed") equipment.weapon = "";
  else {
    const choices = jobWeapons[progress.job];
    const legacyWeapon = { scepter1h: "wand", scepter2h: "staff" };
    const weapon = Object.hasOwn(legacyWeapon, progress.weapon) ? legacyWeapon[progress.weapon] : progress.weapon;
    progress.weapon = choices.includes(weapon) ? weapon : choices[0];
    if (!weaponItem || weaponItem.job !== progress.job || weaponItem.slot !== "weapon" || weaponItem.family !== progress.weapon) {
      weaponItem = equipmentWeaponItem(progress.job, progress.weapon, equipmentLevelSets[progress.job][0]);
      equipment.weapon = weaponItem?.id ?? "";
    }
  }
  for (const [slot, id] of Object.entries(equipment)) {
    if (!id) { delete equipment[slot]; continue; }
    const item = getEquipmentItem(id);
    if (!item || item.job !== progress.job || item.slot !== slot) delete equipment[slot];
  }
  weaponItem = getEquipmentItem(equipment.weapon);
  if (weaponItem) progress.weapon = weaponItem.family;
  // A two-handed weapon takes the shield off; the shield stays in its bag slot (bagSyncWorn clears its worn flag).
  if (weaponTypes[progress.weapon].twoHanded && equipment.shield) delete equipment.shield;
  if (progress.weapon === "unarmed" || progress.offhand !== shieldForWeapon(progress.job, progress.weapon)) progress.offhand = "";
}

for (const [outfit, set] of Object.entries(outfitSprites)) {
  if (outfit === "default") continue;
  for (const name of Object.values(set)) dollAssets[name] = "sprites/paper-doll/a/" + name + ".png";
}
for (const [id, weapon] of Object.entries(weaponTypes)) {
  if (weapon.grip) dollAssets["weapon-" + id] = "sprites/paper-doll/a/weapon-" + (weapon.paperSprite ?? id) + ".png";
}

const attackMotions = {
  thrust:     { impact: 230, length: 530, wind: -0.70, strike: 0.02, follow: 0.20, extension: 1.30, lunge: 30 },
  sweep:      { impact: 245, length: 550, wind: -1.44, strike: 0.26, follow: 1.10, extension: 1.14, lunge: 22 },
  heavySweep: { impact: 275, length: 590, wind: -1.70, strike: 0.25, follow: 1.26, extension: 1.21, lunge: 25 },
  draw:       { impact: 280, length: 560, wind: -0.28, strike: -0.08, follow: 0.08, extension: 1.16, lunge: 11 },
  aim:        { impact: 260, length: 525, wind: -0.18, strike: 0.02, follow: -0.12, extension: 1.02, lunge: 7 },
  cast:       { impact: 270, length: 565, wind: -0.98, strike: -0.22, follow: 0.15, extension: 1.12, lunge: 16 },
};

const dollDirections = [
  [0, 1], [0.87, 0.49], [1, 0], [0.87, -0.49],
  [0, -1], [-0.87, -0.49], [-1, 0], [-0.87, 0.49],
];

// Elbow and grip coordinates of the visible forearm on the starter outfit.
const dollArms = {
  male: [
    [[194, 219, 216, 254], [92, 219, 82, 252]],
    [[190, 218, 220, 251], [113, 216, 102, 254]],
    [[155, 222, 156, 261]],
    [[180, 216, 202, 256]],
    [[113, 216, 88, 254], [189, 213, 217, 251]],
    [[116, 214, 91, 252]],
    [[139, 222, 136, 259]],
    [[104, 221, 86, 254], [188, 215, 197, 252]],
  ],
  female: [
    [[192, 219, 213, 254], [99, 218, 88, 253]],
    [[190, 222, 215, 257], [118, 220, 108, 258]],
    [[155, 224, 154, 262]],
    [[178, 215, 197, 249]],
    [[107, 212, 86, 250], [190, 214, 212, 250]],
    [[111, 214, 83, 250]],
    [[140, 221, 136, 260]],
    [[102, 218, 83, 251], [184, 216, 194, 253]],
  ],
};

const attackRigCache = new WeakMap();
const weaponCycle = 710;

function validDollJob(job) {
  return typeof job === "string" && Object.hasOwn(jobOutfits, job) ? job : "beginner";
}

function validDollWeapon(weapon) {
  return typeof weapon === "string" && Object.hasOwn(weaponTypes, weapon) ? weapon : "unarmed";
}

function dollOutfit(look) {
  const key = jobOutfits[validDollJob(look.job)];
  const set = outfitSprites[key];
  const walk = look.body === "female" ? set.walkFemale : set.walkMale;
  if (spriteReady(sprites[set[look.body]]) && spriteReady(sprites[walk])) return key;
  return "default";
}

function dollWalkImage(look) {
  const outfit = outfitSprites[look.outfit];
  return sprites[look.body === "female" ? outfit.walkFemale : outfit.walkMale];
}

function dollStandingLayers(look) {
  const body = sprites["doll-" + look.body + "-base"];
  const clothing = sprites[outfitSprites[look.outfit][look.body]];
  if (spriteReady(body) && spriteReady(clothing)) return [body, clothing];
  const fallback = sprites["avatar-" + look.body + "-bald"];
  return spriteReady(fallback) ? [fallback] : [];
}

function dollWeapon(selection) {
  const id = validDollWeapon(selection);
  const weapon = weaponTypes[id];
  const sprite = sprites["weapon-" + id];
  return spriteReady(sprite) ? { ...weapon, sprite } : weapon;
}

function traceForearm(brush, arm) {
  const [ex, ey, hx, hy] = arm;
  const dx = hx - ex;
  const dy = hy - ey;
  const length = Math.hypot(dx, dy);
  const sideX = -dy / length;
  const sideY = dx / length;
  const endX = hx + dx * 0.38;
  const endY = hy + dy * 0.38;
  brush.beginPath();
  brush.moveTo(ex + sideX * 12, ey + sideY * 12);
  brush.lineTo(hx + sideX * 13, hy + sideY * 13);
  brush.lineTo(endX + sideX * 8, endY + sideY * 8);
  brush.lineTo(endX - sideX * 8, endY - sideY * 8);
  brush.lineTo(hx - sideX * 13, hy - sideY * 13);
  brush.lineTo(ex - sideX * 12, ey - sideY * 12);
  brush.closePath();
}

function dollAttackRig(pose, body, direction) {
  if (attackRigCache.has(pose)) return attackRigCache.get(pose);
  const arms = dollArms[body][direction].map(points => {
    const sleeve = avatarCanvas(avatarFrame.width, avatarFrame.height);
    const limb = sleeve.getContext("2d");
    traceForearm(limb, points);
    limb.clip();
    limb.drawImage(pose, 0, 0);
    return { points, sleeve };
  });
  const bases = arms.map((arm, index) => {
    const base = avatarCanvas(avatarFrame.width, avatarFrame.height);
    const paint = base.getContext("2d");
    paint.drawImage(pose, 0, 0);
    for (const { sleeve } of arms.slice(0, index + 1)) {
      paint.globalCompositeOperation = "destination-out";
      paint.drawImage(sleeve, 0, 0);
    }
    paint.globalCompositeOperation = "source-over";
    if (direction === 2 || direction === 6) {
      // In the side view the forearm obscures a small section of the torso.
      // Continue the adjacent fabric behind the moving sleeve.
      const [ex, ey] = arm.points;
      const sourceX = direction === 2 ? ex - 22 : ex + 14;
      paint.save();
      traceForearm(paint, arm.points);
      paint.clip();
      paint.drawImage(pose, sourceX, ey, 8, 34, ex - 10, ey, 20, 34);
      paint.restore();
    }
    return base;
  });
  const rig = { bases, arms };
  attackRigCache.set(pose, rig);
  return rig;
}

function attackMotionFrame(motion, elapsed) {
  const t = Math.max(0, Math.min(motion.length, elapsed));
  const end = motion.impact + 80;
  if (t <= motion.impact) {
    const anticipate = motion.impact * 0.52;
    if (t <= anticipate) return { turn: motion.wind, blend: t / anticipate, advance: 0 };
    const s = (t - anticipate) / (motion.impact - anticipate);
    return { turn: motion.wind + (motion.strike - motion.wind) * s, blend: 1, advance: s };
  }
  if (t <= end) {
    const s = (t - motion.impact) / (end - motion.impact);
    return { turn: motion.strike + (motion.follow - motion.strike) * s, blend: 1, advance: 1 - 0.22 * s };
  }
  const recovery = 1 - (t - end) / (motion.length - end);
  return { turn: motion.follow, blend: recovery, advance: 0.78 * recovery };
}

function dollArmTransform(arm, dir, frame, motion) {
  const [ex, ey, hx, hy] = arm.points;
  const [dx, dy] = dollDirections[dir];
  const rest = Math.atan2(hy - ey, hx - ex);
  const aim = Math.atan2(dy, dx);
  const mirror = dir > 4 ? -1 : 1;
  const target = aim + frame.turn * mirror;
  const difference = Math.atan2(Math.sin(target - rest), Math.cos(target - rest));
  const angle = difference * frame.blend;
  const stretch = 1 + (motion.extension - 1) * frame.advance;
  const sx = (hx - ex) * stretch;
  const sy = (hy - ey) * stretch;
  return { ex, ey, angle, stretch, gripX: ex + sx * Math.cos(angle) - sy * Math.sin(angle),
    gripY: ey + sx * Math.sin(angle) + sy * Math.cos(angle), weaponAngle: aim + frame.turn * mirror };
}

function weaponScale(weapon, direction) {
  return weapon.size * (direction % 4 === 0 ? 0.83 : 1) / Math.max(weapon.sprite.naturalWidth, weapon.sprite.naturalHeight);
}

function drawMountedWeapon(brush, weapon, direction, x, y, angle) {
  if (!weapon.sprite) return;
  const scale = weaponScale(weapon, direction);
  const width = weapon.sprite.naturalWidth * scale;
  const height = weapon.sprite.naturalHeight * scale;
  brush.save();
  brush.translate(x, y);
  brush.rotate(angle);
  if (direction > 4) brush.scale(1, -1);
  brush.drawImage(weapon.sprite, -width * weapon.grip[0], -height * weapon.grip[1], width, height);
  brush.restore();
}

function heldWeaponAngle(weapon, direction) {
  const [dx] = dollDirections[direction];
  return weapon.projectile === "arrow" ? dx * 0.26 : Math.PI / 2 - dx * 0.73;
}

function drawHeldWeapon(brush, weapon, body, direction, step = 0) {
  if (!weapon.sprite) return;
  const [, , x, y] = dollArms[body][direction][0];
  const [dx] = dollDirections[direction];
  const swing = step ? Math.sin((step - 1) * Math.PI / 2 + 0.7) * 10 : 0;
  drawMountedWeapon(brush, weapon, direction, x + dx * swing, y - Math.abs(swing) * 0.48,
    heldWeaponAngle(weapon, direction) + swing * 0.022);
}

function supportHandTransform(arm, weapon, direction, lead, blend) {
  const [ex, ey, hx, hy] = arm.points;
  const scale = weaponScale(weapon, direction);
  const gx = (weapon.offGrip[0] - weapon.grip[0]) * weapon.sprite.naturalWidth * scale;
  const gy = (weapon.offGrip[1] - weapon.grip[1]) * weapon.sprite.naturalHeight * scale * (direction > 4 ? -1 : 1);
  const sin = Math.sin(lead.weaponAngle);
  const cos = Math.cos(lead.weaponAngle);
  const dx = hx + (lead.gripX + gx * cos - gy * sin - hx) * blend - ex;
  const dy = hy + (lead.gripY + gx * sin + gy * cos - hy) * blend - ey;
  return { ex, ey, angle: Math.atan2(dy, dx) - Math.atan2(hy - ey, hx - ex),
    stretch: Math.min(1.65, Math.max(0.68, Math.hypot(dx, dy) / Math.hypot(hx - ex, hy - ey))) };
}

function drawDollForearm(brush, arm, transform) {
  brush.save();
  brush.translate(transform.ex, transform.ey);
  brush.rotate(transform.angle);
  brush.scale(transform.stretch, transform.stretch);
  brush.drawImage(arm.sleeve, -arm.points[0], -arm.points[1]);
  brush.restore();
}

function drawPaperDollAttack(brush, appearance, strike, screenX, screenY, elapsed) {
  const look = avatarLook(appearance);
  const pose = avatarPose(look, strike.direction);
  if (!pose) return false;
  const [dx, dy] = dollDirections[strike.direction];
  const rig = dollAttackRig(pose, look.body, strike.direction);
  const motion = strike.motion;
  const frame = attackMotionFrame(motion, elapsed);
  const lead = dollArmTransform(rig.arms[0], strike.direction, frame, motion);
  if (strike.weapon.sprite) {
    const rest = heldWeaponAngle(strike.weapon, strike.direction);
    const difference = lead.weaponAngle - rest;
    lead.weaponAngle = rest + Math.atan2(Math.sin(difference), Math.cos(difference)) * frame.blend;
  }
  const bodyScale = 57 / 96 * 0.26;

  brush.save();
  brush.translate(screenX + dx * motion.lunge * frame.advance * bodyScale,
    screenY - 0.375 + dy * motion.lunge * frame.advance * bodyScale);
  brush.scale(bodyScale, bodyScale);
  brush.translate(-144, -400);
  const armCount = strike.weapon.offGrip ? rig.arms.length : 1;
  if (frame.blend > 0 && strike.weapon.offGrip && armCount === 1) {
    // In side and rear three-quarter views the torso occludes the far hand.
    const [ex, ey, hx, hy] = rig.arms[0].points;
    const offset = -dx * 24;
    const far = { points: [ex + offset, ey + 3, hx + offset, hy + 3] };
    const transform = supportHandTransform(far, strike.weapon, strike.direction, lead, frame.blend);
    brush.save();
    brush.globalAlpha *= 0.82;
    drawDollForearm(brush, rig.arms[0], transform);
    brush.restore();
  }
  brush.drawImage(frame.blend > 0 ? rig.bases[armCount - 1] : pose, 0, 0);
  for (let index = armCount - 1; frame.blend > 0 && index >= 0; index--) {
    const arm = rig.arms[index];
    const transform = index ? supportHandTransform(arm, strike.weapon, strike.direction, lead, frame.blend) : lead;
    drawDollForearm(brush, arm, transform);
  }
  drawMountedWeapon(brush, strike.weapon, strike.direction, lead.gripX, lead.gripY, lead.weaponAngle);
  if (strike.weapon.sprite && frame.blend > 0) {
    brush.save();
    brush.beginPath();
    brush.arc(lead.gripX, lead.gripY, 7, 0, 2 * Math.PI);
    brush.clip();
    drawDollForearm(brush, rig.arms[0], lead);
    brush.restore();
  }
  brush.restore();
  return true;
}
