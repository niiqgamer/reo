"use strict";

const avatarFrame = { width: 288, height: 416 };
const avatarFacing = { right: 1, left: 7 };
const avatarSpriteNames = [
  "explorer", "explorer-female", "avatar-male-bald", "avatar-female-bald",
  "avatar-male-styles", "avatar-female-styles", "avatar-male-eyes", "avatar-female-eyes",
  ...Object.keys(dollAssets),
];
const poseCache = new Map();
const walkCache = new Map();
const poseHairstyles = new WeakMap();

function clearAvatarCaches() {
  poseCache.clear();
  walkCache.clear();
}

function avatarLook(appearance) {
  const look = { ...defaultAppearance, ...appearance };
  const body = look.body === "female" ? "female" : "male";
  return {
    body,
    outfit: dollOutfit({ body, job: look.job }),
    style: Number.isInteger(look.style) && look.style >= 0 && look.style < hairstyles[body].length ? look.style : 0,
    hair: hairPalette[look.hair] || "",
    eye: eyePalette[look.eye] || "",
  };
}

function avatarKey(look) {
  return [look.body, look.outfit, look.style, look.hair, look.eye].join("/");
}

function avatarCanvas(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function cacheAvatar(cache, key, value, maxEntries) {
  if (cache.size >= maxEntries) cache.delete(cache.keys().next().value);
  cache.set(key, value);
  return value;
}

function poseCell(brush, image, direction) {
  const { width, height } = avatarFrame;
  brush.drawImage(image, (direction % 4) * width, Math.floor(direction / 4) * height, width, height, 0, 0, width, height);
}

function tintOn(brush, mask, color, opacity) {
  const layer = avatarCanvas(avatarFrame.width, avatarFrame.height);
  const tint = layer.getContext("2d");
  tint.drawImage(mask, 0, 0);
  tint.globalCompositeOperation = "source-in";
  tint.fillStyle = color;
  tint.fillRect(0, 0, layer.width, layer.height);
  brush.save();
  brush.globalAlpha = opacity;
  brush.drawImage(layer, 0, 0);
  brush.restore();
}

function hairstyleLayer(look, direction) {
  const styles = sprites["avatar-" + look.body + "-styles"];
  if (!spriteReady(styles)) return null;
  const layer = avatarCanvas(avatarFrame.width, avatarFrame.height);
  const brush = layer.getContext("2d");
  const mirror = direction > 4;
  const column = mirror ? 8 - direction : direction;
  const [sx, sy, sw, sh] = avatarHairBounds[look.body][look.style][column];
  const [left, top, width, height] = avatarHairFit[look.body][look.style][direction];
  brush.save();
  brush.translate(left + width / 2, top);
  if (mirror) brush.scale(-1, 1);
  brush.drawImage(styles, column * avatarHairCell + sx, look.style * avatarHairCell + sy, sw, sh,
    -width / 2, 0, width, height);
  brush.restore();
  if (look.hair) tintOn(brush, layer, look.hair, 0.67);
  return layer;
}

function avatarPose(look, direction) {
  const key = avatarKey(look) + "/" + direction;
  if (poseCache.has(key)) return poseCache.get(key);
  const layers = dollStandingLayers(look);
  if (!layers.length) return null;

  const { width, height } = avatarFrame;
  const result = avatarCanvas(width, height);
  const brush = result.getContext("2d");
  const hair = hairstyleLayer(look, direction);

  // Hair below the neckline sits behind the character and their clothing.
  if (hair) brush.drawImage(hair, 0, 0);
  for (const layer of layers) poseCell(brush, layer, direction);

  // Tint the iris on the face layer before painting the fringe over it.
  const eyes = sprites["avatar-" + look.body + "-eyes"];
  if (look.eye && spriteReady(eyes)) {
    const mask = avatarCanvas(width, height);
    poseCell(mask.getContext("2d"), eyes, direction);
    tintOn(brush, mask, look.eye, 0.75);
  }

  if (hair) {
    const foreground = avatarHairFront[look.body][direction];
    brush.drawImage(hair, 0, 0, width, foreground, 0, 0, width, foreground);
    poseHairstyles.set(result, hair);
  }
  return cacheAvatar(poseCache, key, result, 28);
}

function explorerAtlas(appearance) {
  const look = avatarLook(appearance);
  const original = dollWalkImage(look);
  if (!spriteReady(original)) return original;
  const key = avatarKey(look);
  if (walkCache.has(key)) return walkCache.get(key);
  if (!dollStandingLayers(look).length) return original;

  const atlas = avatarCanvas(768, 560);
  const brush = atlas.getContext("2d");
  const scale = 0.26;
  const width = avatarFrame.width * scale;
  const height = avatarFrame.height * scale;
  const startX = (96 - width) / 2;
  const startY = 108 - 400 * scale;

  for (let direction = 0; direction < 8; direction++) {
    const pose = avatarPose(look, direction);
    const hair = poseHairstyles.get(pose);
    const x = direction * 96;
    brush.drawImage(pose, x + startX, startY, width, height);
    for (let row = 1; row < 5; row++) {
      const y = row * 112;
      const seam = avatarWalkSeams[look.body][direction];
      const head = (seam + 1 - startY) / scale;
      if (hair) {
        const belowSeam = avatarFrame.height - head;
        brush.drawImage(hair, 0, head, avatarFrame.width, belowSeam,
          x + startX, y + seam + 1, width, belowSeam * scale);
      }
      brush.drawImage(original, x, y + seam, 96, 112 - seam, x, y + seam, 96, 112 - seam);
      brush.drawImage(pose, 0, 0, avatarFrame.width, head, x + startX, y + startY, width, head * scale);
    }
  }
  return cacheAvatar(walkCache, key, atlas, 4);
}

function drawAvatarPreview(canvas, appearance, portrait = false, direction = 1) {
  const brush = canvas.getContext("2d");
  brush.clearRect(0, 0, canvas.width, canvas.height);
  brush.imageSmoothingQuality = "high";
  if (!portrait && typeof drawExplorerStarterPreview === "function" &&
      drawExplorerStarterPreview(brush, appearance, direction)) return;
  if (editorialAvatar.usesRig(appearance) && editorialAvatar.drawPreview(canvas, appearance, portrait, direction)) return;
  const look = avatarLook(appearance);
  const pose = avatarPose(look, direction);
  if (pose) {
    const [x, y, w, h] = portrait ? [62, 0, 176, 176] : [0, 0, avatarFrame.width, avatarFrame.height];
    const weapon = !portrait && appearance?.weapon ? dollWeapon(appearance.weapon) : null;
    if (weapon?.sprite) {
      const width = canvas.width * 0.84;
      const height = canvas.height * 0.84;
      brush.save();
      brush.translate((canvas.width - width) / 2, (canvas.height - height) / 2);
      brush.scale(width / avatarFrame.width, height / avatarFrame.height);
      brush.drawImage(pose, 0, 0);
      drawHeldWeapon(brush, weapon, look.body, direction);
      brush.restore();
    } else {
      brush.drawImage(pose, x, y, w, h, 0, 0, canvas.width, canvas.height);
    }
    return;
  }
  const fallback = sprites[look.body === "female" ? "explorer-female" : "explorer"];
  if (!spriteReady(fallback)) return;
  const [x, y, w, h] = portrait ? [direction * 96 + 23, 0, 53, 53] : [direction * 96, 0, 96, 112];
  const scale = Math.min(canvas.width / w, canvas.height / h);
  const width = w * scale;
  const height = h * scale;
  brush.drawImage(fallback, x, y, w, h, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
}
