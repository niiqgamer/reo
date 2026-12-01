"use strict";

const translations = {
  th: {
    world: "เมือง Gadolinium คลิกหรือแตะพื้นเพื่อเดิน", region: "เขตตั้งถิ่นฐาน", town: "เมืองตลาดท่าอวกาศ", loadingScene: "กำลังโหลดฉาก", loadingImages: "กำลังโหลดภาพ", loadingGround: "กำลังวาดพื้นแผนที่", loadingObjects: "กำลังจัดวางฉาก", loadingReady: "พร้อมแล้ว",
    hint: "คลิกหรือแตะพื้นเพื่อเดิน", character: "ตัวละคร", inventory: "กระเป๋า", quests: "ภารกิจ", map: "แผนที่",
    language: "ภาษา", orientation: "สลับแนวนอนและแนวตั้ง", theme: "สลับโหมดสว่างและสลัว", close: "ปิดหน้าต่าง",
    menu: "เมนูเกม", recruit: "นักสำรวจฝึกหัด", level: "เลเวล 1", empty: "กระเป๋ายังว่าง",
    arrival: "ก้าวแรกใน Gadolinium", objective: "ออกจากลานคริสตัลแล้วเดินไปสำรวจตลาด โรงช่าง และลานจอดยาน",
    draft: "ดราฟท์ 02 · เมืองตลาดท่าอวกาศ", gate: "ประตูสำรวจ", workshop: "โรงช่าง", square: "ลานคริสตัล",
    market: "ตลาดโมดูลขนส่ง", landing: "ลานจอดยาน",
    provisions: "ผู้ขายเสบียง", equipment: "ผู้ขายอุปกรณ์สำรวจ", ores: "ผู้รับซื้อแร่", mechanic: "ช่างซ่อม",
    dispatcher: "เจ้าหน้าที่ลานจอด", attendant: "ยามประตูสำรวจ", guide: "เจ้าหน้าที่แนะนำเมือง", resident: "ชาวเมือง",
    homes: "เขตที่พัก", main: "เมนูหลัก", appearance: "แสงหน้าจอ", combatShake: "สั่นกล้องตอนโจมตี", layout: "แนวจอ", skills: "สกิล",
    showLight: "สว่าง", showDim: "สลัว", landscape: "แนวนอน", portrait: "แนวตั้ง",
    entering: "เข้าสู่", leaving: "ออกจาก", zoomIn: "ซูมเข้าแผนที่", zoomOut: "ซูมออกแผนที่", minimapHide: "ซ่อนแผนที่ย่อ", minimapShow: "แสดงแผนที่ย่อ", selfMenu: "คำสั่งตัวละคร",
    zoomLevels: ["ใกล้มาก", "ใกล้", "ปกติ", "ไกล", "ไกลมาก", "World Map"],
    editSlots: "จัดวางสกิล", moreRows: "แสดงหรือซ่อนแถวสกิลเพิ่ม", chooseSkill: "เลือกสกิลสำหรับปุ่ม",
    clearSkill: "ล้างช่อง", emptySkill: "ช่องว่าง", usedSkill: "ทดลองใช้",
    scan: "สแกนแร่", flare: "ไฟสัญญาณ", shield: "โล่พลังงาน", sprint: "เร่งฝีเท้า",
    menuButton: "เมนู", menuBack: "‹ เมนู", settings: "ตั้งค่า", status: "สถานะ", socials: "สังคม", shop: "Token Shop",
    usables: "ของใช้", equipmentTab: "อุปกรณ์", artifacts: "อาร์ติแฟกต์", etcs: "เบ็ดเตล็ด",
    friends: "เพื่อน", party: "ปาร์ตี้", guild: "กิลด์", noFriends: "ยังไม่มีเพื่อน", noParty: "ยังไม่ได้เข้าปาร์ตี้", noGuild: "ยังไม่ได้เข้ากิลด์",
    noUsables: "ยังไม่มีของใช้", noArtifacts: "ยังไม่มีอาร์ติแฟกต์", noProducts: "ยังไม่มีสินค้า",
    equipmentMode: "ประเภทอุปกรณ์", costume: "คอสตูม", noCostume: "ยังไม่ได้สวมคอสตูม", characterWindows: "หน้าต่างตัวละคร",
    equipmentSlots: "ช่องอุปกรณ์ตัวละคร", equipmentBag: "อุปกรณ์ในกระเป๋า", emptyEquipmentBag: "ไม่มีอุปกรณ์ที่ถอดไว้",
    equipmentDragHint: "ลากอาวุธลงกระเป๋าเพื่อถอด หรือลากกลับมาที่ช่องอาวุธเพื่อสวม",
    equipmentArtTitle: "คลังภาพอาวุธและเครื่องป้องกัน", equipmentArtHint: "เรียงรูปแบบ 5 Tier จากเรียบง่ายไปสู่แข็งแกร่ง ซ้ายไปขวา", equipmentArtJob: "อาชีพ", equipmentArtLevel: "เลเวลไอเท็ม",
    equipmentPicker: "เพิ่มอุปกรณ์ลงกระเป๋า", equipmentPickerHint: "เลือกช่อง ระดับ และดาว แล้วกดเพิ่ม จากนั้นแตะรายการเพื่อสวม", equipmentSlot: "ช่องสวมใส่", equipmentItem: "ชนิดอุปกรณ์", equipmentTier: "Tier", equipmentAdd: "เพิ่มลงกระเป๋า", defense: "ป้องกัน (DEF)", equipmentAdded: "เพิ่มอุปกรณ์ลงกระเป๋าแล้ว", equipmentLevelRequired: "Base Level ยังไม่ถึงเลเวลอุปกรณ์",
    unequipWeapon: "ถอดอาวุธลงกระเป๋า",
    weaponSlotEmpty: "ช่องอาวุธว่าง",
    headgear: "ศีรษะ", aboveBody: "เหนือลำตัว", aura: "ออร่า", facialDecor: "ตกแต่งใบหน้า",
    necklace: "สร้อยคอ", bodyArmor: "เกราะ", shieldSlot: "โล่", trouser: "กางเกง", footgear: "รองเท้า",
    leftRing: "แหวนซ้าย", rightRing: "แหวนขวา", leftBracelet: "กำไลซ้าย", rightBracelet: "กำไลขวา",
    combatPower: "พลังต่อสู้ (CP)", noCombatPower: "ยังไม่มีค่าพลังต่อสู้", backToCharacter: "‹ ตัวละคร",
  },
  en: {
    world: "Gadolinium town. Click or tap the ground to walk.", region: "Settlement", town: "Spaceport market town", loadingScene: "Loading area", loadingImages: "Loading images", loadingGround: "Painting ground", loadingObjects: "Placing scenery", loadingReady: "Ready",
    hint: "Click or tap the ground to walk", character: "Character", inventory: "Inventory", quests: "Quests", map: "Map",
    language: "Language", orientation: "Switch landscape or portrait layout", theme: "Switch light or dim mode", close: "Close window",
    menu: "Game menu", recruit: "Explorer recruit", level: "Level 1", empty: "Your inventory is empty",
    arrival: "First steps in Gadolinium", objective: "Head out from Crystal Plaza to explore the market, workshop, and landing pad.",
    draft: "Draft 02 · Spaceport market", gate: "Expedition Gate", workshop: "Workshop", square: "Crystal Plaza",
    market: "Cargo Market", landing: "Landing Pad",
    provisions: "Provisions Vendor", equipment: "Equipment Merchant", ores: "Ore Buyer", mechanic: "Mechanic",
    dispatcher: "Landing Dispatcher", attendant: "Gate Attendant", guide: "City Guide", resident: "Resident",
    homes: "Residential District", main: "Main Menu", appearance: "Appearance", combatShake: "Combat Camera Shake", layout: "Layout", skills: "Skills",
    showLight: "Light", showDim: "Dim", landscape: "Landscape", portrait: "Portrait",
    entering: "Entering", leaving: "Leaving", zoomIn: "Zoom in on map", zoomOut: "Zoom out on map", minimapHide: "Hide minimap", minimapShow: "Show minimap", selfMenu: "Character actions",
    zoomLevels: ["Very Near", "Near", "Normal", "Far", "Very Far", "World Map"],
    editSlots: "Edit slots", moreRows: "Show or hide extra skill rows", chooseSkill: "Choose a skill for",
    clearSkill: "Clear slot", emptySkill: "Empty slot", usedSkill: "Tested",
    scan: "Ore Scan", flare: "Beacon Flare", shield: "Energy Shield", sprint: "Sprint",
    menuButton: "Menu", menuBack: "‹ Menu", settings: "Settings", status: "Status", socials: "Socials", shop: "Token Shop",
    usables: "Usables", equipmentTab: "Equipments", artifacts: "Artifacts", etcs: "Etcs",
    friends: "Friends", party: "Party", guild: "Guild", noFriends: "No friends yet", noParty: "You are not in a party", noGuild: "You are not in a guild",
    noUsables: "No usable items", noArtifacts: "No artifacts", noProducts: "No products available",
    equipmentMode: "Equipment type", costume: "Costume", noCostume: "No costume equipped", characterWindows: "Character windows",
    equipmentSlots: "Character equipment slots", equipmentBag: "Equipment in bag", emptyEquipmentBag: "No unequipped items",
    equipmentDragHint: "Drag a weapon here to unequip it, or back to the weapon slot to equip it.",
    equipmentArtTitle: "Weapon and Armor Gallery", equipmentArtHint: "Five visual tiers progress from simple to formidable, left to right.", equipmentArtJob: "Job", equipmentArtLevel: "Item level",
    equipmentPicker: "Add equipment to bag", equipmentPickerHint: "Choose a slot, level, and tier, then add it. Click a bag item to equip it.", equipmentSlot: "Equipment slot", equipmentItem: "Item type", equipmentTier: "Tier", equipmentAdd: "Add to bag", defense: "Defense (DEF)", equipmentAdded: "Equipment added to your bag.", equipmentLevelRequired: "Your Base Level is below this item's requirement.",
    unequipWeapon: "Move weapon to bag",
    weaponSlotEmpty: "Weapon slot is empty",
    headgear: "Headgear", aboveBody: "Above Body", aura: "Aura", facialDecor: "Facial Décor",
    necklace: "Necklace", bodyArmor: "Body Armor", shieldSlot: "Shield", trouser: "Trouser", footgear: "Footgear",
    leftRing: "Left Ring", rightRing: "Right Ring", leftBracelet: "Left Bracelet", rightBracelet: "Right Bracelet",
    combatPower: "Combat Power (CP)", noCombatPower: "Combat Power unavailable", backToCharacter: "‹ Character",
  },
  ja: {
    world: "ガドリニウムの街。地面をクリックまたはタップして移動。", region: "居住区", town: "宇宙港の市場街", loadingScene: "エリアを読み込み中", loadingImages: "画像を読み込み中", loadingGround: "地面を描画中", loadingObjects: "風景を配置中", loadingReady: "準備完了",
    hint: "地面をクリックまたはタップして移動", character: "キャラクター", inventory: "持ち物", quests: "クエスト", map: "マップ",
    language: "言語", orientation: "横画面と縦画面を切り替える", theme: "ライトと薄暗いモードを切り替える", close: "ウィンドウを閉じる",
    menu: "ゲームメニュー", recruit: "見習い探索者", level: "レベル 1", empty: "持ち物はまだありません",
    arrival: "ガドリニウムでの第一歩", objective: "結晶広場から市場、工房、着陸場を探索しよう。",
    draft: "試作 02 · 宇宙港の市場街", gate: "遠征門", workshop: "工房", square: "結晶広場",
    market: "貨物市場", landing: "着陸場",
    provisions: "補給品商人", equipment: "探索装備商人", ores: "鉱石買取商", mechanic: "整備士",
    dispatcher: "着陸場管制員", attendant: "遠征門の警備員", guide: "街の案内人", resident: "住民",
    homes: "居住区", main: "メインメニュー", appearance: "明るさ", combatShake: "戦闘時の画面揺れ", layout: "画面向き", skills: "スキル",
    showLight: "ライト", showDim: "薄暗い", landscape: "横画面", portrait: "縦画面",
    entering: "到着", leaving: "出発", zoomIn: "マップを拡大", zoomOut: "マップを縮小", minimapHide: "ミニマップを隠す", minimapShow: "ミニマップを表示", selfMenu: "キャラクター操作",
    zoomLevels: ["最接近", "近く", "標準", "遠く", "最遠", "World Map"],
    editSlots: "スキルを配置", moreRows: "追加スキル列の表示切替", chooseSkill: "スキルを選択",
    clearSkill: "解除", emptySkill: "空きスロット", usedSkill: "試用",
    scan: "鉱石探査", flare: "信号弾", shield: "エネルギーシールド", sprint: "ダッシュ",
    menuButton: "メニュー", menuBack: "‹ メニュー", settings: "設定", status: "ステータス", socials: "交流", shop: "トークンショップ",
    usables: "消耗品", equipmentTab: "装備", artifacts: "アーティファクト", etcs: "その他",
    friends: "フレンド", party: "パーティー", guild: "ギルド", noFriends: "フレンドはまだいません", noParty: "パーティーに未参加です", noGuild: "ギルドに未加入です",
    noUsables: "消耗品がありません", noArtifacts: "アーティファクトがありません", noProducts: "販売中の商品はありません",
    equipmentMode: "装備タイプ", costume: "コスチューム", noCostume: "コスチュームを装備していません", characterWindows: "キャラクターウィンドウ",
    equipmentSlots: "キャラクター装備スロット", equipmentBag: "持ち物の装備", emptyEquipmentBag: "外した装備はありません",
    equipmentDragHint: "武器をここにドラッグして外し、武器スロットに戻して装備します。",
    equipmentArtTitle: "武器・防具ギャラリー", equipmentArtHint: "左から右へ、シンプルなものから強力なものまで5段階で表示します。", equipmentArtJob: "職業", equipmentArtLevel: "アイテムレベル",
    equipmentPicker: "装備をバッグに追加", equipmentPickerHint: "部位、レベル、Tierを選んで追加します。バッグのアイテムを選ぶと装備します。", equipmentSlot: "装備部位", equipmentItem: "装備タイプ", equipmentTier: "Tier", equipmentAdd: "バッグに追加", defense: "防御 (DEF)", equipmentAdded: "装備をバッグに追加しました。", equipmentLevelRequired: "Base Levelが装備条件に達していません。",
    unequipWeapon: "武器をバッグに移動",
    weaponSlotEmpty: "武器スロットは空です",
    headgear: "頭装備", aboveBody: "上半身飾り", aura: "オーラ", facialDecor: "顔飾り",
    necklace: "首飾り", bodyArmor: "鎧", shieldSlot: "盾", trouser: "ズボン", footgear: "靴",
    leftRing: "左の指輪", rightRing: "右の指輪", leftBracelet: "左の腕輪", rightBracelet: "右の腕輪",
    combatPower: "戦闘力 (CP)", noCombatPower: "戦闘力は未計算です", backToCharacter: "‹ キャラクター",
  },
};
for (const [locale, messages] of Object.entries(draftText)) Object.assign(translations[locale], messages);
for (const [locale, messages] of Object.entries(chatText)) Object.assign(translations[locale], messages);
for (const [locale, messages] of Object.entries(monsterPanelText)) Object.assign(translations[locale], messages);
let gameFont;

const game = document.querySelector("#game");
const canvas = document.querySelector("#scene");
const ctx = canvas.getContext("2d");
const language = document.querySelector("#language");
const loginLanguage = document.querySelector("#login-language");
const orientation = document.querySelector("#orientation");
const theme = document.querySelector("#theme");
const panels = [...document.querySelectorAll(".panel")];
const windowButtons = [...document.querySelectorAll("[data-window]")];
const characterPanel = document.querySelector("#character");
const characterActions = characterPanel.querySelector(".character-actions");
const minimap = document.querySelector(".minimap");
const settingsPanel = document.querySelector("#main-menu");
const menuToggle = document.querySelector("#menu-toggle");
const menuItems = document.querySelector("#menu-items");
const menuPages = [...menuItems.querySelectorAll("[data-menu-page]")];
const panelOpeners = new WeakMap();
let attachedPanel = null;
let standalonePanelStyle = "";
let attachedWidth = 0;
let characterStandalonePosition = null;
const overview = document.querySelector("#overview");
const largeMap = document.querySelector("#large-map");
const coords = document.querySelector("#coords");
const locationNotice = document.querySelector("#location");
const locationDirection = document.querySelector("#location-direction");
const loadingScreen = document.querySelector("#scene-loading");
const loadingMessage = document.querySelector("#scene-loading-message");
const loadingName = document.querySelector("#scene-loading-name");
const loadingTrack = document.querySelector("#scene-loading-track");
const loadingStep = document.querySelector("#scene-loading-step");
const loadingPercent = document.querySelector("#scene-loading-percent");
// Keep the bar on screen long enough to read, even when the area is already prepared.
const minimumLoadingMs = 450;
const iona = npcs.find(npc => npc.role === "guide");
const ionaButton = document.querySelector("#iona");
const archetypeDialog = document.querySelector("#archetype-dialog");
const archetypeChoice = document.querySelector("#archetype-choice");
const confirmArchetype = document.querySelector("#confirm-archetype");

const player = { ...town.spawn, phase: 0, direction: avatarFacing.right };
const rigWorldScale = .196;
const playerDisplayScale = 1.5;
const idle1Atlas = new Image();
idle1Atlas.src = "sprites/editorial-avatar/idle1-sheet.png";
const attack1Atlas = new Image();
attack1Atlas.src = "sprites/editorial-avatar/attack1-sheet.png";
const combo1Atlas = new Image();
combo1Atlas.src = "sprites/editorial-avatar/combo1-sheet.png";
const combo1Art = {frames:41,width:144,height:184,resolution:2};
const walk1Atlas = new Image();
walk1Atlas.src = "sprites/editorial-avatar/walk1-sheet.png";
const beginnerSitAtlas = new Image();
beginnerSitAtlas.src = "sprites/editorial-avatar/beginner-sit-sheet.png";
let idle1StartedAt;
const playerArtWidth = 264;
const playerArtHeight = 208;
const playerArtResolution = 2;
const playerArt = document.createElement("canvas");
playerArt.width = playerArtWidth*playerArtResolution;
playerArt.height = playerArtHeight*playerArtResolution;
const playerBrush = playerArt.getContext("2d");
playerBrush.scale(playerArtResolution,playerArtResolution);
const sitButton = document.querySelector("#sit-toggle");
let sitting = false;
let sitAmount = 0;
let zone = town;
let sceneLoading = null;
let activeCharacter = null;
let progress = newProgress();
let approachingIona = false;
let attackTarget = null;
let playerStrike = null;
let nextStrike = 0;
let nextChase = 0;
let nextWalkingSave = 0;
const cameraLevels = [0.50, 0.75, 1, 1.25, 1.50];
let cameraLevel = 2;
let cameraZoomNoticeUntil = 0;
let warpFlashUntil = 0;
let nextWheel = 0;
const reduceMotion = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");
const hudFold = document.querySelector(".hud-fold");
function setHudMini(mini) {
  hudFold.closest(".player-hud").classList.toggle("is-mini", mini);
  hudFold.setAttribute("aria-expanded", String(!mini));
}
setHudMini(readSave("character-card-mini") === true);
hudFold.addEventListener("click", () => {
  const mini = hudFold.getAttribute("aria-expanded") === "true";
  setHudMini(mini);
  writeSave("character-card-mini", mini);
});
const minimapFold = document.querySelector("#minimap-fold");
function setMinimapHidden(hidden) {
  document.querySelector(".minimap").classList.toggle("is-folded", hidden);
  document.querySelector("#minimap-body").hidden = hidden;
  minimapFold.setAttribute("aria-expanded", String(!hidden));
  minimapFold.dataset.label = hidden ? "minimapShow" : "minimapHide";
  const label = translations[language.value]?.[minimapFold.dataset.label];
  if (label) minimapFold.setAttribute("aria-label", minimapFold.title = label);
}
minimapFold.addEventListener("click", () => {
  const hidden = minimapFold.getAttribute("aria-expanded") === "true";
  setMinimapHidden(hidden);
  writeSave("minimap-hidden", hidden);
});
setMinimapHidden(readSave("minimap-hidden") === true);

const combatShakeSetting = document.querySelector("#combat-shake");
combatShakeSetting.checked = readSave("combat-shake") !== false;
combatShakeSetting.addEventListener("change", () => writeSave("combat-shake", combatShakeSetting.checked));
const zoneLabel = document.querySelector("#location-name");
const zoneTag = document.querySelector("#location-tag");
const minimapName = document.querySelector("#minimap-name");
const townArt = [
  "workshop", "workshop-annex", "freight-depot", "shop-provisions", "shop-equipment", "shop-ores",
  "habitat", "habitat-vaulted", "gate", "shuttle", "lamp", "planter", "crates", "rail",
  "terrain-pad",
];
const terrainArt = [
  "obelisk", "dish-wreck", ...terrainPropKinds.map(([name]) => name),
  "terrain-surface-0", "terrain-surface-1", "terrain-surface-2", "terrain-surface-3", "terrain-trail", "terrain-street",
];
const sprites = {};
function loadSprite(name, path) {
  const image = new Image();
  image.src = path;
  sprites[name] = image;
}
for (const element of Object.keys(elementSymbols)) {
  loadSprite("element-" + element, `sprites/elements/Element_${element}.webp`);
}
const editorialSprites = "sprites/editorial/";
const rebuiltTownArt = {
  "shop-provisions": "shop-provisions", "shop-equipment": "shop-equipment",
  "freight-depot": "freight-depot", "workshop-annex": "freight-depot",
  shuttle: "shuttle", lamp: "lamp", planter: "planter", crates: "crates",
  "town-seam-rock": "seam-rock", "colossal-wreck": "colossal-wreck",
};
for (const name of [...townArt, ...terrainArt, "colossal-wreck", "autumn-tree", "town-seam-rock"]) {
  const updated = rebuiltTownArt[name];
  const path = updated ? "town-b/" + updated : name === "shop-ores" ? "market" : name;
  loadSprite(name, editorialSprites + path + ".png");
}
loadSprite("explorer", "sprites/gadolinium-a/explorer.png");
loadSprite("explorer-female", "sprites/gadolinium-05/explorer-female.png");
for (const name of avatarSpriteNames.filter(name => name.startsWith("avatar-"))) {
  loadSprite(name, "sprites/gadolinium-07/" + name + ".png");
}
for (const [name, path] of Object.entries(dollAssets)) loadSprite(name, path);
for (const { id } of species) {
  for (const suffix of ["", "-elite"]) loadSprite(id + suffix, editorialSprites + id + suffix + ".png");
}
const groundTiles = new Map();
const groundPatterns = new Map();
const areaScenes = new Map();
const glowSprites = new Map();
const groundColor = "#a37876";

const tileWidth = 64;
const tileHeight = 33;
const halfWidth = tileWidth / 2;
const halfHeight = tileHeight / 2;
let route = [];
let marker = null;
let viewport = { width: 0, height: 0, pixelRatio: 1, zoom: 1 };
let frameTime = 0;
let previousTime = 0;
let frontPanel = 0;
let layoutOverride = null;
let fadeLocation;
let hideLocation;

function project(x, y, z = 0) {
  return [(x - y) * halfWidth, (x + y) * halfHeight - z];
}

function polygon(points, fill, stroke, width = 1, brush = ctx) {
  brush.beginPath();
  points.forEach(([x, y], index) => index ? brush.lineTo(x, y) : brush.moveTo(x, y));
  brush.closePath();
  brush.fillStyle = fill;
  brush.fill();
  if (stroke) {
    brush.strokeStyle = stroke;
    brush.lineWidth = width;
    brush.stroke();
  }
}

function ellipse(x, y, rx, ry, fill, brush = ctx) {
  brush.beginPath();
  brush.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  brush.fillStyle = fill;
  brush.fill();
}

function flat(brush, x, y, w, d, fill, stroke) {
  polygon([project(x, y), project(x + w, y), project(x + w, y + d), project(x, y + d)], fill, stroke, 1, brush);
}

function noise(x, y) {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function spriteReady(image) {
  return Boolean(image?.complete && image.naturalWidth);
}

function getGroundTile(name) {
  if (groundTiles.has(name)) return groundTiles.get(name);
  const image = sprites["terrain-" + name];
  if (!spriteReady(image)) return null;
  const tile = document.createElement("canvas");
  tile.width = tileWidth;
  tile.height = tileHeight;
  const tileContext = tile.getContext("2d");
  tileContext.setTransform(halfWidth, halfHeight, -halfWidth, halfHeight, halfWidth, 0);
  tileContext.drawImage(image, 0, 0, 1, 1);
  groundTiles.set(name, tile);
  return tile;
}

function pavingPattern(brush, name, fallback, span = 4.5, mirror = false) {
  if (groundPatterns.has(name)) return groundPatterns.get(name);
  const image = sprites["terrain-" + name];
  if (!spriteReady(image) || !globalThis.DOMMatrix) return fallback;
  const width = image.naturalWidth;
  const height = image.naturalHeight;
  let texture = image;
  if (mirror) {
    texture = document.createElement("canvas");
    texture.width = width * 2;
    texture.height = height * 2;
    const tileBrush = texture.getContext("2d");
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 2; col++) {
        tileBrush.setTransform(col ? -1 : 1, 0, 0, row ? -1 : 1, col * width * 2, row * height * 2);
        tileBrush.drawImage(image, 0, 0);
      }
    }
  }
  const pattern = brush.createPattern(texture, "repeat");
  if (!pattern?.setTransform) return fallback;
  pattern.setTransform(new DOMMatrix().scale(span / width, span / height));
  groundPatterns.set(name, pattern);
  return pattern;
}

function traceStreet(brush, points) {
  brush.moveTo(...points[0]);
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    const [nextX, nextY] = points[i + 1];
    brush.quadraticCurveTo(x, y, (x + nextX) / 2, (y + nextY) / 2);
  }
  brush.lineTo(...points.at(-1));
}

function paintStreets(brush, map) {
  const city = map === town;
  const paths = city ? streets : fieldTrails;
  const pattern = pavingPattern(brush, city ? "street" : "trail", city ? "#efd0ae" : "#d4a38e", 4.5, !city);
  brush.save();
  brush.transform(halfWidth, halfHeight, -halfWidth, halfHeight, 0, 0);
  brush.lineCap = "round";
  brush.lineJoin = "round";
  const layers = city
    ? [["#d19a82", 0.20, 1], ["#f6d3a9", 0.09, 1], [pattern, 0, 1]]
    : [["#e6b49995", 0.34, 0.48], [pattern, 0, 0.74]];
  for (const [color, border, alpha] of layers) {
    brush.strokeStyle = color;
    brush.globalAlpha = alpha;
    for (const { width, points } of paths) {
      brush.beginPath();
      traceStreet(brush, points);
      brush.lineWidth = width + border;
      brush.stroke();
    }
  }
  brush.restore();
}

function paintBasalt(brush, map, margin) {
  const width = map.width + 2 * margin;
  const height = map.height + 2 * margin;
  brush.save();
  brush.transform(halfWidth, halfHeight, -halfWidth, halfHeight, 0, 0);
  const layers = [
    [map === town ? "surface-0" : "surface-2", 5.3, 1],
    ["surface-1", 7.1, map === town ? 0.38 : 0.16],
    ["surface-3", 9.7, 0.20],
  ];
  for (const [name, size, alpha] of layers) {
    brush.globalAlpha = alpha;
    brush.fillStyle = pavingPattern(brush, name, "#bf8c80", size, true);
    brush.fillRect(-margin, -margin, width, height);
  }

  brush.globalAlpha = 1;
  const edges = [
    [[0, 0, -8, 0], [-margin, -margin, margin, height]],
    [[map.width, 0, map.width + 8, 0], [map.width, -margin, margin, height]],
    [[0, 0, 0, -8], [0, -margin, map.width, margin]],
    [[0, map.height, 0, map.height + 8], [0, map.height, map.width, margin]],
  ];
  for (const [stops, bounds] of edges) {
    const shade = brush.createLinearGradient(...stops);
    shade.addColorStop(0, "#75535c00");
    shade.addColorStop(1, "#75535c65");
    brush.fillStyle = shade;
    brush.fillRect(...bounds);
  }
  brush.restore();
}

function paintLandingDeck(brush) {
  const pad = getGroundTile("pad");
  const { x, y, w, d } = landingPad;
  for (let row = y; row < y + d; row++) {
    for (let col = x; col < x + w; col++) {
      const [px, py] = project(col + 0.5, row + 0.5);
      flat(brush, col, row, 1, 1, "#c3a499", "#c3a499");
      if (pad) brush.drawImage(pad, px - halfWidth, py - halfHeight);
      flat(brush, col, row, 1, 1, "#7a57572d");
    }
  }
}

// Ground layers paint one at a time so loading can yield to the browser between them.
function groundLayers(map) {
  return [
    brush => paintBasalt(brush, map, Math.ceil(Math.max(map.width, map.height) / 2) + 20),
    ...(map === town ? [paintLandingDeck] : []),
    brush => paintStreets(brush, map),
    brush => paintGroundMarks(brush, map),
  ];
}

function paintGroundMarks(brush, map) {
  const [portalX, portalY] = project(map.portal.x, map.portal.y);
  ellipse(portalX, portalY, 54, 24, "#90749170", brush);
  drawGroundRing(portalX, portalY, 50, 21, "#ffe3c5c7", 1.6, brush);
  if (map !== town) return;
  const [plazaX, plazaY] = project(beacon.x, beacon.y);
  ellipse(plazaX, plazaY, 163, 84, "#d4a593", brush);
  const plazaTexture = pavingPattern(brush, "street", "#edceb2");
  brush.save();
  brush.beginPath();
  brush.ellipse(plazaX, plazaY, 162, 83, 0, 0, Math.PI * 2);
  brush.clip();
  brush.transform(halfWidth, halfHeight, -halfWidth, halfHeight, 0, 0);
  brush.globalAlpha = 0.76;
  brush.fillStyle = plazaTexture;
  brush.fillRect(beacon.x - 6, beacon.y - 6, 12, 12);
  brush.restore();
  ellipse(plazaX, plazaY, 133, 68, "#ffdfb83f", brush);
  drawGroundRing(plazaX, plazaY, 163, 84, "#aa7966", 2, brush);
  drawGroundRing(plazaX, plazaY, 145, 74, "#b58e769e", 1.1, brush);
  drawGroundRing(plazaX, plazaY, 103, 52, "#edc9a0", 1.5, brush);
  for (let i = 0; i < 12; i++) {
    const angle = i / 12 * Math.PI * 2;
    ellipse(plazaX + Math.cos(angle) * 122, plazaY + Math.sin(angle) * 62, 2.5, 1.6, "#ffe0a6", brush);
  }

  const { x, y, w, d } = landingPad;
  const [padX, padY] = project(x + w / 2, y + d / 2);
  drawGroundRing(padX, padY, 120, 61, "#ffc87bbf", 3, brush);
  drawGroundRing(padX, padY, 104, 53, "#edc5926b", 1.5, brush);
  flat(brush, x + 0.14, y + 0.14, w - 0.28, d - 0.28, "#8f67701d", "#e6b176a0");
}

async function bakeGround(map, step = async () => {}) {
  // Keep map art independent of the viewport and display pixel ratio.
  const bleedX = 320;
  const bleedY = 256;
  const left = -map.height * halfWidth - bleedX;
  const top = -bleedY;
  const surface = document.createElement("canvas");
  surface.width = Math.ceil((map.width + map.height) * halfWidth + 2 * bleedX);
  surface.height = Math.ceil((map.width + map.height) * halfHeight + 2 * bleedY);
  const { width, height } = surface;
  const brush = surface.getContext("2d");
  brush.fillStyle = groundColor;
  brush.fillRect(0, 0, width, height);
  const layers = groundLayers(map);
  await step(0);
  for (const [index, paint] of layers.entries()) {
    brush.save();
    brush.translate(-left, -top);
    paint(brush);
    brush.restore();
    await step((index + 1) / (layers.length + 1));
  }

  // Fade the off-map overscan into the backdrop at extreme zoom or aspect ratios.
  const fade = 128;
  for (const [stops, bounds] of [
    [[0, 0, fade, 0], [0, 0, fade, height]],
    [[width, 0, width - fade, 0], [width - fade, 0, fade, height]],
    [[0, 0, 0, fade], [0, 0, width, fade]],
    [[0, height, 0, height - fade], [0, height - fade, width, fade]],
  ]) {
    const gradient = brush.createLinearGradient(...stops);
    gradient.addColorStop(0, groundColor);
    gradient.addColorStop(1, groundColor + "00");
    brush.fillStyle = gradient;
    brush.fillRect(...bounds);
  }

  // Snapshot while loading so deferred canvas work finishes before gameplay.
  let image = surface;
  if (globalThis.createImageBitmap) {
    try {
      image = await createImageBitmap(surface);
    } catch {
      // The rendered canvas works as the image on browsers without bitmap support.
    }
  }
  return { image, left, top };
}

function drawGround(ground, view) {
  if (!ground) return;
  const { image, left, top } = ground;
  const x = Math.max(left, view.left);
  const y = Math.max(top, view.top);
  const width = Math.min(left + image.width, view.right) - x;
  const height = Math.min(top + image.height, view.bottom) - y;
  if (width > 0 && height > 0) ctx.drawImage(image, x - left, y - top, width, height, x, y, width, height);
}

function drawGroundRing(x, y, radiusX, radiusY, color, width, brush = ctx) {
  brush.beginPath();
  brush.ellipse(x, y, radiusX, radiusY, 0, 0, Math.PI * 2);
  brush.strokeStyle = color;
  brush.lineWidth = width;
  brush.stroke();
}

function townSprite(name, x, y, width, { bottom = 0, heightScale = 1, depth = x + y, fade = false, slope = 0, offsetX = 0 } = {}) {
  const image = sprites[name];
  if (!spriteReady(image)) return null;
  const [px, py] = project(x, y);
  const height = width * image.naturalHeight / image.naturalWidth * heightScale;
  const left = px + offsetX - width / 2;
  const top = py + bottom - height;
  const overhang = Math.abs(slope) * width / 2;
  return {
    depth,
    fade,
    bounds: [left, left + width, top - overhang, top + height + overhang],
    draw() {
      if (slope) {
        ctx.save();
        ctx.transform(1, slope, 0, 1, 0, -px * slope);
      }
      ctx.drawImage(image, left, top, width, height);
      if (slope) ctx.restore();
    },
  };
}

function buildingSprite({ x, y, w, d, type }) {
  return townSprite(type, x + w / 2, y + d / 2, (w + d) * halfWidth * 0.96, {
    bottom: (w + d) * halfHeight / 2,
    heightScale: 0.87,
    depth: x + w + y + d / 2,
    fade: true,
  });
}

function npcSprite({ x, y, look, direction = 0 }) {
  const image = document.createElement("canvas");
  image.width = image.height = 144;
  if (!editorialAvatar.drawAvatar(image.getContext("2d"),look,72,130,.322,direction)) return null;
  const [px, py] = project(x, y);
  return {
    depth: x + y,
    bounds: [px - 36, px + 36, py - 65, py + 7],
    draw() {
      ellipse(px, py, 12, 4, "#694e596c");
      ctx.drawImage(image,px-36,py-65,72,72);
    },
  };
}

function drawWorldLabel(label, px, py, prominent = false, icon = null, background = true) {
  ctx.font = `${prominent ? "700 15px" : "600 12px"} ${gameFont}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const iconSize = 16;
  const iconSpace = icon ? iconSize + 4 : 0;
  const textWidth = ctx.measureText(label).width;
  const width = textWidth + iconSpace + (prominent ? 22 : 16);
  if (background) {
    ctx.beginPath();
    ctx.roundRect(px - width / 2, py - 10, width, 20, 10);
    ctx.fillStyle = prominent ? "#fff1d9f5" : "#f8e8dcf0";
    ctx.fill();
  } else {
    ctx.save();
    ctx.strokeStyle = "#211c2c";
    ctx.lineJoin = "round";
    ctx.lineWidth = 2.5;
    ctx.strokeText(label, px + iconSpace / 2, py);
    ctx.restore();
  }
  ctx.fillStyle = background ? (prominent ? "#754430" : "#574450") : (prominent ? "#ffdb9a" : "#fff4df");
  if (icon) ctx.drawImage(icon, px - (textWidth + iconSpace) / 2, py - iconSize / 2, iconSize, iconSize);
  ctx.fillText(label, px + iconSpace / 2, py);
}

function drawUnitMeter(x, y, current, maximum, color) {
  const width = 56;
  const left = x - width / 2;
  ctx.fillStyle = "#302430ee";
  ctx.fillRect(left, y, width, 5);
  ctx.fillStyle = color;
  ctx.fillRect(left + 1, y + 1, (width - 2) * clamp(current / maximum, 0, 1), 3);
}

// HP and SP share one frame with a 1px divider; colours step down at 50% and 25%.
const playerMeterColors = { hp: ["#78dc91", "#f2c94c", "#ef5a5a"], sp: ["#79caff", "#b79cff", "#9a95a8"] };
const meterStep = (colors, percent) => colors[percent > .5 ? 0 : percent > .25 ? 1 : 2];
function drawPlayerMeters(x, y, hp, sp) {
  const width = 56;
  const left = x - width / 2;
  ctx.fillStyle = "#302430ee";
  ctx.fillRect(left, y, width, 9);
  ctx.fillStyle = meterStep(playerMeterColors.hp, hp);
  ctx.fillRect(left + 1, y + 1, (width - 2) * clamp(hp, 0, 1), 3);
  ctx.fillStyle = meterStep(playerMeterColors.sp, sp);
  ctx.fillRect(left + 1, y + 5, (width - 2) * clamp(sp, 0, 1), 3);
}

function drawNpcName(npc) {
  const [x, y] = project(npc.x, npc.y, 79);
  const role = translations[language.value][npc.role];
  drawWorldLabel(role, x, y, true);
  ctx.font = `500 10px ${gameFont}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const width = ctx.measureText(npc.name).width + 14;
  ctx.beginPath();
  ctx.roundRect(x - width / 2, y + 11, width, 13, 6.5);
  ctx.fillStyle = "#594553df";
  ctx.fill();
  ctx.fillStyle = "#fff1e0";
  ctx.fillText(npc.name, x, y + 17);
}

function placeIonaButton(cameraX, cameraY) {
  const { width, height, zoom } = viewport;
  const [labelX, labelY] = project(iona.x, iona.y, 89);
  const x = width / 2 + (labelX - cameraX) * zoom;
  const y = height / 2 + (labelY - cameraY) * zoom;
  ionaButton.hidden = zone !== town || x < 0 || x > width || y < 0 || y > height;
  if (!ionaButton.hidden) ionaButton.style.transform = `translate(${x}px, ${y}px) translateX(-50%) scale(${zoom})`;
}

function usesBeginnerDaggerMotion(look) {
  return look?.body === "male" && progress.job === "beginner" && progress.weapon === "dagger" && editorialAvatar.usesRig(look);
}

function combo1Ready() {
  return combo1Atlas.naturalWidth===combo1Art.width*combo1Art.resolution*combo1Art.frames &&
    combo1Atlas.naturalHeight===combo1Art.height*combo1Art.resolution*2;
}

function drawPlayerDaggerMotion(look,direction,pose,strike,phase) {
  if (pose !== "idle") idle1StartedAt = undefined;
  if (look.body !== "male" || look.job !== "beginner" || look.weapon !== "dagger") return false;
  let atlas,frame,count;
  if (pose === "idle" && idle1Atlas.naturalWidth) {
    atlas = idle1Atlas;
    count = 28;
    idle1StartedAt ??= frameTime;
    frame = reduceMotion?.matches ? 0 : Math.floor((frameTime-idle1StartedAt)/100)%count;
  } else if (pose === "walk" && walk1Atlas.naturalWidth) {
    atlas = walk1Atlas;
    count = 24;
    frame = Math.floor(phase*count)%count;
  } else if (pose === "sit" && beginnerSitAtlas.naturalWidth) {
    atlas = beginnerSitAtlas;
    count = 17;
    frame = Math.round(sitAmount*(count-1));
  } else if (pose === "armed" && strike?.combo && combo1Ready()) {
    atlas = combo1Atlas;
    count = combo1Art.frames;
    frame = Math.round(clamp((frameTime-strike.startedAt)/strike.motion.length,0,1)*(count-1));
  } else if (pose === "armed" && strike && attack1Atlas.naturalWidth) {
    atlas = attack1Atlas;
    count = 17;
    const elapsed = Math.max(0,frameTime-strike.startedAt);
    const {impact,length} = strike.motion;
    // Frame 7 is the contact pose. Map it to the strike's actual impact time.
    frame = elapsed < impact ? Math.round(7*elapsed/impact) :
      7+Math.round(9*Math.min(1,(elapsed-impact)/(length-impact)));
  } else {
    idle1StartedAt = undefined;
    return false;
  }
  const cellWidth = atlas.naturalWidth/count;
  const cellHeight = atlas.naturalHeight/2;
  const drawHeight = atlas === combo1Atlas ? combo1Art.height : 144;
  const drawWidth = cellWidth*drawHeight/cellHeight;
  if (atlas!==combo1Atlas && (!Number.isInteger(cellWidth)||(drawWidth!==128&&(atlas!==attack1Atlas||drawWidth!==144)))) return false;
  const row = direction === avatarFacing.left ? 1 : 0;
  playerBrush.drawImage(atlas,frame*cellWidth,row*cellHeight,cellWidth,cellHeight,
    132-drawWidth/2,45-(drawHeight-144)/2,drawWidth,drawHeight);
  return true;
}

function drawPlayer() {
  const [x, y] = project(player.x, player.y);
  ellipse(x,y+1,16,6.7,"#54414e9a");
  drawGroundRing(x,y+1,15.5,6.1,"#614652",3);
  drawGroundRing(x,y+1,15.5,6.1,"#fff1c9",1.55);

  const look = { ...activeCharacter?.look, job: progress.job, weapon: progress.weapon };
  const walking = route.length > 0 && !reduceMotion?.matches;
  const strike = playerStrike && !reduceMotion?.matches ? playerStrike : null;
  const pose = strike ? (progress.weapon === "unarmed" ? "unarmed" : "armed") :
    sitAmount > 0 ? "sit" : walking ? "walk" : "idle";
  const phase = strike ? editorialAvatar.strikeProgress(strike,frameTime-strike.startedAt) :
    pose === "sit" ? .25*sitAmount : walking ? (player.phase/4)%1 : 0;
  const direction = strike?.direction ?? player.direction;
  playerBrush.clearRect(0,0,playerArtWidth,playerArtHeight);
  const posed = editorialAvatar.usesRig(look) && (
    drawPlayerDaggerMotion(look,direction,pose,strike,phase) ||
    editorialAvatar.drawAvatar(playerBrush,look,132,176,rigWorldScale*2,direction,pose,phase));
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(playerDisplayScale,playerDisplayScale);
  ctx.translate(-x,-y);
  if (posed) {
    ctx.save();
    ctx.imageSmoothingQuality = "high";
    ctx.shadowColor = "#463341bd";
    ctx.shadowBlur = 2.6*viewport.pixelRatio*viewport.zoom;
    ctx.shadowOffsetY = .9*viewport.pixelRatio*viewport.zoom;
    ctx.drawImage(playerArt,x-66,y-88,132,104);
    ctx.restore();
  }
  const animated = posed || playerStrike && !reduceMotion?.matches &&
    drawPaperDollAttack(ctx, look, playerStrike, x, y, frameTime - playerStrike.startedAt);
  if (!animated) {
    const image = explorerAtlas(look);
    if (image?.width) {
      const row = walking ? 1 + (Math.floor(player.phase) % 4) : 0;
      ctx.drawImage(image, direction * 96, row * 112, 96, 112, x - 28.5, y - 64.5, 57, 66.5);
      if (progress.weapon !== "unarmed") {
        const scale = 57 / 96 * 0.26;
        ctx.save();
        ctx.translate(x, y - 0.375);
        ctx.scale(scale, scale);
        ctx.translate(-144, -400);
        drawHeldWeapon(ctx, dollWeapon(progress.weapon), activeCharacter?.look?.body === "female" ? "female" : "male", direction, row);
        ctx.restore();
      }
    }
  }
  ctx.restore();
  const sitDrop = beginnerSitAtlas.naturalWidth && usesBeginnerDaggerMotion(look) ? 16 : 9;
  const markerY = y + (-(posed ? 77 : 72) + sitAmount*sitDrop)*playerDisplayScale;
  polygon([[x, markerY], [x + 4, markerY + 5], [x, markerY + 8], [x - 4, markerY + 5]], "#f9d899");
}

function canSit() {
  return editorialAvatar.usesRig(activeCharacter?.look);
}

function labelSitButton() {
  if (!canSit()) closeSelfMenu();
  sitButton.setAttribute("aria-pressed", String(sitting));
  sitButton.textContent = translations[language.value][sitting ? "standUp" : "sitDown"];
}

// Right-click on your own character opens the self menu (Sit / Stand).
const selfMenu = document.querySelector("#self-menu");
function playerAt(screenX, screenY) {
  const [x, y] = project(player.x, player.y);
  const scale = playerDisplayScale;
  return Math.abs(screenX - x) <= 22*scale && screenY <= y + 6*scale && screenY >= y - (80 - sitAmount*9)*scale;
}
function openSelfMenu(clientX, clientY) {
  labelSitButton();
  selfMenu.hidden = false;
  const bounds = game.getBoundingClientRect();
  const left = Math.min(clientX - bounds.left, bounds.width - selfMenu.offsetWidth - 8);
  const top = Math.min(clientY - bounds.top, bounds.height - selfMenu.offsetHeight - 8);
  selfMenu.style.left = Math.max(8, left) + "px";
  selfMenu.style.top = Math.max(8, top) + "px";
  sitButton.focus({ preventScroll: true });
}
function closeSelfMenu() {
  if (!selfMenu || selfMenu.hidden) return;
  const focused = selfMenu.contains(document.activeElement);
  selfMenu.hidden = true;
  if (focused) canvas.focus?.({ preventScroll: true });
}
document.addEventListener("pointerdown", event => {
  if (!selfMenu.contains(event.target)) closeSelfMenu();
}, true);
selfMenu.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  event.preventDefault();
  event.stopPropagation();
  closeSelfMenu();
});

function setSitting(next, immediate = false) {
  const changed = sitting !== next;
  sitting = next;
  if (immediate || reduceMotion?.matches) sitAmount = next ? 1 : 0;
  if (changed) labelSitButton();
}

function toggleSitting() {
  if (!canSit() || sceneLoading || archetypeDialog.open) return;
  clearCombatTarget();
  route = [];
  marker = null;
  approachingIona = false;
  setSitting(!sitting);
}

sitButton.addEventListener("click", () => {
  closeSelfMenu();
  toggleSitting();
});

function terrainSprites(map) {
  return terrainProps[map.id].map(([x, y], index) => {
    const [name, width] = terrainPropKinds[index % terrainPropKinds.length];
    const sprite = map === town && name === "seam-rock" ? "town-seam-rock" : name;
    return townSprite(sprite, x + 0.5, y + 0.5, width * (0.82 + noise(x, y) * 0.32), { bottom: 6 });
  });
}

function citySprites() {
  return [
    ...buildings.map(buildingSprite),
    ...planters.map(([x, y], index) => {
      const tree = index % 3 === 0;
      return townSprite(tree ? "autumn-tree" : "planter", x + 0.5, y + 0.5, tree ? 83 : 42, { bottom: 5, fade: tree });
    }),
    ...lamps.map(([x, y]) => townSprite("lamp", x + 0.18, y + 0.18, 15)),
    ...crates.map(([x, y]) => townSprite("crates", x + 0.5, y + 0.5, 44, { bottom: 5 })),
    ...rails.map(([x, y]) => townSprite("rail", x + 0.5, y, 35, { bottom: 12 })),
    ...npcs.map(npcSprite),
    ...wrecks.map(({ type, x, y, w, d, width, bottom, heightScale, offsetX }) =>
      townSprite(type, x + w / 2, y + d / 2, width, { bottom, heightScale, offsetX, depth: x + w + y + d / 2, fade: true })),
    townSprite("gate", gate.x, gate.y, 167, { bottom: 23, depth: gate.x + gate.y + 0.6, fade: true, slope: 0.34 }),
    townSprite("obelisk", beacon.x, beacon.y, 215, { bottom: 23, depth: beacon.x + beacon.y + 1, fade: true }),
    townSprite("shuttle", shuttle.x + shuttle.w / 2, shuttle.y + shuttle.d / 2, 169, {
      bottom: 24, depth: shuttle.x + shuttle.w + shuttle.y + shuttle.d, fade: true,
    }),
  ];
}

function drawGlow(x, y, radius, color) {
  if (!glowSprites.has(color)) {
    const sprite = document.createElement("canvas");
    sprite.width = 96;
    sprite.height = 96;
    const brush = sprite.getContext("2d");
    const halo = brush.createRadialGradient(48, 48, 0, 48, 48, 48);
    halo.addColorStop(0, color);
    halo.addColorStop(1, "#ffffff00");
    brush.fillStyle = halo;
    brush.fillRect(0, 0, 96, 96);
    glowSprites.set(color, sprite);
  }
  ctx.drawImage(glowSprites.get(color), x - radius, y - radius, radius * 2, radius * 2);
}

function inView(view, x, y, margin = 0) {
  return x + margin >= view.left && x - margin <= view.right && y + margin >= view.top && y - margin <= view.bottom;
}

function drawWarp(x, y) {
  const time = reduceMotion?.matches ? 0 : frameTime;
  const pulse = (1 + Math.sin(time / 340)) / 2;
  ellipse(x, y + 5, 50, 22, "#454669");
  ellipse(x, y, 50, 22, "#797da6");
  drawGroundRing(x, y, 46, 19, "#e7bf76", 3);
  ellipse(x, y, 39, 15, "#246cba");
  drawGroundRing(x, y, 38, 14, "#81efff", 3);
  const beam = ctx.createLinearGradient(x, y - 98, x, y);
  beam.addColorStop(0, "#71dfff00");
  beam.addColorStop(1, "#5ccfffad");
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(x - 21, y - 98);
  ctx.lineTo(x + 21, y - 98);
  ctx.lineTo(x + 34, y);
  ctx.quadraticCurveTo(x, y + 19, x - 34, y);
  ctx.closePath();
  ctx.fill();
  drawGlow(x, y - 9, 34 + pulse * 13, "#68eaff83");
  ctx.save();
  for (let i = 0; i < 7; i++) {
    const rise = (time / 1500 + i / 7) % 1;
    const angle = rise * Math.PI * 4 + i;
    ctx.globalAlpha = Math.sin(rise * Math.PI) * (0.65 + 0.35 * pulse);
    ellipse(x + Math.cos(angle) * 25, y - 90 * rise + Math.sin(angle) * 7, 2.6, 2.6, "#c6fbff");
  }
  ctx.restore();
}

function drawAmbient(view) {
  const motionTime = reduceMotion?.matches ? 0 : frameTime;
  if (zone === town) {
    const [crystalX, crystalY] = project(beacon.x, beacon.y, 137);
    if (inView(view, crystalX, crystalY, 111)) drawGlow(crystalX, crystalY, 95 + Math.sin(motionTime / 770) * 16, "#ffc2733b");
    for (const [x, y] of lamps) {
      const [px, py] = project(x + 0.18, y + 0.18, 17);
      if (!inView(view, px, py, 25)) continue;
      drawGlow(px, py, 19 + Math.sin(motionTime / 400 + x) * 1.5, "#ffc2773d");
    }
    const [ventX, ventY] = project(12.9, 15.8, 83);
    if (!reduceMotion?.matches && inView(view, ventX, ventY, 54)) {
      for (let i = 0; i < 7; i++) {
        const p = (motionTime / 2900 + i / 7) % 1;
        ctx.globalAlpha = (1 - p) * 0.30;
        ellipse(ventX + p * 38, ventY - p * 32, 4 + p * 8, 2 + p * 5, "#e8c7c4");
      }
    }
  }
  if (!reduceMotion?.matches) {
    for (let i = 0; i < 42; i++) {
      const x = ((noise(i, 24) * zone.width + motionTime / (2100 + 25 * i)) % zone.width);
      const y = noise(i, 12) * zone.height + Math.sin(motionTime / 1600 + i) * 0.4;
      const [px, py] = project(x, y, 5 + noise(i, 8) * 20);
      if (!inView(view, px, py, 2)) continue;
      ctx.globalAlpha = (0.45 + Math.sin(motionTime / 760 + i) * 0.30);
      ellipse(px, py, 1.6, 0.8, zone === town ? "#f2c6ab" : "#e7c3ce");
    }
  }
  ctx.globalAlpha = 1;
}

function drawScene() {
  const { width, height, zoom, pixelRatio } = viewport;
  const [shakeX, shakeY] = combatCameraOffset();
  const [px, py] = project(player.x, player.y);
  const scene = areaScenes.get(zone);
  const view = {
    left: px - width / zoom / 2,
    right: px + width / zoom / 2,
    top: py - height / zoom / 2,
    bottom: py + height / zoom / 2,
  };
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  ctx.fillStyle = groundColor;
  ctx.fillRect(0, 0, width, height);
  ctx.translate(width / 2 - px * zoom + shakeX, height / 2 - py * zoom + shakeY);
  ctx.scale(zoom, zoom);
  drawGround(scene?.ground, view);
  if (marker) {
    const [x, y] = project(marker.x, marker.y);
    const pulse = reduceMotion?.matches ? 0 : (frameTime / 850) % 1;
    ellipse(x, y, 9 + pulse * 5, 4 + pulse * 2, "#ffe1a978");
    ellipse(x, y, 3, 1.7, "#fff3cb");
  }
  const alive = zone === field
    ? fieldMonsters.filter(monster => monster.hp && inView(view, ...project(monster.x, monster.y), 95))
    : [];
  const scenery = scene?.objects.filter(({ bounds: [left, right, top, bottom] }) =>
    right >= view.left && left <= view.right && bottom >= view.top && top <= view.bottom) ?? [];
  const objects = [
    ...scenery,
    ...alive.map(monsterVisual),
    ...(zone === field ? dyingMonsterVisuals(view) : []),
    { depth: player.x + player.y, draw: drawPlayer },
  ];
  const playerDepth = player.x + player.y;
  objects.sort((a, b) => a.depth - b.depth).forEach(object => {
    if (object.fade && object.depth > playerDepth) {
      const [left, right, top, bottom] = object.bounds;
      if (px + 10 > left && px - 10 < right && py > top && py - 57 < bottom) ctx.globalAlpha = 0.52;
    }
    object.draw();
    ctx.globalAlpha = 1;
  });
  drawAmbient(view);
  const strings = translations[language.value];
  const portalKey = zone === town ? "southPortal" : "returnPortal";
  const portalLabel = project(zone.portal.x, zone.portal.y, 102);
  if (inView(view, ...portalLabel, 130)) drawWorldLabel(strings[portalKey], ...portalLabel, true);
  if (zone === town) {
    for (const [x, y, z, name] of landmarks) {
      const position = project(x, y, z);
      if (inView(view, ...position, 130)) drawWorldLabel(strings[name], ...position, name === "monument");
    }
    for (const npc of npcs) {
      if (npc !== iona && npc.name && inView(view, ...project(npc.x, npc.y, 79), 90)) drawNpcName(npc);
    }
  } else {
    if (playerStrike) drawStrikeEffect(playerStrike);
    drawCombatEffects(view);
    drawCombatText();
    drawLevelUps();
    drawCombatStatusText(view);
  }
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  for (const monster of alive) {
    const [x, y] = project(monster.x, monster.y);
    drawMonsterStatus(monster, width / 2 + (x - px) * zoom + shakeX, height / 2 + (y - py) * zoom + shakeY + 8);
  }
  if (activeCharacter) {
    const x = width / 2 + shakeX;
    const y = height / 2 + shakeY + 8;
    drawPlayerMeters(x, y, progress.hp / maximumHp(), progress.sp / maxSpFor(progress.stats));
    drawWorldLabel(activeCharacter.name, x, y + 24);
  }
  if (frameTime < cameraZoomNoticeUntil) {
    const scale = cameraLevels[cameraLevel];
    const label = scale === 1 ? "Normal View" : `Zoom ${scale * 100}%`;
    ctx.globalAlpha = reduceMotion?.matches ? 1 : Math.min(1, (cameraZoomNoticeUntil - frameTime) / 200);
    drawWorldLabel(label, width / 2, 32, true);
    ctx.globalAlpha = 1;
  }
  if (frameTime < warpFlashUntil) {
    const intensity = 1 - (warpFlashUntil - frameTime) / 180;
    ctx.fillStyle = `rgba(149, 238, 255, ${clamp(intensity, 0, 1) * 0.28})`;
    ctx.fillRect(0, 0, width, height);
  }
  placeIonaButton(px, py);
}

const cellKey = (map, x, y) => y * map.width + x;
const zoneBlocks = { [town.id]: new Set(), [field.id]: new Set() };

function blockArea(map, { x, y, w = 1, d = 1 }) {
  const blocked = zoneBlocks[map.id];
  for (let row = Math.floor(y); row < Math.floor(y) + d; row++) {
    for (let column = Math.floor(x); column < Math.floor(x) + w; column++) blocked.add(cellKey(map, column, row));
  }
}

for (const area of [...buildings, ...wrecks, shuttle, { x: 23, y: 23, w: 3, d: 3 }, { x: 22, y: 5 }, { x: 26, y: 5 }]) {
  blockArea(town, area);
}
for (const [x, y] of [...planters, ...crates, ...rails, ...npcs.map(({ x, y }) => [x, y])]) blockArea(town, { x, y });
for (const map of [town, field]) {
  for (const [index, [x, y]] of terrainProps[map.id].entries()) {
    if (terrainPropKinds[index % terrainPropKinds.length][2]) blockArea(map, { x, y });
  }
}

function walkable(x, y) {
  return x >= 1 && y >= 1 && x < zone.width - 1 && y < zone.height - 1
    && !zoneBlocks[zone.id].has(cellKey(zone, x, y));
}

function clearPath(from, to) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const samples = Math.ceil(Math.hypot(dx, dy) * 8);
  let lastX = Math.floor(from.x);
  let lastY = Math.floor(from.y);
  for (let sample = 1; sample <= samples; sample++) {
    const x = Math.floor(from.x + dx * sample / samples);
    const y = Math.floor(from.y + dy * sample / samples);
    if (!walkable(x, y) || (x !== lastX && y !== lastY && (!walkable(x, lastY) || !walkable(lastX, y)))) return false;
    lastX = x;
    lastY = y;
  }
  return true;
}

function findRoute(target, origin = player, inRange = null) {
  const start = { x: Math.floor(origin.x), y: Math.floor(origin.y), previous: null };
  const queue = [start];
  const visited = new Set([cellKey(zone, start.x, start.y)]);
  const steps = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  const distance = node => Math.hypot(node.x + 0.5 - target.x, node.y + 0.5 - target.y);
  let closest = start;
  const goalX = Math.floor(target.x);
  const goalY = Math.floor(target.y);
  for (let index = 0; index < queue.length; index++) {
    const current = queue[index];
    if (distance(current) < distance(closest)) closest = current;
    if (inRange ? inRange({ x: current.x + 0.5, y: current.y + 0.5 }) : current.x === goalX && current.y === goalY) {
      closest = current;
      break;
    }
    for (const [dx, dy] of steps) {
      const x = current.x + dx;
      const y = current.y + dy;
      const key = cellKey(zone, x, y);
      if (!walkable(x, y) || visited.has(key)) continue;
      if (dx && dy && !(walkable(x, current.y) && walkable(current.x, y))) continue;
      visited.add(key);
      queue.push({ x, y, previous: current });
    }
  }
  if (inRange && !inRange({ x: closest.x + 0.5, y: closest.y + 0.5 })) return [];
  const path = [];
  for (let node = closest; node !== null; node = node.previous) path.push({ x: node.x + 0.5, y: node.y + 0.5 });
  path.reverse();
  if (!inRange && closest.x === goalX && closest.y === goalY) {
    const endpoint = {
      x: Math.min(goalX + 0.88, Math.max(goalX + 0.12, target.x)),
      y: Math.min(goalY + 0.88, Math.max(goalY + 0.12, target.y)),
    };
    if (path.length === 1) return [endpoint];
    path.push(endpoint);
  }
  const smooth = [];
  let current = origin;
  for (let index = 0; index < path.length;) {
    let next = path.length - 1;
    while (next > index && !clearPath(current, path[next])) next--;
    current = path[next];
    if (Math.hypot(origin.x - current.x, origin.y - current.y) >= 0.04) smooth.push(current);
    index = next + 1;
  }
  return smooth;
}

function nearIona() {
  return zone === town && Math.hypot(player.x - iona.x, player.y - iona.y) <= 1.6;
}

function updateArchetypeDialog() {
  const strings = translations[language.value];
  const ready = canChooseArchetype(progress);
  const message = ready ? "ionaChoose" : progress.job === "beginner" ? "ionaTraining" : "ionaAlreadyPromoted";
  document.querySelector("#archetype-message").textContent = strings[message];
  archetypeChoice.hidden = archetypeChoice.disabled = confirmArchetype.hidden = !ready;
}

function openArchetypeDialog() {
  route = [];
  marker = null;
  archetypeChoice.value = "";
  updateArchetypeDialog();
  archetypeDialog.showModal();
}

ionaButton.addEventListener("click", () => {
  if (!activeCharacter || sceneLoading || zone !== town || archetypeDialog.open) return;
  clearCombatTarget();
  setSitting(false,true);
  if (nearIona()) {
    openArchetypeDialog();
    return;
  }
  route = findRoute(iona);
  marker = route.at(-1) ?? null;
  approachingIona = route.length > 0;
});

document.querySelector("#close-archetype").addEventListener("click", () => archetypeDialog.close());
document.querySelector("#archetype-form").addEventListener("submit", event => {
  event.preventDefault();
  if (!archetypeDialog.open || !activeCharacter || sceneLoading || !nearIona()
    || !chooseArchetype(progress, archetypeChoice.value)) return;
  archetypeDialog.close();
  labelEquipment();
  refreshEquipmentArtGallery(true);
  refreshEquipmentPicker();
  refreshEquipmentPortrait();
  paintProgress();
  const strings = translations[language.value];
  showAction(strings.archetypeChanged.replace("{job}", strings[progress.job]));
  saveCurrentPosition();
});

canvas.addEventListener("contextmenu", event => {
  event.preventDefault();
  if (!activeCharacter || sceneLoading || archetypeDialog.open || !canSit()) return;
  const rect = canvas.getBoundingClientRect();
  const [shakeX, shakeY] = combatCameraOffset();
  const offsetX = (event.clientX - rect.left - viewport.width / 2 - shakeX) / viewport.zoom;
  const offsetY = (event.clientY - rect.top - viewport.height / 2 - shakeY) / viewport.zoom;
  const [centerX, centerY] = project(player.x, player.y);
  if (playerAt(centerX + offsetX, centerY + offsetY)) openSelfMenu(event.clientX, event.clientY);
});
canvas.addEventListener("pointerdown", event => {
  if (!activeCharacter || sceneLoading || !event.isPrimary || event.button !== 0) return;
  approachingIona = false;
  setSitting(false,true);
  const rect = canvas.getBoundingClientRect();
  const [shakeX, shakeY] = combatCameraOffset();
  const offsetX = (event.clientX - rect.left - viewport.width / 2 - shakeX) / viewport.zoom;
  const offsetY = (event.clientY - rect.top - viewport.height / 2 - shakeY) / viewport.zoom;
  const [centerX, centerY] = project(player.x, player.y);
  if (zone === field) {
    const monster = monsterAt(centerX + offsetX, centerY + offsetY);
    if (monster) return chooseMonster(monster);
  }

  clearCombatTarget();
  unlockTarget();
  const [warpX, warpY] = project(zone.portal.x, zone.portal.y);
  const touchingPortal = Math.abs(centerX + offsetX - warpX) < 53 && centerY + offsetY > warpY - 97 && centerY + offsetY < warpY + 16;
  const ax = offsetX / halfWidth;
  const ay = offsetY / halfHeight;
  const destination = touchingPortal ? zone.portal : { x: player.x + (ax + ay) / 2, y: player.y + (ay - ax) / 2 };
  route = findRoute(destination);
  marker = route.at(-1) ?? null;
});

canvas.addEventListener("wheel", event => {
  if (!activeCharacter || sceneLoading || !event.deltaY || event.ctrlKey) return;
  event.preventDefault();
  if (event.timeStamp < nextWheel) return;
  const level = clamp(cameraLevel - Math.sign(event.deltaY), 0, cameraLevels.length - 1);
  if (level === cameraLevel) return;
  cameraLevel = level;
  cameraZoomNoticeUntil = performance.now() + 1000;
  nextWheel = event.timeStamp + 120;
  resizeScene();
}, { passive: false });

function directionFor(dx, dy) {
  const horizontal = dx-dy;
  const vertical = dx+dy;
  if (Math.abs(horizontal) <= Math.abs(vertical)*Math.tan(Math.PI/8)) return player.direction;
  return horizontal < 0 ? avatarFacing.left : avatarFacing.right;
}

function movePlayer(delta) {
  if (sitting || sitAmount) {
    const sitRate = beginnerSitAtlas.naturalWidth && usesBeginnerDaggerMotion(activeCharacter?.look) ? 2.5 : 4;
    sitAmount = clamp(sitAmount + (sitting ? delta : -delta)*sitRate,0,1);
  }
  const walking = route.length > 0;
  let remaining = delta * 3.6 * combatMoveSpeed(player);
  while (route.length && remaining > 0) {
    const destination = route[0];
    const dx = destination.x - player.x;
    const dy = destination.y - player.y;
    const distance = Math.hypot(dx, dy);
    const travel = Math.min(distance, remaining);
    if (distance > 0.01) player.direction = directionFor(dx, dy);
    if (distance <= remaining) {
      player.x = destination.x;
      player.y = destination.y;
      route.shift();
    } else {
      player.x += dx * travel / distance;
      player.y += dy * travel / distance;
    }
    player.phase += travel * 2.5;
    remaining -= travel;
  }
  if (!route.length) marker = null;
  if (approachingIona) {
    if (nearIona()) {
      approachingIona = false;
      openArchetypeDialog();
    } else if (!route.length) {
      approachingIona = false;
    }
  }
  if (walking && Math.hypot(player.x - zone.portal.x, player.y - zone.portal.y) < 0.67) {
    const next = zone === town ? field : town;
    if (next === town) progress.hp = maximumHp();
    changeZone(next, next.arrival, { viaWarp: true });
    return;
  }
  if (walking && (!route.length || frameTime >= nextWalkingSave)) {
    saveCurrentPosition();
    nextWalkingSave = frameTime + 5000;
  }
}

function saveCurrentPosition() {
  if (!activeCharacter || sceneLoading) return;
  Object.assign(progress, { map: zone.id, x: player.x, y: player.y, direction: player.direction });
  if (zone === field) progress.fieldLayoutVersion = field.layoutVersion;
  const couldSave = browserSaveAvailable;
  writeSave("character:" + activeCharacter.id, progress);
  if (couldSave && !browserSaveAvailable) showAction(translations[language.value].saveUnavailable);
}

function updateLoadingText() {
  if (!sceneLoading) return;
  const strings = translations[language.value];
  const percent = Math.round(sceneLoading.progress * 100);
  loadingMessage.textContent = strings.loadingScene;
  loadingName.textContent = sceneLoading.map.name;
  loadingStep.textContent = strings[sceneLoading.step];
  loadingPercent.textContent = percent + "%";
  loadingTrack.style.setProperty("--progress", percent);
  loadingTrack.setAttribute("aria-valuenow", percent);
}

function setSceneLoading(transition) {
  sceneLoading = transition;
  game.dataset.loading = String(Boolean(transition));
  loadingScreen.hidden = !transition;
  // Reset while hidden so the next load starts from an empty bar without animating back.
  if (!transition) loadingTrack.style.setProperty("--progress", 0);
  updateLoadingText();
}

function setLoadingProgress(transition, fraction, step) {
  if (sceneLoading !== transition) return;
  transition.progress = Math.max(transition.progress, Math.min(fraction, 1));
  transition.step = step;
  updateLoadingText();
}

// Resolve after the browser has painted a frame, so loading work never blocks a whole update.
function nextPaint() {
  return new Promise(resolve => requestAnimationFrame(() => setTimeout(resolve, 0)));
}

function waitForSprite(image) {
  if (typeof image.decode === "function") return image.decode().catch(() => {});
  if (image.complete) return;
  return new Promise(resolve => {
    image.addEventListener("load", resolve, { once: true });
    image.addEventListener("error", resolve, { once: true });
  });
}

// Progress shares: images 0–60%, ground 60–90%, scenery 90–95%, first frame 95–100%.
async function prepareArea(map, report = () => {}) {
  report(0, "loadingImages");
  if (map === town) await editorialAvatar.ready;
  const names = [
    "terrain-surface-1", "terrain-surface-3", ...avatarSpriteNames,
    ...terrainPropKinds.map(([name]) => name),
    ...(map === town
      ? [...townArt, "autumn-tree", "town-seam-rock", "terrain-surface-0", "terrain-street", "obelisk", ...wrecks.map(({ type }) => type)]
      : ["terrain-surface-2", "terrain-trail", ...species.flatMap(({ id }) => [id, id + "-elite"])]),
  ];
  let loaded = 0;
  await Promise.all(names.map(async name => {
    await waitForSprite(sprites[name]);
    report(0.6 * ++loaded / names.length, "loadingImages");
  }));
  await nextPaint();
  const ground = await bakeGround(map, async fraction => {
    report(0.6 + 0.3 * fraction, "loadingGround");
    await nextPaint();
  }).catch(error => {
    console.error("Unable to rasterize area ground", map.id, error);
    return null;
  });
  report(0.9, "loadingObjects");
  await nextPaint();
  const [warpX, warpY] = project(map.portal.x, map.portal.y);
  const objects = [
    ...terrainSprites(map),
    ...(map === town ? citySprites() : []),
    { depth: map.portal.x + map.portal.y, bounds: [warpX - 54, warpX + 54, warpY - 100, warpY + 28], draw: () => drawWarp(warpX, warpY) },
  ].filter(Boolean);
  return { ground, objects };
}

async function changeZone(next, destination, { viaWarp = false, initial = false } = {}) {
  if (!activeCharacter || sceneLoading) return false;
  const transition = { map: next, progress: 0, step: "loadingImages" };
  const report = (fraction, step) => setLoadingProgress(transition, fraction, step);
  const changedMap = !initial && next !== zone;
  sceneLoading = transition;
  locationNotice.hidden = true;
  route = [];
  marker = null;
  approachingIona = false;
  clearCombatTarget();
  unlockTarget(true);
  clearCombatEffects();
  setSitting(false,true);
  clearTimeout(actionTimer);

  if (viaWarp && !reduceMotion?.matches) {
    warpFlashUntil = performance.now() + 180;
    await new Promise(resolve => {
      const paintFlash = now => {
        if (sceneLoading !== transition || now >= warpFlashUntil) return resolve();
        frameTime = now;
        drawScene();
        requestAnimationFrame(paintFlash);
      };
      requestAnimationFrame(paintFlash);
    });
    if (sceneLoading !== transition) return false;
    warpFlashUntil = 0;
  }
  setSceneLoading(transition);
  const shownAt = performance.now();
  // Give the loading overlay a paint before preparing the map on the main thread.
  await nextPaint();
  if (sceneLoading !== transition) return false;
  if (!areaScenes.get(next)?.ground) {
    let scene;
    try {
      scene = await prepareArea(next, report);
    } catch (error) {
      console.error("Unable to prepare area", next.id, error);
      scene = { ground: null, objects: [] };
    }
    if (sceneLoading !== transition) {
      scene.ground?.image.close?.();
      return false;
    }
    areaScenes.set(next, scene);
  }

  zone = next;
  const valid = walkable(Math.floor(destination.x), Math.floor(destination.y));
  Object.assign(player, valid ? destination : next.spawn ?? next.arrival, { phase: 0 });
  minimapName.textContent = zone.name;
  clearActionStatus();
  paintProgress();
  // Paint the destination behind the opaque overlay for two frames, so first-use image
  // uploads stall here instead of on the first visible frame.
  report(0.95, "loadingObjects");
  game.dataset.loading = "reveal";
  for (let pass = 0; pass < 2; pass++) {
    drawScene();
    drawMap(overview, overviewMaps.get(zone));
    await nextPaint();
    if (sceneLoading !== transition) return false;
  }
  report(1, "loadingReady");
  // Let the bar reach 100% and stay readable on quick loads.
  const settle = reduceMotion?.matches ? 0 : 180;
  await new Promise(resolve => setTimeout(resolve, Math.max(settle, shownAt + minimumLoadingMs - performance.now())));
  if (sceneLoading !== transition) return false;
  frameTime = performance.now();
  drawScene();
  setSceneLoading(null);
  if (changedMap) showLocation();
  const mapName = zone.name;
  postChat("system", () => chatFormat(translations[language.value].chatEnter, { map: mapName }));
  placeChat();
  saveCurrentPosition();
  return true;
}

async function enterAdventure(character, saved) {
  if (activeCharacter) return;
  activeCharacter = character;
  progress = saved;
  saveActiveSession("game", character.id);
  labelSitButton();
  labelEquipment();
  refreshEquipmentArtGallery(true);
  refreshEquipmentPicker();
  progress.hp = Math.min(maximumHp(), saved.hp || maximumHp());
  player.direction = saved.direction;
  idle1StartedAt = undefined;
  resetMonsters();
  for (const [code, slot] of slotsByCode) {
    const skill = progress.hotbar[code];
    slot.skill = skills.has(skill) ? skill : null;
    updateSkillSlot(slot);
  }
  document.querySelector("#launcher").hidden = true;
  game.hidden = false;
  updateLayout();
  resizeScene();
  const map = saved.map === field.id ? field : town;
  const entered = await changeZone(map, { x: saved.x, y: saved.y }, { initial: true });
  if (!entered || activeCharacter !== character) return;
  refreshEquipmentPortrait();
  if (!browserSaveAvailable) showAction(translations[language.value].saveUnavailable);
}

function returnToRoster() {
  saveCurrentPosition();
  warpFlashUntil = 0;
  setSceneLoading(null);
  activeCharacter = null;
  clearChat();
  setSitting(false,true);
  labelSitButton();
  route = [];
  marker = null;
  approachingIona = false;
  ionaButton.hidden = true;
  clearCombatTarget();
  unlockTarget(true);
  editMode = false;
  editButton.setAttribute("aria-pressed", "false");
  setGameMenu(false);
  setEquipmentMode("gear");
  for (const panel of panels) if (!panel.hidden) setPanel(panel, false);
  game.hidden = true;
  document.querySelector("#launcher").hidden = false;
  showLauncher("select-character");
}

function makeMapBackdrop({ width, height }, mapZone) {
  const backdrop = document.createElement("canvas");
  backdrop.width = width;
  backdrop.height = height;
  const map = backdrop.getContext("2d");
  const scale = Math.min(width / (mapZone.width + 4), height / (mapZone.height + 4));
  const left = (width - mapZone.width * scale) / 2;
  const top = (height - mapZone.height * scale) / 2;
  map.fillStyle = "#735761";
  map.fillRect(0, 0, width, height);
  map.save();
  map.translate(left, top);
  map.scale(scale, scale);
  map.fillStyle = mapZone === town ? "#bc917f" : "#9a788a";
  map.fillRect(0, 0, mapZone.width, mapZone.height);
  map.strokeStyle = mapZone === town ? "#ecccac" : "#dcaaa4";
  map.lineCap = "round";
  for (const { points, width: pathWidth } of mapZone === town ? streets : fieldTrails) {
    map.beginPath();
    traceStreet(map, points);
    map.lineWidth = pathWidth;
    map.stroke();
  }
  if (mapZone === town) {
    for (const { x, y, w, d, roof } of buildings) {
      map.fillStyle = roof;
      map.fillRect(x, y, w, d);
    }
    map.fillStyle = "#e4b498";
    for (const { x, y, w, d } of wrecks) map.fillRect(x, y, w, d);
    map.strokeStyle = "#e4b980";
    map.lineWidth = 0.25;
    map.strokeRect(landingPad.x, landingPad.y, landingPad.w, landingPad.d);
    map.fillStyle = "#fff0ce";
    map.fillRect(beacon.x - 1.2, beacon.y - 1.2, 2.4, 2.4);
  }
  map.fillStyle = "#dac5d8";
  map.beginPath();
  map.arc(mapZone.portal.x, mapZone.portal.y, 1.1, 0, Math.PI * 2);
  map.fill();
  map.restore();
  return { backdrop, scale, left, top };
}

const overviewMaps = new Map([town, field].map(mapZone => [mapZone, makeMapBackdrop(overview, mapZone)]));
const expandedMaps = new Map([town, field].map(mapZone => [mapZone, makeMapBackdrop(largeMap, mapZone)]));
const mapDrawingState = new WeakMap();
function invalidateMapFont() {
  mapDrawingState.delete(overview);
  mapDrawingState.delete(largeMap);
}

function syncCanvasFont() {
  const next = getComputedStyle(document.documentElement).getPropertyValue("--game-font").trim();
  if (next === gameFont) return;
  gameFont = next;
  invalidateMapFont();
  document.fonts?.load(`600 16px ${gameFont}`, "Gadolinium").then(invalidateMapFont, () => {});
}

const zoomLevels = [2.6, 1.65, 1, 0.78, 0.56];
const zoomIn = document.querySelector("#zoom-in");
const zoomOut = document.querySelector("#zoom-out");
const zoomLabel = document.querySelector("#zoom-level");
let mapZoom = 2;

function drawWorldMap(map, width, height) {
  map.fillStyle = "#584957";
  map.fillRect(0, 0, width, height);
  for (let index = 0; index < 31; index++) {
    map.fillStyle = index % 4 ? "#a38395" : "#ebbdba";
    map.fillRect(noise(index, 1) * width, noise(index, 2) * height, width / 230, width / 230);
  }
  const centerX = width * 0.5;
  const centerY = height * 0.43;
  map.strokeStyle = "#bd958e";
  for (const radius of [0.11, 0.18, 0.25]) {
    map.beginPath();
    map.ellipse(centerX, centerY, width * radius, height * radius * 0.84, -0.26, 0, Math.PI * 2);
    map.stroke();
  }
  map.beginPath();
  map.arc(centerX + width * 0.135, centerY - height * 0.14, width * 0.021, 0, Math.PI * 2);
  map.fillStyle = "#f1d197";
  map.fill();
  map.fillStyle = "#f3ddbc";
  map.textAlign = "center";
  map.font = `600 ${Math.round(width / 20)}px ${gameFont}`;
  map.fillText("Gadolinium", centerX, height * 0.84);
}

function drawMap(element, { backdrop, scale, left, top }) {
  const worldMap = mapZoom === zoomLevels.length;
  const previous = mapDrawingState.get(element);
  if (previous && previous.backdrop === backdrop && previous.zoom === mapZoom
    && (worldMap || (previous.x === player.x && previous.y === player.y))) return;
  mapDrawingState.set(element, { backdrop, zoom: mapZoom, x: player.x, y: player.y });
  const map = element.getContext("2d");
  const { width, height } = element;
  if (worldMap) {
    drawWorldMap(map, width, height);
    return;
  }
  const zoom = zoomLevels[mapZoom];
  const playerX = left + player.x * scale;
  const playerY = top + player.y * scale;
  const originX = width / 2 - (zoom > 1 ? playerX : width / 2) * zoom;
  const originY = height / 2 - (zoom > 1 ? playerY : height / 2) * zoom;
  map.fillStyle = "#735761";
  map.fillRect(0, 0, width, height);
  map.drawImage(backdrop, originX, originY, width * zoom, height * zoom);
  map.beginPath();
  map.arc(originX + playerX * zoom, originY + playerY * zoom, Math.max(2.5, scale * 0.48), 0, Math.PI * 2);
  map.fillStyle = "#ffdda0";
  map.fill();
  map.strokeStyle = "#654950";
  map.stroke();
}

function frame(now) {
  const delta = Math.min((now - previousTime) / 1000, 0.05);
  previousTime = now;
  frameTime = now;
  if (activeCharacter && !game.hidden && !sceneLoading) {
    if (reduceMotion?.matches || now >= combatHitStopUntil) {
      movePlayer(delta);
      if (!sceneLoading) updateCombat(delta);
    }
    if (!sceneLoading) {
      drawScene();
      updateMonsterPanel(delta);
      drawMap(overview, overviewMaps.get(zone));
      if (!document.querySelector("#map").hidden) {
        drawMap(largeMap, expandedMaps.get(zone));
        const detail = mapZoom === zoomLevels.length ? "World Map" : zone.name + " · X " + player.x.toFixed(1) + " · Y " + player.y.toFixed(1);
        if (coords.textContent !== detail) coords.textContent = detail;
      }
    }
  }
  requestAnimationFrame(frame);
}

function updateMapZoom() {
  zoomLabel.textContent = translations[language.value].zoomLevels[mapZoom];
  zoomIn.disabled = mapZoom === 0;
  zoomOut.disabled = mapZoom === zoomLevels.length;
}

zoomIn.addEventListener("click", () => {
  mapZoom = Math.max(0, mapZoom - 1);
  updateMapZoom();
});
zoomOut.addEventListener("click", () => {
  mapZoom = Math.min(zoomLevels.length, mapZoom + 1);
  updateMapZoom();
});

function updateLocationText() {
  const strings = translations[language.value];
  zoneLabel.textContent = zone.name;
  locationDirection.textContent = strings[zone === town ? "welcomeTown" : "welcomeField"];
  zoneTag.textContent = strings[zone === town ? "town" : "fieldTag"];
  if (language.value === "th") {
    zoneLabel.textContent = zone === town ? "แกโดลิเนียม" : "ทุ่งแกโดลิเนียม 01";
    locationDirection.textContent = zone === town ? "ขอต้อนรับเข้าสู่" : "เขตนอกเมืองแกโดลิเนียม";
    zoneTag.textContent = zone === town ? "นิคมใหม่ของโลก" : "เลเวลที่แนะนำ 1-10";
  }
  canvas.setAttribute("aria-label", zone.name + " · " + strings[zone === town ? "townHint" : "fieldHint"]);
}

function showLocation() {
  updateLocationText();
  locationNotice.dataset.zone = zone === town ? "town" : "field";
  clearTimeout(fadeLocation);
  clearTimeout(hideLocation);
  locationNotice.hidden = false;
  locationNotice.classList.remove("is-fading");
  const duration = zone === town ? 3250 : 2350;
  fadeLocation = setTimeout(() => locationNotice.classList.add("is-fading"), duration);
  hideLocation = setTimeout(() => { locationNotice.hidden = true; }, duration + 650);
}

const rowKeys = [
  [["1", "Digit1"], ["2", "Digit2"], ["3", "Digit3"], ["4", "Digit4"], ["5", "Digit5"], ["6", "Digit6"],
    ["7", "Digit7"], ["8", "Digit8"], ["9", "Digit9"], ["0", "Digit0"]],
  [["Q", "KeyQ"], ["W", "KeyW"], ["E", "KeyE"], ["R", "KeyR"], ["T", "KeyT"], ["Y", "KeyY"],
    ["U", "KeyU"], ["I", "KeyI"], ["O", "KeyO"], ["P", "KeyP"], ["[", "BracketLeft"]],
  [["A", "KeyA"], ["S", "KeyS"], ["D", "KeyD"], ["F", "KeyF"], ["G", "KeyG"], ["H", "KeyH"],
    ["J", "KeyJ"], ["K", "KeyK"], ["L", "KeyL"], [";", "Semicolon"], ["'", "Quote"]],
];
// Row 1 holds 10 keys plus the fixed TABS button; rows 2 and 3 hold 11 keys each.
const skills = new Map([["scan", "◇"], ["flare", "✦"], ["shield", "◈"], ["sprint", "➤"]]);
const skillRows = document.querySelector("#skill-rows");
const hotbarTabs = document.querySelector("#hotbar-tabs");
let visibleHotbarRows = 1;
const skillsPanel = document.querySelector("#skills");
const skillList = document.querySelector("#skill-list");
const skillEditor = document.querySelector("#skill-editor");
const slotHint = document.querySelector("#editing-slot");
const choices = document.querySelector("#skill-choices");
const editButton = document.querySelector("#edit-slot");
const actionStatus = document.querySelector("#action-status");
const slotsByCode = new Map();
let editingSlot = null;
let editMode = false;
let actionTimer;

function updateSkillSlot(slot) {
  const strings = translations[language.value];
  const label = `${slot.key} · ${strings[slot.skill ?? "emptySkill"]}`;
  slot.icon.textContent = skills.get(slot.skill) ?? "+";
  slot.button.classList.toggle("is-empty", !slot.skill);
  slot.button.setAttribute("aria-label", label);
  slot.button.title = label;
}

function editSkillSlot(slot) {
  if (editingSlot) editingSlot.button.setAttribute("aria-expanded", "false");
  editingSlot = slot;
  slot.button.setAttribute("aria-expanded", "true");
  slotHint.textContent = `${translations[language.value].chooseSkill} ${slot.key}`;
  skillList.hidden = true;
  skillEditor.hidden = false;
  setPanel(skillsPanel, true, slot.button);
  choices.querySelector("button").focus();
}

function useSkillSlot(slot) {
  if (!slot.skill || slot.button.closest(".skill-row").hidden) return;
  const strings = translations[language.value];
  showAction(`${strings.usedSkill} ${strings[slot.skill]}`);
  slot.button.classList.add("is-active");
  clearTimeout(slot.flash);
  slot.flash = setTimeout(() => slot.button.classList.remove("is-active"), 280);
}

for (const [rowIndex, keys] of rowKeys.entries()) {
  const row = document.createElement("div");
  row.className = "skill-row";
  row.id = "skill-row-" + (rowIndex + 1);
  row.hidden = rowIndex > 0;
  for (const [key, code] of keys) {
    const button = document.createElement("button");
    button.className = "skill-slot";
    button.type = "button";
    button.setAttribute("aria-controls", "skills");
    button.setAttribute("aria-expanded", "false");
    const binding = document.createElement("kbd");
    binding.textContent = key;
    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    button.append(binding, icon);
    row.append(button);
    const slot = { key, code, button, icon, skill: null, flash: null };
    slotsByCode.set(code, slot);
    button.addEventListener("click", () => {
      if (editMode || !slot.skill) editSkillSlot(slot);
      else useSkillSlot(slot);
    });
    button.addEventListener("contextmenu", event => {
      event.preventDefault();
      editSkillSlot(slot);
    });
  }
  if (rowIndex === 0) row.append(hotbarTabs);
  skillRows.append(row);
}

for (const choice of [...skills.keys(), "clearSkill"]) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.text = choice;
  button.addEventListener("click", () => {
    if (!editingSlot) return;
    const slot = editingSlot;
    slot.skill = choice === "clearSkill" ? null : choice;
    progress.hotbar[slot.code] = slot.skill;
    saveCurrentPosition();
    updateSkillSlot(slot);
    setPanel(skillsPanel, false);
    slot.button.focus();
  });
  choices.append(button);
  if (skills.has(choice)) {
    const item = document.createElement("li");
    const icon = document.createElement("b");
    icon.textContent = skills.get(choice);
    icon.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.dataset.text = choice;
    item.append(icon, label);
    skillList.append(item);
  }
}

hotbarTabs.addEventListener("click", () => {
  visibleHotbarRows = visibleHotbarRows % skillRows.children.length + 1;
  for (const [index, row] of Array.from(skillRows.children).entries()) {
    row.hidden = index >= visibleHotbarRows;
  }
  const allVisible = visibleHotbarRows === skillRows.children.length;
  hotbarTabs.querySelector("strong").textContent = allVisible ? "ALL" : `${visibleHotbarRows}/3`;
  const nextRows = allVisible ? 1 : visibleHotbarRows + 1;
  hotbarTabs.setAttribute("aria-label", `Hotkey tabs ${visibleHotbarRows} of 3. Show ${nextRows} rows`);
});

editButton.addEventListener("click", () => {
  editMode = !editMode;
  editButton.setAttribute("aria-pressed", String(editMode));
  if (editMode) closePanel(settingsPanel);
});

window.addEventListener("keydown", event => {
  if (!activeCharacter || sceneLoading || archetypeDialog.open || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "Tab" && zone === field
    && !event.target.closest?.("input, select, textarea, [contenteditable], .panel, .menu-items, .chat-panel")) {
    event.preventDefault();
    cycleTarget(event.shiftKey);
    return;
  }
  if (event.key === "Escape" && !event.defaultPrevented && (lockedTarget || attackTarget)
    && !event.target.closest?.("input, select, textarea, .panel, .menu-items")) {
    event.preventDefault();
    clearCombatTarget();
    unlockTarget();
    return;
  }
  if (event.key === "Escape" && !event.defaultPrevented) {
    event.preventDefault();
    setGameMenu(false);
    if (settingsPanel.hidden) {
      setPanel(settingsPanel, true, document.activeElement);
      settingsPanel.querySelector(".close").focus();
    } else {
      closePanel(settingsPanel);
    }
    return;
  }
  if (event.target.closest?.("input, select, textarea, [contenteditable]")) return;
  if (event.code === "KeyX" && canSit()) {
    event.preventDefault();
    toggleSitting();
    return;
  }
  const slot = slotsByCode.get(event.code);
  if (slot) useSkillSlot(slot);
});

function translate() {
  const strings = translations[language.value];
  document.documentElement.lang = language.value;
  syncCanvasFont();
  loginLanguage.value = language.value;
  labelSitButton();
  document.querySelectorAll("[data-text]").forEach(element => {
    element.textContent = strings[element.dataset.text];
  });
  document.querySelectorAll("[data-label]").forEach(element => {
    const label = strings[element.dataset.label];
    element.setAttribute("aria-label", label);
    if (element.matches("button, select")) element.title = label;
  });
  orientation.textContent = strings[game.dataset.layout];
  theme.textContent = strings[document.documentElement.dataset.theme === "light" ? "showLight" : "showDim"];
  updateLocationText();
  updateLoadingText();
  updateMapZoom();
  updateLauncherLabels();
  labelEquipment();
  refreshEquipmentArtGallery();
  renderEquippedSlots();
  refreshEquipmentPicker();
  const selectedArchetype = archetypeChoice.value;
  archetypeChoice.replaceChildren(
    new Option(strings.chooseArchetype, "", true, true),
    ...promotionJobs.map(job => new Option(strings[job], job)),
  );
  archetypeChoice.options[0].disabled = true;
  archetypeChoice.value = selectedArchetype;
  if (archetypeDialog.open) updateArchetypeDialog();
  paintProgress();
  labelChat();
  if (panelMonster) labelMonsterPanel(panelMonster);
  if (activeCharacter) clearActionStatus();
  for (const slot of slotsByCode.values()) updateSkillSlot(slot);
  if (editingSlot) slotHint.textContent = `${strings.chooseSkill} ${editingSlot.key}`;
}

function updateLayout() {
  const native = innerWidth >= innerHeight ? "landscape" : "portrait";
  game.dataset.native = native;
  game.dataset.layout = layoutOverride ?? native;
  orientation.textContent = translations[language.value][game.dataset.layout];
}

function resizeScene() {
  const { width, height } = game.getBoundingClientRect();
  const pixelRatio = Math.min(devicePixelRatio || 1, 2);
  const zoom = Math.max(0.68, Math.min(1.32, width / 1050 + 0.23, height / 500)) * cameraLevels[cameraLevel];
  viewport = { width, height, pixelRatio, zoom };
  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  for (const panel of panels) {
    if (!panel.hidden && panel !== attachedPanel) boundPanel(panel, panel.offsetLeft, panel.offsetTop, panel.offsetWidth, panel.offsetHeight);
  }
  placeAttachedPanel(true);
}

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

function setGameMenu(open) {
  menuItems.hidden = !open;
  menuToggle.setAttribute("aria-expanded", String(open));
  showMenuPage("home");
}

function showMenuPage(page) {
  for (const group of menuPages) group.hidden = group.dataset.menuPage !== page;
  for (const button of menuPages[0].querySelectorAll("[data-menu]")) {
    button.setAttribute("aria-expanded", String(button.dataset.menu === page));
  }
}

menuToggle.addEventListener("click", () => {
  setGameMenu(menuItems.hidden);
  if (!menuItems.hidden) menuPages[0].querySelector("button").focus();
});

for (const button of menuItems.querySelectorAll("[data-menu]")) {
  button.addEventListener("click", () => {
    const page = button.dataset.menu;
    const previous = button.closest("[data-menu-page]").dataset.menuPage;
    showMenuPage(page);
    const next = menuPages.find(group => group.dataset.menuPage === page);
    (page === "home" ? next.querySelector(`[data-menu="${previous}"]`) : next.querySelector("button")).focus();
  });
}

game.addEventListener("pointerdown", event => {
  if (!menuItems.hidden && !event.target.closest(".game-menu")) setGameMenu(false);
}, { capture: true });

function showPanelPage(panel, page) {
  for (const button of panel.querySelectorAll("[data-page]")) {
    button.setAttribute("aria-pressed", String(button.dataset.page === page));
  }
  for (const group of panel.querySelectorAll("[data-content]")) group.hidden = group.dataset.content !== page;
}

for (const button of game.querySelectorAll("[data-page]")) {
  button.addEventListener("click", () => showPanelPage(button.closest(".panel"), button.dataset.page));
}

function renderEquipmentBag() {
  const bag = document.querySelector("#equipment-bag-items");
  if (!bag) return;
  bag.replaceChildren();
  const items = Array.isArray(progress.equipmentBag) ? progress.equipmentBag : [];
  for (const id of items) {
    const item = getEquipmentItem(typeof id === "string" ? id : id?.itemId);
    if (!item) continue;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "equipment-bag-item";
    button.draggable = true;
    button.dataset.equipmentId = item.id;
    const icon = document.createElement("span");
    icon.className = "equipment-bag-icon";
    icon.setAttribute("aria-hidden", "true");
    const canvas = document.createElement("canvas");
    setEquipmentIcon(canvas, item);
    icon.append(canvas);
    const label = document.createElement("span");
    label.textContent = equipmentItemLabel(item, translations[language.value]);
    button.setAttribute("aria-label", label.textContent);
    button.append(icon, label);
    bag.append(button);
  }
  document.querySelector("#equipment-bag-empty").hidden = items.length > 0;
}

const equipmentArtLevels = {
  beginner: ["01"],
  fighter: ["10", "25", "50"],
  ranger: ["10", "25", "50"],
  spellcaster: ["10", "25", "50"],
  supporter: ["10", "25", "50"],
};

const equipmentAtlasImages = new Map();

function setEquipmentIcon(canvas, item) {
  if (!item) {
    canvas.hidden = true;
    delete canvas.dataset.itemId;
    return;
  }
  if (canvas.dataset.itemId === item.id) return;
  let atlas = equipmentAtlasImages.get(item.atlas);
  if (!atlas) {
    atlas = new Image();
    equipmentAtlasImages.set(item.atlas, atlas);
    atlas.addEventListener("load", () => {
      renderEquippedSlots();
      renderEquipmentBag();
    }, { once: true });
    atlas.src = item.atlas;
  }
  if (!atlas.complete || !atlas.naturalWidth) {
    canvas.hidden = true;
    delete canvas.dataset.itemId;
    return;
  }
  drawEquipmentIcon(canvas, item, atlas);
  canvas.dataset.itemId = item.id;
  canvas.hidden = false;
}

function equipmentSlotLabelKey(slot) {
  return slot === "weapon" ? "equipmentWeapon" : slot === "shield" ? "shieldSlot" : slot;
}

function renderEquippedSlots() {
  const strings = translations[language.value];
  for (const element of document.querySelectorAll("[data-equipment-slot]")) {
    const slot = element.dataset.equipmentSlot;
    const id = progress.equipment?.[slot];
    const item = getEquipmentItem(id);
    const label = element.querySelector(":scope > span");
    const art = element.querySelector(".equipment-slot-art");
    const symbol = art?.querySelector("span");
    const canvas = art?.querySelector("canvas");
    if (!label || !canvas || !symbol) continue;
    element.toggleAttribute("data-equipped", Boolean(item));
    element.draggable = Boolean(item);
    element.setAttribute("aria-label", item ? equipmentItemLabel(item, strings) : strings[equipmentSlotLabelKey(slot)]);
    label.textContent = item ? equipmentItemLabel(item, strings) : strings[equipmentSlotLabelKey(slot)];
    setEquipmentIcon(canvas, item);
    symbol.hidden = !canvas.hidden;
  }
}

function refreshEquipmentArtGallery(followCharacter = false) {
  const jobSelect = document.querySelector("#equipment-art-job");
  const levelSelect = document.querySelector("#equipment-art-level");
  const image = document.querySelector("#equipment-art-image");
  const caption = document.querySelector("#equipment-art-caption");
  if (!jobSelect || !levelSelect || !image || !caption) return;
  const jobs = Object.keys(equipmentArtLevels);
  const previousJob = jobSelect.value;
  const selectedJob = followCharacter || !jobs.includes(previousJob)
    ? (equipmentArtLevels[progress?.job] ? progress.job : "beginner")
    : previousJob;
  const strings = translations[language.value];
  jobSelect.replaceChildren(...jobs.map(job => {
    const option = document.createElement("option");
    option.value = job;
    option.textContent = strings[job];
    return option;
  }));
  jobSelect.value = selectedJob;

  const levels = equipmentArtLevels[selectedJob];
  const previousLevel = levelSelect.value;
  levelSelect.replaceChildren(...levels.map(level => {
    const option = document.createElement("option");
    option.value = level;
    option.textContent = `Lv. ${Number(level)}`;
    return option;
  }));
  const level = levels.includes(previousLevel) ? previousLevel : levels[0];
  levelSelect.value = level;
  image.src = `sprites/equipment-basics/equipment-${selectedJob}-lv${level}.png`;
  image.alt = `${strings[selectedJob]} · Lv. ${Number(level)} · ${strings.equipmentArtTitle}`;
  caption.textContent = `${strings[selectedJob]} · Lv. ${Number(level)}`;
}

function refreshEquipmentPicker() {
  const slotSelect = document.querySelector("#equipment-select-slot");
  const kindSelect = document.querySelector("#equipment-select-kind");
  const levelSelect = document.querySelector("#equipment-select-level");
  const tierSelect = document.querySelector("#equipment-select-tier");
  const addButton = document.querySelector("#equipment-add-item");
  if (!slotSelect || !kindSelect || !levelSelect || !tierSelect || !addButton) return;
  const job = progress.job;
  const jobItems = [...equipmentItemCatalog.values()].filter(item => item.job === job);
  const slots = [...new Set(jobItems.map(item => item.slot))];
  const oldSlot = slotSelect.value;
  slotSelect.replaceChildren(...slots.map(slot => {
    const option = document.createElement("option");
    option.value = slot;
    option.textContent = translations[language.value][equipmentSlotLabelKey(slot)];
    return option;
  }));
  slotSelect.value = slots.includes(oldSlot) ? oldSlot : "weapon";
  const levels = equipmentLevelSets[job];
  const oldLevel = levelSelect.value;
  levelSelect.replaceChildren(...levels.map(level => {
    const option = document.createElement("option");
    option.value = String(level);
    option.textContent = `Lv. ${level}`;
    return option;
  }));
  levelSelect.value = levels.includes(Number(oldLevel)) ? oldLevel : String(levels[0]);
  const oldTier = tierSelect.value;
  tierSelect.replaceChildren(...[1, 2, 3, 4, 5].map(tier => {
    const option = document.createElement("option");
    option.value = String(tier);
    option.textContent = `${"★".repeat(tier)}`;
    return option;
  }));
  tierSelect.value = ["1", "2", "3", "4", "5"].includes(oldTier) ? oldTier : "1";

  const kinds = jobItems.filter(item => item.slot === slotSelect.value && item.level === Number(levelSelect.value) && item.tier === Number(tierSelect.value));
  const oldKind = kindSelect.value;
  kindSelect.replaceChildren(...kinds.map(item => {
    const option = document.createElement("option");
    option.value = item.id;
    const baseName = translations[language.value][item.nameKey] ?? item.nameKey;
    const setName = item.variant ? ` · ${item.variant.replace("set", "Set ")}` : "";
    option.textContent = `${baseName}${setName}`;
    return option;
  }));
  if (kinds.some(item => item.id === oldKind)) kindSelect.value = oldKind;
  const selected = getEquipmentItem(kindSelect.value);
  const alreadyOwned = selected && (progress.equipmentBag.includes(selected.id) || Object.values(progress.equipment ?? {}).includes(selected.id));
  addButton.disabled = !selected || selected.level > progress.baseLevel || alreadyOwned;
  addButton.title = selected && selected.level > progress.baseLevel ? translations[language.value].equipmentLevelRequired : "";
}

function addSelectedEquipmentToBag() {
  const id = document.querySelector("#equipment-select-kind").value;
  const item = getEquipmentItem(id);
  if (!item || item.level > progress.baseLevel || progress.equipmentBag.includes(id) || Object.values(progress.equipment ?? {}).includes(id)) return;
  progress.equipmentBag.push(id);
  saveEquipmentLoadout();
  refreshEquipmentPicker();
  showAction(translations[language.value].equipmentAdded);
}

document.querySelector("#equipment-art-job").addEventListener("change", () => refreshEquipmentArtGallery());
document.querySelector("#equipment-art-level").addEventListener("change", () => refreshEquipmentArtGallery());
for (const id of ["equipment-select-slot", "equipment-select-kind", "equipment-select-level", "equipment-select-tier"]) {
  document.querySelector(`#${id}`).addEventListener("change", () => refreshEquipmentPicker());
}
document.querySelector("#equipment-add-item").addEventListener("click", addSelectedEquipmentToBag);

function saveEquipmentLoadout() {
  progress.offhand = progress.weapon === "unarmed" ? "" : shieldForWeapon(progress.job, progress.weapon);
  normalizeLoadout(progress);
  writeSave("character:" + activeCharacter.id, progress);
  refreshEquipmentPortrait();
  renderEquippedSlots();
  refreshEquipmentPicker();
  paintProgress();
}

function equipEquipmentFromBag(id, targetSlot = "") {
  const index = progress.equipmentBag.indexOf(id);
  const item = getEquipmentItem(id);
  const slot = targetSlot || item?.slot;
  if (index < 0 || !item || item.job !== progress.job || slot !== item.slot) return;
  if (item.level > progress.baseLevel) { showAction(translations[language.value].equipmentLevelRequired); return; }
  if (item.slot === "shield" && weaponTypes[progress.weapon]?.twoHanded) return;
  const previous = progress.equipment[slot];
  if (previous && previous !== id) progress.equipmentBag.push(previous);
  progress.equipmentBag.splice(index, 1);
  progress.equipment[slot] = id;
  if (slot === "weapon") {
    progress.weapon = item.family;
    if (item.hands === 2 && progress.equipment.shield) {
      progress.equipmentBag.push(progress.equipment.shield);
      delete progress.equipment.shield;
    }
  }
  if (slot === "shield") progress.offhand = shieldForWeapon(progress.job, progress.weapon);
  saveEquipmentLoadout();
}

function unequipEquipmentSlot(slot) {
  const id = progress.equipment?.[slot];
  if (!id) return;
  progress.equipmentBag.push(id);
  delete progress.equipment[slot];
  if (slot === "weapon") { progress.weapon = "unarmed"; progress.offhand = ""; }
  if (slot === "shield") progress.offhand = "";
  saveEquipmentLoadout();
}

game.addEventListener("dragstart", event => {
  const slot = event.target.closest("[data-equipment-slot]");
  const item = event.target.closest(".equipment-bag-item");
  const slotName = slot?.dataset.equipmentSlot;
  const slotId = slotName && progress.equipment?.[slotName];
  const payload = slotId
    ? { source: "slot", slot: slotName, id: slotId }
    : item ? { source: "bag", id: item.dataset.equipmentId } : null;
  if (!payload) { event.preventDefault(); return; }
  event.dataTransfer.setData("text/plain", JSON.stringify(payload));
  event.dataTransfer.effectAllowed = "move";
});

game.addEventListener("dragover", event => {
  if (event.target.closest("[data-equipment-slot], [data-equipment-bag]")) event.preventDefault();
});

game.addEventListener("drop", event => {
  const slot = event.target.closest("[data-equipment-slot]");
  const bag = event.target.closest("[data-equipment-bag]");
  if (!slot && !bag) return;
  event.preventDefault();
  let item;
  try { item = JSON.parse(event.dataTransfer.getData("text/plain")); } catch { return; }
  if (slot && item.source === "bag") equipEquipmentFromBag(item.id, slot.dataset.equipmentSlot);
  if (bag && item.source === "slot") unequipEquipmentSlot(item.slot);
});

document.querySelector("#equipment-bag-items").addEventListener("click", event => {
  const item = event.target.closest(".equipment-bag-item");
  if (item) equipEquipmentFromBag(item.dataset.equipmentId);
});

function activateEquipmentSlot(event) {
  if (event.type === "keydown" && !["Enter", " "].includes(event.key)) return;
  if (event.type === "keydown") event.preventDefault();
  unequipEquipmentSlot(event.currentTarget.dataset.equipmentSlot);
}
for (const slot of document.querySelectorAll("[data-equipment-slot]")) {
  slot.addEventListener("click", activateEquipmentSlot);
  slot.addEventListener("keydown", activateEquipmentSlot);
}

function setEquipmentMode(mode) {
  const costume = mode === "costume";
  characterPanel.toggleAttribute("data-costume", costume);
  document.querySelector("#weapon-control").hidden = costume;
  document.querySelector("#costume-empty").hidden = !costume;
  for (const button of characterPanel.querySelectorAll("[data-equipment-mode]")) {
    button.setAttribute("aria-pressed", String(button.dataset.equipmentMode === mode));
  }
}

for (const button of characterPanel.querySelectorAll("[data-equipment-mode]")) {
  button.addEventListener("click", () => setEquipmentMode(button.dataset.equipmentMode));
}

function boundPanel(panel, x, y, width, height) {
  const margin = 8;
  const rail = panel === characterPanel ? characterActions.offsetWidth : 0;
  const railHeight = panel === characterPanel ? characterActions.offsetTop + characterActions.offsetHeight : 0;
  const detailSpace = rail && attachedPanel && !characterPanel.inert && game.clientWidth > 715 ? 155 : 0;
  const availableWidth = game.clientWidth - margin * 2 - rail - detailSpace;
  const availableHeight = game.clientHeight - margin * 2;
  const minWidth = panel === attachedPanel ? 145 : panel === characterPanel ? 180 : 175;
  const panelWidth = clamp(width, Math.min(minWidth, availableWidth), availableWidth);
  const contentSized = panel.id === "status" || panel === characterPanel;
  const panelHeight = contentSized ? height : clamp(height, Math.min(110, availableHeight), availableHeight);
  panel.style.width = `${panelWidth}px`;
  panel.style.height = contentSized ? "auto" : `${panelHeight}px`;
  panel.style.left = `${clamp(x, margin, game.clientWidth - panelWidth - rail - detailSpace - margin)}px`;
  const renderedHeight = contentSized ? panel.offsetHeight : panelHeight;
  panel.style.top = `${clamp(y, margin, game.clientHeight - Math.max(renderedHeight, railHeight) - margin)}px`;
}

function coverCharacter(covered) {
  characterPanel.inert = covered;
  characterPanel.toggleAttribute("data-covered", covered);
}

function placeAttachedPanel(alignGroup = false) {
  if (!attachedPanel) return;
  const desiredWidth = Math.min(attachedWidth, game.clientWidth - 16);
  const rail = characterActions.offsetWidth;
  const gap = 10;
  const groupWidth = characterPanel.offsetWidth + rail + gap + desiredWidth;
  const beside = game.clientWidth > 715 && groupWidth <= game.clientWidth - 16;
  if (beside && alignGroup) characterPanel.style.left = `${Math.max(8, (game.clientWidth - groupWidth) / 2)}px`;
  const x = characterPanel.offsetLeft + characterPanel.offsetWidth + characterActions.offsetWidth + 10;
  const room = game.clientWidth - x - 8;
  const width = beside ? Math.min(desiredWidth, room) : desiredWidth;
  const left = beside ? x : (game.clientWidth - width) / 2;
  boundPanel(attachedPanel, left, characterPanel.offsetTop + (beside ? 50 : 0), width, attachedPanel.offsetHeight);
  attachedPanel.toggleAttribute("data-character-back", !beside);
  coverCharacter(!beside);
}

function detachPanel() {
  attachedPanel.removeAttribute("data-character-back");
  attachedPanel = null;
  if (characterStandalonePosition) {
    const { left, top } = characterStandalonePosition;
    characterStandalonePosition = null;
    boundPanel(characterPanel, left, top, characterPanel.offsetWidth, characterPanel.offsetHeight);
  }
  coverCharacter(false);
}

function setPanel(panel, open, opener) {
  if (!open && panel === characterPanel && attachedPanel) setPanel(attachedPanel, false);
  if (open && !characterPanel.hidden && ["status", "inventory", "skills"].includes(panel.id) && attachedPanel !== panel) {
    if (attachedPanel) setPanel(attachedPanel, false);
    standalonePanelStyle = panel.style.cssText;
    characterStandalonePosition = { left: characterPanel.offsetLeft, top: characterPanel.offsetTop };
    panel.hidden = false;
    attachedPanel = panel;
    attachedWidth = Math.max(260, panel.offsetWidth);
  }
  panel.hidden = !open;
  if (panel.id === "status" && !open) clearStatDraft();
  if (panel.id === "status" && open) paintStatPanel();
  for (const button of windowButtons) {
    if (button.dataset.window === panel.id && button.hasAttribute("aria-expanded")) {
      button.setAttribute("aria-expanded", String(open));
    }
  }
  if (!open) {
    panelOpeners.delete(panel);
    if (panel === attachedPanel) {
      panel.style.cssText = standalonePanelStyle;
      detachPanel();
    }
    if (panel === skillsPanel && editingSlot) {
      editingSlot.button.setAttribute("aria-expanded", "false");
      editingSlot = null;
      skillList.hidden = false;
      skillEditor.hidden = true;
    }
    return;
  }
  if (opener) panelOpeners.set(panel, opener);
  if (panel !== attachedPanel) {
    const centered = panel === characterPanel || panel === settingsPanel;
    const narrowCharacter = panel === characterPanel && game.clientWidth <= 715;
    const rail = narrowCharacter ? characterActions.offsetWidth : 0;
    const index = panels.indexOf(panel);
    const startX = centered ? (game.clientWidth - panel.offsetWidth - rail) / 2 : index % 2 ? game.clientWidth - panel.offsetWidth - 24 : 24;
    let startY = centered ? (game.clientHeight - panel.offsetHeight - 55) / 2 : 130 + Math.floor(index / 2) * 22;
    if (narrowCharacter) {
      const belowMap = Math.max(118, minimap.offsetTop + minimap.offsetHeight + 8);
      startY = game.clientHeight < 500 ? 8 : Math.min(belowMap, game.clientHeight - panel.offsetHeight - 88);
    }
    const x = panel.style.left ? panel.offsetLeft : startX;
    const y = panel.style.top ? panel.offsetTop : startY;
    boundPanel(panel, x, y, panel.offsetWidth, panel.offsetHeight);
  }
  placeAttachedPanel(true);
  panel.style.zIndex = ++frontPanel;
}

function closePanel(panel) {
  const opener = panelOpeners.get(panel);
  setPanel(panel, false);
  if (opener?.matches("button, select, input") && opener.getClientRects().length && !opener.closest("[inert]")) opener.focus();
  else menuToggle.focus();
}

for (const button of windowButtons) {
  button.addEventListener("click", () => {
    const panel = document.getElementById(button.dataset.window);
    const page = button.dataset.openPage;
    const fromMenu = menuItems.contains(button);
    if (fromMenu) setGameMenu(false);
    if (panel === characterPanel && characterPanel.inert) {
      closePanel(attachedPanel);
    } else if (!panel.hidden && !page && (!characterActions.contains(button) || panel === attachedPanel)) {
      closePanel(panel);
    } else {
      if (page) showPanelPage(panel, page);
      setPanel(panel, true, fromMenu ? menuToggle : button);
      panel.querySelector(".close").focus();
    }
  });
}

for (const panel of panels) {
  panel.addEventListener("pointerdown", () => { panel.style.zIndex = ++frontPanel; });
  panel.querySelector(".close").addEventListener("click", () => closePanel(panel));
  for (const handle of panel.querySelectorAll(".panel-head, .resize")) {
    let origin = null;
    handle.addEventListener("pointerdown", event => {
      if (!event.isPrimary || event.button !== 0 || event.target.closest("button")) return;
      if (panel === attachedPanel && !handle.classList.contains("resize")) {
        if (characterPanel.inert) return;
        detachPanel();
      }
      origin = {
        pointer: event.pointerId, x: event.clientX, y: event.clientY, left: panel.offsetLeft, top: panel.offsetTop,
        width: panel.offsetWidth, height: panel.offsetHeight,
      };
      handle.setPointerCapture(event.pointerId);
    });
    const updatePanel = event => {
      if (origin?.pointer !== event.pointerId) return;
      const dx = event.clientX - origin.x;
      const dy = event.clientY - origin.y;
      if (handle.classList.contains("resize")) {
        const maxWidth = game.clientWidth - origin.left - 8;
        const maxHeight = game.clientHeight - origin.top - 8;
        boundPanel(panel, origin.left, origin.top, Math.min(origin.width + dx, maxWidth), Math.min(origin.height + dy, maxHeight));
        if (panel === attachedPanel) attachedWidth = panel.offsetWidth;
      } else {
        boundPanel(panel, origin.left + dx, origin.top + dy, origin.width, origin.height);
      }
      if (panel === characterPanel || panel === attachedPanel) placeAttachedPanel();
    };
    window.addEventListener("pointermove", updatePanel);
    window.addEventListener("pointerup", event => {
      updatePanel(event);
      if (origin?.pointer === event.pointerId) origin = null;
    });
    handle.addEventListener("lostpointercapture", () => { origin = null; });
  }
}

loginLanguage.replaceChildren(...Array.from(language.options, option => option.cloneNode(true)));
const savedLanguage = readSave("language");
if (Object.hasOwn(translations, savedLanguage)) language.value = savedLanguage;
for (const selector of [language, loginLanguage]) {
  selector.addEventListener("change", () => {
    language.value = selector.value;
    writeSave("language", language.value);
    translate();
  });
}
orientation.addEventListener("click", () => {
  layoutOverride = game.dataset.layout === "landscape" ? "portrait" : "landscape";
  updateLayout();
});
theme.addEventListener("click", () => {
  const root = document.documentElement;
  const light = root.dataset.theme === "dim";
  root.dataset.theme = light ? "light" : "dim";
  theme.textContent = translations[language.value][light ? "showLight" : "showDim"];
  theme.setAttribute("aria-pressed", String(light));
  document.querySelector('meta[name="theme-color"]').content = light ? "#f5dfc9" : "#594653";
});
theme.setAttribute("aria-pressed", String(document.documentElement.dataset.theme === "light"));
window.addEventListener("resize", updateLayout);
window.addEventListener("pagehide", saveCurrentPosition);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) saveCurrentPosition();
});
updateLayout();
setupLauncher();
setupStats();
translate();
resizeScene();
resumeActiveSession();
new ResizeObserver(resizeScene).observe(game);
requestAnimationFrame(frame);
