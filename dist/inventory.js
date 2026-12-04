"use strict";

// Inventory (docs/inventory.md): one bag of numbered slots shared by five tabs.
// progress.bag = { usable: [...], equipment: [...], artifact: [...], etc: [...], quest: [...] }
//   Each tab keeps its own slot order; a slot is null or { id, qty } (equipment: { id, worn? }).
//   Worn equipment stays in its bag slot (worn = the equipment slot key) and counts toward the slot total.
// progress.bagSlots = how many slots the player owns (100 at the start, +25 per purchase, up to 300).
const bagTabs = ["usable", "equipment", "artifact", "etc", "quest"];
const bagStartSlots = 100;
const bagMaxSlots = 300;
const bagSlotsPerPurchase = 25;
// Mock price until the Token Shop prices are decided.
const bagSlotPrice = 50;
const bagPageSize = 25;
const bagDoubleTapTime = 300;
const bagLongPressTime = 500;
const bagDragThreshold = 8;
const bagPageFlipTime = 600;

function bagTabFor(id) {
  if (getEquipmentItem(id)) return "equipment";
  const category = itemDbById.get(id)?.category;
  return bagTabs.includes(category) ? category : "etc";
}

function bagItemKnown(id) {
  return Boolean(getEquipmentItem(id) || itemDbById.get(id));
}

function bagStackable(id) {
  return !getEquipmentItem(id);
}

function emptyBag() {
  return Object.fromEntries(bagTabs.map(tab => [tab, []]));
}

function bagUsed(progress) {
  return bagTabs.reduce((sum, tab) => sum + (progress.bag?.[tab] ?? []).filter(Boolean).length, 0);
}

function bagCount(progress, id) {
  return (progress.bag?.[bagTabFor(id)] ?? []).reduce((sum, slot) => sum + (slot?.id === id ? slot.qty ?? 1 : 0), 0);
}

// How many new slots adding qty of id would take (stacks fill up to itemStackLimit first).
function bagSlotsNeeded(progress, id, qty) {
  if (!bagStackable(id)) return qty;
  let left = qty;
  for (const slot of progress.bag[bagTabFor(id)]) if (slot?.id === id) left -= Math.max(0, itemStackLimit - slot.qty);
  return left > 0 ? Math.ceil(left / itemStackLimit) : 0;
}

function bagCanAdd(progress, id, qty = 1) {
  return bagItemKnown(id) && bagUsed(progress) + bagSlotsNeeded(progress, id, qty) <= progress.bagSlots;
}

// Places qty pieces: existing stacks first, then the first empty slots of the item's tab. Returns false when it does not fit.
function bagAdd(progress, id, qty = 1, extra = {}) {
  if (!bagCanAdd(progress, id, qty)) return false;
  const list = progress.bag[bagTabFor(id)];
  let left = qty;
  if (bagStackable(id)) {
    for (const slot of list) {
      if (slot?.id !== id || left <= 0) continue;
      const take = Math.min(left, itemStackLimit - slot.qty);
      slot.qty += take;
      left -= take;
    }
  }
  while (left > 0) {
    const entry = bagStackable(id) ? { id, qty: Math.min(left, itemStackLimit) } : { id, ...extra };
    left -= entry.qty ?? 1;
    const empty = list.indexOf(null);
    if (empty >= 0) list[empty] = entry;
    else {
      // Holes left by sparse saves read back as undefined: use them before growing the list.
      const hole = list.findIndex(slot => !slot);
      if (hole >= 0) list[hole] = entry; else list.push(entry);
    }
  }
  return true;
}

function bagTrim(list) {
  for (let index = 0; index < list.length; index++) if (!list[index]) list[index] = null;
  while (list.length && !list.at(-1)) list.pop();
}

// Keeps the worn flags in step with progress.equipment: every worn slot has exactly one bag entry.
function bagSyncWorn(progress) {
  const list = progress.bag.equipment;
  const claimed = new Set();
  for (const slot of list) {
    if (!slot?.worn) continue;
    if (progress.equipment?.[slot.worn] === slot.id && !claimed.has(slot.worn)) claimed.add(slot.worn);
    else delete slot.worn;
  }
  for (const [key, id] of Object.entries(progress.equipment ?? {})) {
    if (!id || claimed.has(key)) continue;
    const spare = list.find(slot => slot?.id === id && !slot.worn);
    if (spare) spare.worn = key;
    else {
      // A worn piece always keeps its slot, even in a full bag.
      const hole = list.findIndex(slot => !slot);
      if (hole >= 0) list[hole] = { id, worn: key }; else list.push({ id, worn: key });
    }
  }
}

// Reads a stored bag, or builds one from the older save fields (items counts + equipmentBag ids).
function normalizeBag(progress, stored = {}) {
  progress.bagSlots = Math.min(bagMaxSlots, Math.max(bagStartSlots,
    Number.isFinite(stored.bagSlots) ? Math.floor(stored.bagSlots) : bagStartSlots));
  progress.bag = emptyBag();
  if (stored.bag && typeof stored.bag === "object") {
    for (const tab of bagTabs) {
      const list = Array.isArray(stored.bag[tab]) ? stored.bag[tab] : [];
      progress.bag[tab] = list.map(slot => {
        if (!slot || typeof slot.id !== "string" || !bagItemKnown(slot.id) || bagTabFor(slot.id) !== tab) return null;
        if (!bagStackable(slot.id)) return slot.worn ? { id: slot.id, worn: String(slot.worn) } : { id: slot.id };
        const qty = Math.min(itemStackLimit, Math.floor(Number(slot.qty)));
        return qty >= 1 ? { id: slot.id, qty } : null;
      });
    }
  } else {
    const items = stored.items && typeof stored.items === "object" ? stored.items : {};
    for (const { id } of itemDb) {
      const qty = Math.floor(Number(items[id]));
      if (qty >= 1) bagAdd(progress, id, qty);
    }
    for (const id of Array.isArray(stored.equipmentBag) ? stored.equipmentBag : []) {
      if (typeof id === "string" && getEquipmentItem(id)) bagAdd(progress, id);
    }
  }
  bagSyncWorn(progress);
  for (const tab of bagTabs) bagTrim(progress.bag[tab]);
}

function bagItemName(id, strings = translations[language.value]) {
  const item = getEquipmentItem(id);
  return item ? equipmentItemLabel(item, strings) : strings[id] ?? id;
}

function bagItemPrice(id) {
  const item = getEquipmentItem(id);
  return item ? baseEquipmentPrice(item) : itemDbById.get(id)?.price ?? 0;
}

// ---------- Window ----------

const inventoryStrings = {
  th: {
    questItems: "ไอเท็มเควสต์", bagSlotsLabel: "ช่อง", bagBuy: "ซื้อช่องกระเป๋าเพิ่ม", bagSort: "จัดเรียง",
    bagPrev: "หน้าก่อน", bagNext: "หน้าถัดไป", bagGrid: "ช่องไอเท็ม",
    bagBuyText: "+{n} ช่อง ราคา {price} Token", bagBuyNote: "มี {token} Token · ขยายได้สูงสุด {max} ช่อง",
    bagBuyConfirm: "ซื้อ", cancel: "ยกเลิก", bagBought: "ขยายกระเป๋าเป็น {n} ช่องแล้ว", bagTokenShort: "Token ไม่พอ",
    bagMaxed: "กระเป๋าขยายครบ {max} ช่องแล้ว", bagFull: "กระเป๋าเต็ม", bagSorted: "จัดเรียงแล้ว",
    dropOne: "ทิ้ง {item} ใช่ไหม?", dropMany: "ทิ้ง {item} กี่ชิ้น? (มี {n})", dropWarn: "ไอเท็มจะตกลงพื้น และผู้เล่นคนอื่นเก็บได้ทันที",
    dropConfirm: "ทิ้ง", dropped: "ทิ้ง {item} × {n} ลงพื้น", dropWorn: "ถอดอุปกรณ์ก่อนทิ้ง", questNoDrop: "ไอเท็มเควสต์ทิ้งไม่ได้",
    notEquipment: "สวมได้เฉพาะอุปกรณ์", wrongSlot: "อุปกรณ์ชิ้นนี้ใส่ช่องนี้ไม่ได้", wrongJob: "อาชีพนี้ใช้อุปกรณ์ชิ้นนี้ไม่ได้",
    usableSoon: "ระบบใช้ไอเท็มยังไม่เปิด", cannotUse: "{item} ใช้งานโดยตรงไม่ได้", bagMockup: "ฟังก์ชันนี้ยังไม่เปิดใช้",
    menuUse: "ใช้", menuEquip: "สวมใส่", menuUnequip: "ถอด", menuInfo: "ดูรายละเอียด", menuHotkey: "ตั้งเป็น Hotkey",
    menuSplit: "แยกกอง", menuLock: "ล็อกไอเท็ม", menuLink: "แปะลงแชต", menuDrop: "ทิ้ง",
    catUsable: "ของใช้", catEquipment: "อุปกรณ์", catArtifact: "อาร์ติแฟกต์", catEtc: "เบ็ดเตล็ด", catQuest: "ไอเท็มเควสต์",
    infoOwned: "มี {n} ชิ้น", infoWorn: "สวมอยู่", infoPrice: "ราคา NPC {n} Byte", infoHeal: "ฟื้นฟู HP {n}%", infoCooldown: "คูลดาวน์ {n} วินาที",
    infoHintUse: "ดับเบิลคลิกหรือแตะค้างเพื่อใช้", infoHintEquip: "ดับเบิลคลิกหรือแตะค้างเพื่อสวม", infoHintUnequip: "ดับเบิลคลิกหรือแตะค้างเพื่อถอด",
    infoJob: "อาชีพ", equipmentTest: "เพิ่มอุปกรณ์ทดสอบ",
  },
  en: {
    questItems: "Quest Items", bagSlotsLabel: "Slots", bagBuy: "Buy more bag slots", bagSort: "Sort",
    bagPrev: "Previous page", bagNext: "Next page", bagGrid: "Item slots",
    bagBuyText: "+{n} slots for {price} Token", bagBuyNote: "You have {token} Token · up to {max} slots",
    bagBuyConfirm: "Buy", cancel: "Cancel", bagBought: "Your bag now has {n} slots.", bagTokenShort: "Not enough Token.",
    bagMaxed: "Your bag already has {max} slots.", bagFull: "Your bag is full.", bagSorted: "Sorted.",
    dropOne: "Drop {item}?", dropMany: "Drop how many {item}? (You have {n})", dropWarn: "The item falls to the ground and anyone can pick it up right away.",
    dropConfirm: "Drop", dropped: "Dropped {item} × {n}.", dropWorn: "Take the equipment off before dropping it.", questNoDrop: "Quest items cannot be dropped.",
    notEquipment: "Only equipment can be worn.", wrongSlot: "This piece does not fit that slot.", wrongJob: "Your job cannot use this piece.",
    usableSoon: "Using items is not available yet.", cannotUse: "{item} cannot be used directly.", bagMockup: "Not available yet.",
    menuUse: "Use", menuEquip: "Equip", menuUnequip: "Unequip", menuInfo: "Details", menuHotkey: "Set as Hotkey",
    menuSplit: "Split stack", menuLock: "Lock item", menuLink: "Link in chat", menuDrop: "Drop",
    catUsable: "Usable", catEquipment: "Equipment", catArtifact: "Artifact", catEtc: "Etc", catQuest: "Quest Item",
    infoOwned: "You have {n}", infoWorn: "Equipped", infoPrice: "NPC price {n} Byte", infoHeal: "Restores {n}% HP", infoCooldown: "Cooldown {n}s",
    infoHintUse: "Double-click or long-press to use", infoHintEquip: "Double-click or long-press to equip", infoHintUnequip: "Double-click or long-press to unequip",
    infoJob: "Job", equipmentTest: "Add test equipment",
  },
  ja: {
    questItems: "クエストアイテム", bagSlotsLabel: "枠", bagBuy: "持ち物枠を購入", bagSort: "並べ替え",
    bagPrev: "前のページ", bagNext: "次のページ", bagGrid: "アイテム枠",
    bagBuyText: "+{n}枠 {price} Token", bagBuyNote: "所持 {token} Token · 最大 {max}枠",
    bagBuyConfirm: "購入", cancel: "キャンセル", bagBought: "持ち物が{n}枠になりました。", bagTokenShort: "Tokenが足りません。",
    bagMaxed: "持ち物はすでに{max}枠です。", bagFull: "持ち物がいっぱいです。", bagSorted: "並べ替えました。",
    dropOne: "{item}を捨てますか？", dropMany: "{item}をいくつ捨てますか？（所持 {n}）", dropWarn: "アイテムは地面に落ち、誰でもすぐに拾えます。",
    dropConfirm: "捨てる", dropped: "{item} × {n} を捨てました。", dropWorn: "装備を外してから捨ててください。", questNoDrop: "クエストアイテムは捨てられません。",
    notEquipment: "装備できるのは装備品だけです。", wrongSlot: "この部位には装備できません。", wrongJob: "この職業では使えません。",
    usableSoon: "アイテム使用はまだ使えません。", cannotUse: "{item}は直接使えません。", bagMockup: "まだ使えません。",
    menuUse: "使う", menuEquip: "装備", menuUnequip: "外す", menuInfo: "詳細", menuHotkey: "ホットキーに設定",
    menuSplit: "分ける", menuLock: "ロック", menuLink: "チャットに貼る", menuDrop: "捨てる",
    catUsable: "消耗品", catEquipment: "装備", catArtifact: "アーティファクト", catEtc: "その他", catQuest: "クエストアイテム",
    infoOwned: "所持 {n}", infoWorn: "装備中", infoPrice: "NPC価格 {n} Byte", infoHeal: "HPを{n}%回復", infoCooldown: "クールダウン {n}秒",
    infoHintUse: "ダブルクリックか長押しで使う", infoHintEquip: "ダブルクリックか長押しで装備", infoHintUnequip: "ダブルクリックか長押しで外す",
    infoJob: "職業", equipmentTest: "テスト装備を追加",
  },
};

const bagTabLabels = { usable: "catUsable", equipment: "catEquipment", artifact: "catArtifact", etc: "catEtc", quest: "catQuest" };
const inventoryView = { tab: "usable", page: 0, selected: -1 };
let inventoryPopup = null;
let inventoryPress = null;
let inventoryGhost = null;
let inventoryLastTap = { index: -1, at: 0 };
let inventoryFlipTimer = 0;
let inventoryLastTouch = 0;

const fillText = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
const bagStrings = () => translations[language.value];
const bagList = () => progress.bag[inventoryView.tab];
const bagPages = () => Math.ceil(progress.bagSlots / bagPageSize);

function saveBag() {
  for (const tab of bagTabs) bagTrim(progress.bag[tab]);
  writeSave("character:" + activeCharacter.id, progress);
}

function bagIconElement(entry) {
  const holder = document.createElement("span");
  holder.className = "bag-icon";
  const equipment = getEquipmentItem(entry.id);
  if (equipment) {
    const canvas = document.createElement("canvas");
    setEquipmentIcon(canvas, equipment);
    holder.append(canvas);
  } else {
    const image = document.createElement("img");
    image.src = editorialSprites + "loot/" + entry.id + ".png";
    image.alt = "";
    image.draggable = false;
    holder.append(image);
  }
  if (!equipment && entry.qty > 1) {
    const qty = document.createElement("b");
    qty.className = "bag-qty";
    qty.textContent = combatNumberFormat.format(entry.qty);
    holder.append(qty);
  }
  if (entry.worn) {
    const worn = document.createElement("b");
    worn.className = "bag-worn";
    worn.textContent = "E";
    holder.append(worn);
  }
  return holder;
}

function renderInventory() {
  const grid = document.querySelector("#bag-grid");
  if (!grid || !progress?.bag) return;
  const strings = bagStrings();
  inventoryView.page = Math.min(inventoryView.page, bagPages() - 1);
  const list = bagList();
  const slots = [];
  for (let offset = 0; offset < bagPageSize; offset++) {
    const index = inventoryView.page * bagPageSize + offset;
    const slot = document.createElement("button");
    slot.type = "button";
    slot.className = "bag-slot";
    if (index >= progress.bagSlots) {
      slot.disabled = true;
      slot.classList.add("is-locked");
      slots.push(slot);
      continue;
    }
    slot.dataset.index = index;
    const entry = list[index];
    if (entry) {
      slot.append(bagIconElement(entry));
      slot.setAttribute("aria-label", bagItemName(entry.id, strings) + (entry.qty > 1 ? " × " + entry.qty : "") + (entry.worn ? " · " + strings.infoWorn : ""));
    } else slot.setAttribute("aria-label", strings.emptySkill);
    slot.classList.toggle("is-selected", index === inventoryView.selected);
    slots.push(slot);
  }
  grid.replaceChildren(...slots);
  document.querySelector("#bag-used").textContent = bagUsed(progress);
  document.querySelector("#bag-capacity").textContent = progress.bagSlots;
  document.querySelector("#bag-page").textContent = `${inventoryView.page + 1}/${bagPages()}`;
  document.querySelector("#bag-prev").disabled = inventoryView.page === 0;
  document.querySelector("#bag-next").disabled = inventoryView.page >= bagPages() - 1;
  document.querySelector("#bag-buy").disabled = progress.bagSlots >= bagMaxSlots;
  document.querySelector("#equipment-test").hidden = inventoryView.tab !== "equipment";
  for (const button of document.querySelectorAll("#inventory [data-bag-tab]")) {
    button.setAttribute("aria-pressed", String(button.dataset.bagTab === inventoryView.tab));
  }
}

function showBagTab(tab) {
  if (!bagTabs.includes(tab)) return;
  inventoryView.tab = tab;
  inventoryView.page = 0;
  inventoryView.selected = -1;
  closeInventoryPopup();
  renderInventory();
}

function closeInventoryPopup() {
  inventoryPopup?.remove();
  inventoryPopup = null;
}

function placeInventoryPopup(element, x, y) {
  document.body.append(element);
  const box = element.getBoundingClientRect();
  element.style.left = `${Math.max(8, Math.min(x + 12, innerWidth - box.width - 8))}px`;
  element.style.top = `${Math.max(8, Math.min(y + 12, innerHeight - box.height - 8))}px`;
  inventoryPopup = element;
}

function selectBagSlot(index) {
  inventoryView.selected = index;
  for (const slot of document.querySelectorAll("#bag-grid .bag-slot")) slot.classList.toggle("is-selected", Number(slot.dataset.index) === index && slot.dataset.index !== undefined);
}

function showItemInfo(index, x, y) {
  const entry = bagList()[index];
  if (!entry) return;
  closeInventoryPopup();
  selectBagSlot(index);
  const strings = bagStrings();
  const box = document.createElement("div");
  box.className = "item-info";
  box.setAttribute("role", "tooltip");
  const equipment = getEquipmentItem(entry.id);
  const dbItem = itemDbById.get(entry.id);
  if (dbItem?.info) {
    const art = document.createElement("img");
    art.className = "item-info-art";
    art.src = editorialSprites + "loot/" + entry.id + "-info.png";
    art.alt = "";
    box.append(art);
  }
  const title = document.createElement("h3");
  title.textContent = bagItemName(entry.id, strings);
  if (equipment?.tier) title.style.setProperty("--tier", equipmentTierColors[equipment.tier - 1]);
  const kind = document.createElement("p");
  kind.className = "item-info-kind";
  const tab = bagTabFor(entry.id);
  kind.textContent = [strings[bagTabLabels[tab]], equipment ? strings[equipmentSlotLabelKey(equipment.slot)] : "",
    entry.worn ? strings.infoWorn : equipment ? "" : fillText(strings.infoOwned, { n: combatNumberFormat.format(entry.qty) })].filter(Boolean).join(" · ");
  box.append(title, kind);
  const lines = [];
  if (equipment) {
    lines.push(`${strings.infoJob} ${strings[equipment.job]} · Base Lv. ${equipment.level}`);
    if (equipment.attack) lines.push(`ATK +${equipment.attack}`);
    if (equipment.defense) lines.push(`DEF +${equipment.defense}`);
  }
  for (const effect of dbItem?.use?.effects ?? []) if (effect.type === "healHpPct") lines.push(fillText(strings.infoHeal, { n: effect.value }));
  if (dbItem?.use?.cooldown) lines.push(fillText(strings.infoCooldown, { n: dbItem.use.cooldown }));
  const price = bagItemPrice(entry.id);
  if (price) lines.push(fillText(strings.infoPrice, { n: combatNumberFormat.format(price) }));
  for (const text of lines) {
    const line = document.createElement("p");
    line.textContent = text;
    box.append(line);
  }
  const hint = tab === "usable" ? strings.infoHintUse : equipment ? (entry.worn ? strings.infoHintUnequip : strings.infoHintEquip) : "";
  if (hint) {
    const line = document.createElement("p");
    line.className = "item-info-hint";
    line.textContent = hint;
    box.append(line);
  }
  placeInventoryPopup(box, x, y);
}

function useBagItem(index) {
  closeInventoryPopup();
  const entry = bagList()[index];
  if (!entry) return;
  const strings = bagStrings();
  if (getEquipmentItem(entry.id)) {
    if (entry.worn) unequipEquipmentSlot(entry.worn);
    else equipEquipmentFromBag(index);
    return;
  }
  if (bagTabFor(entry.id) === "usable") showAction(strings.usableSoon);
  else showAction(fillText(strings.cannotUse, { item: bagItemName(entry.id, strings) }));
  playSfx("deny");
}

function showItemMenu(index, x, y) {
  const entry = bagList()[index];
  if (!entry) return;
  closeInventoryPopup();
  selectBagSlot(index);
  const strings = bagStrings();
  const equipment = getEquipmentItem(entry.id);
  const tab = bagTabFor(entry.id);
  const menu = document.createElement("div");
  menu.className = "item-menu";
  menu.setAttribute("role", "menu");
  const title = document.createElement("small");
  title.textContent = bagItemName(entry.id, strings);
  menu.append(title);
  const actions = [
    equipment ? [entry.worn ? "menuUnequip" : "menuEquip", () => useBagItem(index)] : tab === "usable" ? ["menuUse", () => useBagItem(index)] : null,
    ["menuInfo", () => showItemInfo(index, x, y)],
    ["menuHotkey", null, tab !== "usable"],
    ["menuSplit", null, !(entry.qty > 1)],
    ["menuLock", null],
    ["menuLink", null],
    ["menuDrop", () => askDropBagItem(index), tab === "quest"],
  ].filter(Boolean);
  for (const [key, run, disabled] of actions) {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("role", "menuitem");
    button.textContent = strings[key];
    button.disabled = Boolean(disabled);
    button.addEventListener("click", () => {
      closeInventoryPopup();
      if (run) run();
      else showAction(strings.bagMockup);
    });
    menu.append(button);
  }
  placeInventoryPopup(menu, x - 12, y - 12);
  menu.querySelector("button:not(:disabled)")?.focus();
}

function askDropBagItem(index) {
  const list = bagList();
  const entry = list[index];
  if (!entry) return;
  const strings = bagStrings();
  if (bagTabFor(entry.id) === "quest") { showAction(strings.questNoDrop); playSfx("deny"); return; }
  if (entry.worn) { showAction(strings.dropWorn); playSfx("deny"); return; }
  const dialog = document.querySelector("#drop-dialog");
  const range = document.querySelector("#drop-range");
  const number = document.querySelector("#drop-count");
  const qty = entry.qty ?? 1;
  const name = bagItemName(entry.id, strings);
  document.querySelector("#drop-title").textContent = qty > 1
    ? fillText(strings.dropMany, { item: name, n: combatNumberFormat.format(qty) }) : fillText(strings.dropOne, { item: name });
  document.querySelector("#drop-amount").hidden = qty <= 1;
  range.max = number.max = qty;
  range.value = number.value = qty;
  dialog.onclose = () => {
    if (dialog.returnValue !== "drop" || list[index] !== entry) return;
    const count = Math.max(1, Math.min(qty, Math.floor(Number(number.value) || 0)));
    if (entry.qty > count) entry.qty -= count; else list[index] = null;
    dropPlayerItem(entry.id, count);
    showAction(fillText(strings.dropped, { item: name, n: count }));
    saveBag();
    renderInventory();
  };
  dialog.returnValue = "";
  dialog.showModal();
}

function askBuyBagSlots() {
  const strings = bagStrings();
  if (progress.bagSlots >= bagMaxSlots) { showAction(fillText(strings.bagMaxed, { max: bagMaxSlots })); return; }
  const dialog = document.querySelector("#bag-buy-dialog");
  document.querySelector("#bag-buy-text").textContent = fillText(strings.bagBuyText, { n: bagSlotsPerPurchase, price: bagSlotPrice });
  document.querySelector("#bag-buy-note").textContent = fillText(strings.bagBuyNote, { token: combatNumberFormat.format(progress.token), max: bagMaxSlots });
  document.querySelector("#bag-buy-confirm").disabled = progress.token < bagSlotPrice;
  document.querySelector("#bag-buy-short").hidden = progress.token >= bagSlotPrice;
  dialog.onclose = () => {
    if (dialog.returnValue !== "buy" || progress.token < bagSlotPrice || progress.bagSlots >= bagMaxSlots) return;
    progress.token -= bagSlotPrice;
    progress.bagSlots = Math.min(bagMaxSlots, progress.bagSlots + bagSlotsPerPurchase);
    showAction(fillText(bagStrings().bagBought, { n: progress.bagSlots }));
    playSfx("coins");
    saveBag();
    paintProgress();
  };
  dialog.returnValue = "";
  dialog.showModal();
}

// Name A→Z, then the highest price first; equipment then puts the highest tier first.
function sortBagTab() {
  const strings = bagStrings();
  const baseName = id => { const item = getEquipmentItem(id); return item ? strings[item.nameKey] ?? item.nameKey : strings[id] ?? id; };
  const tier = id => getEquipmentItem(id)?.tier ?? 0;
  const list = bagList().filter(Boolean);
  list.sort((a, b) => baseName(a.id).localeCompare(baseName(b.id), language.value)
    || bagItemPrice(b.id) - bagItemPrice(a.id) || tier(b.id) - tier(a.id));
  progress.bag[inventoryView.tab] = list;
  inventoryView.page = 0;
  inventoryView.selected = -1;
  closeInventoryPopup();
  saveBag();
  renderInventory();
  showAction(strings.bagSorted);
}

function moveBagItem(from, to) {
  const list = bagList();
  const moving = list[from];
  const target = list[to];
  if (!moving || from === to || to >= progress.bagSlots) return;
  if (target && target.id === moving.id && bagStackable(moving.id) && target.qty < itemStackLimit) {
    const take = Math.min(moving.qty, itemStackLimit - target.qty);
    target.qty += take;
    moving.qty -= take;
    if (!moving.qty) list[from] = null;
  } else {
    while (list.length <= Math.max(from, to)) list.push(null);
    list[to] = moving;
    list[from] = target ?? null;
  }
  inventoryView.selected = to;
  saveBag();
  renderInventory();
}

// Drop target under the pointer: a bag slot, the bag window, the Character card (or one of its slots), or the ground.
function inventoryDropTarget(x, y) {
  const element = document.elementFromPoint(x, y);
  if (!element) return { kind: "none" };
  const slot = element.closest("#bag-grid .bag-slot[data-index]");
  if (slot) return { kind: "slot", index: Number(slot.dataset.index), element: slot };
  if (element.closest("#inventory")) return { kind: "bag" };
  const character = element.closest("#character");
  if (character && !character.inert && !character.hidden) {
    const equipmentSlot = element.closest("[data-equipment-slot]");
    return { kind: "character", slot: equipmentSlot?.dataset.equipmentSlot ?? "", element: equipmentSlot ?? character };
  }
  if (element.id === "scene") return { kind: "ground" };
  return { kind: "none" };
}

function startInventoryPress(event, source) {
  if (event.button !== 0 || !event.isPrimary) return;
  const touch = event.pointerType !== "mouse";
  if (touch) inventoryLastTouch = performance.now();
  inventoryPress = { ...source, pointer: event.pointerId, x: event.clientX, y: event.clientY, touch, dragging: false, used: false };
  if (touch && source.from === "bag") {
    inventoryPress.longPress = setTimeout(() => {
      if (!inventoryPress || inventoryPress.dragging) return;
      inventoryPress.used = true;
      useBagItem(source.index);
    }, bagLongPressTime);
  }
}

function markInventoryDropTarget(target) {
  for (const element of document.querySelectorAll(".is-drop-target")) element.classList.remove("is-drop-target");
  if (target.element && (target.kind === "slot" ? inventoryPress.from === "bag" : target.kind === "character" && inventoryPress.from === "bag")) target.element.classList.add("is-drop-target");
  if (target.kind === "bag" && inventoryPress.from === "card") document.querySelector("#inventory").classList.add("is-drop-target");
}

function moveInventoryPress(event) {
  const press = inventoryPress;
  if (!press || event.pointerId !== press.pointer) return;
  if (!press.dragging) {
    if (Math.hypot(event.clientX - press.x, event.clientY - press.y) < bagDragThreshold) return;
    press.dragging = true;
    clearTimeout(press.longPress);
    closeInventoryPopup();
    inventoryGhost = bagIconElement({ ...press.entry, worn: "" });
    inventoryGhost.classList.add("bag-ghost");
    document.body.append(inventoryGhost);
  }
  event.preventDefault();
  inventoryGhost.style.left = `${event.clientX}px`;
  inventoryGhost.style.top = `${event.clientY}px`;
  markInventoryDropTarget(inventoryDropTarget(event.clientX, event.clientY));
  if (press.from !== "bag") return;
  // Holding an item at the left or right edge of the grid turns the page.
  const grid = document.querySelector("#bag-grid").getBoundingClientRect();
  const inside = event.clientY > grid.top && event.clientY < grid.bottom;
  const edge = inside && event.clientX < grid.left + 10 && event.clientX > grid.left - 30 ? -1
    : inside && event.clientX > grid.right - 10 && event.clientX < grid.right + 30 ? 1 : 0;
  if (edge && !inventoryFlipTimer) {
    inventoryFlipTimer = setTimeout(() => {
      inventoryFlipTimer = 0;
      const page = inventoryView.page + edge;
      if (page >= 0 && page < bagPages()) { inventoryView.page = page; renderInventory(); }
    }, bagPageFlipTime);
  }
  if (!edge) { clearTimeout(inventoryFlipTimer); inventoryFlipTimer = 0; }
}

function endInventoryPress(event) {
  const press = inventoryPress;
  if (!press || event.pointerId !== press.pointer) return;
  inventoryPress = null;
  clearTimeout(press.longPress);
  clearTimeout(inventoryFlipTimer);
  inventoryFlipTimer = 0;
  for (const element of document.querySelectorAll(".is-drop-target")) element.classList.remove("is-drop-target");
  if (!press.dragging) {
    if (press.used || press.from !== "bag" || event.type === "pointercancel") return;
    const now = performance.now();
    if (!press.touch && inventoryLastTap.index === press.index && now - inventoryLastTap.at < bagDoubleTapTime) {
      inventoryLastTap.index = -1;
      useBagItem(press.index);
      return;
    }
    inventoryLastTap = { index: press.index, at: now };
    showItemInfo(press.index, event.clientX, event.clientY);
    return;
  }
  inventoryGhost?.remove();
  inventoryGhost = null;
  // The click that follows a drag must not also unequip a card slot or open something else.
  window.addEventListener("click", stopNextClick, { capture: true, once: true });
  setTimeout(() => window.removeEventListener("click", stopNextClick, { capture: true }), 0);
  if (event.type === "pointercancel") return;
  const target = inventoryDropTarget(event.clientX, event.clientY);
  const strings = bagStrings();
  if (press.from === "card") {
    if (target.kind === "slot" || target.kind === "bag") unequipEquipmentSlot(press.slot);
    return;
  }
  const entry = bagList()[press.index];
  if (entry !== press.entry) return;
  if (target.kind === "slot") moveBagItem(press.index, target.index);
  else if (target.kind === "character") {
    const item = getEquipmentItem(entry.id);
    if (!item) { showAction(strings.notEquipment); playSfx("deny"); }
    else if (target.slot && target.slot !== item.slot) { showAction(strings.wrongSlot); playSfx("deny"); }
    else if (!entry.worn) equipEquipmentFromBag(press.index);
  } else if (target.kind === "ground") askDropBagItem(press.index);
}

function stopNextClick(event) {
  event.stopPropagation();
  event.preventDefault();
}

function setupInventory() {
  for (const [locale, strings] of Object.entries(inventoryStrings)) Object.assign(translations[locale], strings);
  const grid = document.querySelector("#bag-grid");
  grid.addEventListener("pointerdown", event => {
    const slot = event.target.closest(".bag-slot[data-index]");
    const index = Number(slot?.dataset.index);
    const entry = slot && bagList()[index];
    if (entry) startInventoryPress(event, { from: "bag", index, entry });
  });
  grid.addEventListener("contextmenu", event => {
    const slot = event.target.closest(".bag-slot[data-index]");
    event.preventDefault();
    // Touch long-press also fires contextmenu; there the long press means "use".
    if (!slot || performance.now() - inventoryLastTouch < 1000) return;
    const index = Number(slot.dataset.index);
    if (bagList()[index]) showItemMenu(index, event.clientX, event.clientY);
  });
  grid.addEventListener("keydown", event => {
    const slot = event.target.closest(".bag-slot[data-index]");
    if (!slot) return;
    const index = Number(slot.dataset.index);
    if (!bagList()[index]) return;
    const box = slot.getBoundingClientRect();
    if (event.key === "Enter") { event.preventDefault(); useBagItem(index); }
    else if (event.key === " ") { event.preventDefault(); showItemInfo(index, box.left, box.bottom); }
    else if (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10")) { event.preventDefault(); showItemMenu(index, box.left, box.bottom); }
    else if (event.key === "Delete") { event.preventDefault(); askDropBagItem(index); }
  });
  // Equipped pieces on the Character card can be dragged back into the bag to take them off.
  document.querySelector("#character").addEventListener("pointerdown", event => {
    const slot = event.target.closest("[data-equipment-slot][data-equipped]");
    const key = slot?.dataset.equipmentSlot;
    const id = key && progress.equipment?.[key];
    if (id) startInventoryPress(event, { from: "card", slot: key, entry: { id } });
  });
  window.addEventListener("pointermove", moveInventoryPress, { passive: false });
  window.addEventListener("pointerup", endInventoryPress);
  window.addEventListener("pointercancel", endInventoryPress);
  // Any press outside an open item menu closes the item info or the menu.
  window.addEventListener("pointerdown", event => {
    if (inventoryPopup && !(inventoryPopup.classList.contains("item-menu") && inventoryPopup.contains(event.target))) closeInventoryPopup();
    if (inventoryView.selected >= 0 && !event.target.closest("#bag-grid .bag-slot[data-index], .item-menu, dialog")) selectBagSlot(-1);
  }, { capture: true });
  // Escape closes an open item info or menu first, without also opening the Settings window.
  window.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !inventoryPopup) return;
    event.stopImmediatePropagation();
    event.preventDefault();
    closeInventoryPopup();
  }, { capture: true });
  for (const button of document.querySelectorAll("#inventory [data-bag-tab]")) {
    button.addEventListener("click", () => showBagTab(button.dataset.bagTab));
  }
  document.querySelector("#bag-prev").addEventListener("click", () => { inventoryView.page--; closeInventoryPopup(); renderInventory(); });
  document.querySelector("#bag-next").addEventListener("click", () => { inventoryView.page++; closeInventoryPopup(); renderInventory(); });
  document.querySelector("#bag-sort").addEventListener("click", sortBagTab);
  document.querySelector("#bag-buy").addEventListener("click", askBuyBagSlots);
  const range = document.querySelector("#drop-range");
  const number = document.querySelector("#drop-count");
  range.addEventListener("input", () => { number.value = range.value; });
  number.addEventListener("input", () => { range.value = number.value; });
  const tester = document.querySelector("#equipment-test");
  tester.addEventListener("toggle", () => { if (tester.open) refreshEquipmentPicker(); });
}
