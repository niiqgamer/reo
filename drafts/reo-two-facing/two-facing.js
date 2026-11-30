"use strict";

(() => {
  const atlas = new Image();
  atlas.src = new URL("idle1-sheet.png",document.currentScript.src);
  const cellWidth = 128;
  const cellHeight = 144;
  const frameCount = 28;
  const frameMs = 100;
  const right = 1;
  const left = 7;
  let facing = right;
  let idleStarted;

  function horizontalFacing(direction) {
    if (direction >= 1 && direction <= 3) return right;
    if (direction >= 5 && direction <= 7) return left;
    return facing;
  }

  const drawAvatar = editorialAvatar.drawAvatar;
  editorialAvatar.drawAvatar = function(brush, look, x, y, scale, direction, pose, phase) {
    if (brush === playerBrush && look.body === "male" && look.job === "beginner" && look.weapon === "dagger" &&
        pose === "idle" && atlas.naturalWidth) {
      idleStarted ??= frameTime;
      const frame = reduceMotion?.matches ? 0 : Math.floor((frameTime-idleStarted)/frameMs)%frameCount;
      const row = direction === left ? 1 : 0;
      brush.drawImage(atlas,frame*cellWidth,row*cellHeight,cellWidth,cellHeight,
        x-cellWidth/2,y-131,cellWidth,cellHeight);
      return true;
    }
    if (brush === playerBrush) idleStarted = undefined;
    return drawAvatar(brush,look,x,y,scale,direction,pose,phase);
  };

  const drawGamePlayer = drawPlayer;
  drawPlayer = function() {
    const direction = player.direction;
    const strike = playerStrike;
    const strikeDirection = strike?.direction;
    facing = horizontalFacing(strikeDirection ?? direction);
    player.direction = facing;
    if (strike) strike.direction = facing;
    try {
      drawGamePlayer();
    } finally {
      player.direction = direction;
      if (strike) strike.direction = strikeDirection;
    }
  };

  const badge = document.createElement("div");
  badge.textContent = "ทดสอบ · ตัวผู้เล่นหันซ้าย / ขวา";
  badge.style.cssText = "position:fixed;top:8px;left:50%;translate:-50% 0;z-index:999;background:#292831;color:#ffe9ba;padding:5px 10px;border-radius:6px;font:13px system-ui;pointer-events:none";
  document.body.append(badge);
})();
