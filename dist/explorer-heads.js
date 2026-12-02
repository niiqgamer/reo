"use strict";

const explorerHeads = (() => {
  const folder = new URL("sprites/editorial-avatar/explorer-heads/", document.currentScript.src);
  // Neck coordinates are relative to each full PNG, including its transparent margins.
  const fittings = {
    male: [[.53,.91,183],[.53,.86,199],[.53,.84,204],[.53,.84,191],[.53,.86,183]],
    female: [[.54,.85,187],[.54,.85,186],[.55,.8,185],[.55,.81,184],[.55,.815,186]],
  };
  const byBody = Object.fromEntries(Object.entries(fittings).map(([body, variants]) => {
    const prefix = body === "male" ? "boy" : "girl";
    return [body, variants.map(([px,py,width],index) => {
      const id = prefix + "-" + (index + 1);
      const image = new Image();
      image.src = globalThis.explorerHeadImages?.[id] ?? new URL(id + ".png", folder).href;
      return { id, image, px, py, width };
    })];
  }));
  const ready = Promise.all(Object.values(byBody).flat().map(head => head.image.decode().catch(() => {})));

  function chosen(look) {
    if (look?.rig !== "editorial") return undefined;
    const options = byBody[look.body];
    return options?.[look.style] ?? options?.[0];
  }

  function paint(brush, head, scale = 1) {
    if (!head?.image.naturalWidth) return false;
    const width = head.width * scale;
    const height = width * head.image.naturalHeight / head.image.naturalWidth;
    brush.drawImage(head.image, -head.px * width, -head.py * height, width, height);
    return true;
  }

  return { byBody, chosen, paint, ready };
})();
