"use strict";

const draftText = {
  th: {
    logIn: "เข้าสู่ระบบ", register: "สมัครบัญชี", username: "ชื่อบัญชี", password: "รหัสผ่านทดลอง", confirmPassword: "ยืนยันรหัสผ่านทดลอง",
    mockAccount: "บัญชีทดลองในเบราว์เซอร์ ใช้รหัสทดสอบที่ไม่ใช่รหัสจริง", createAccount: "สร้างบัญชี", backToLogin: "กลับไปเข้าสู่ระบบ",
    rememberId: "จำชื่อบัญชี", guestLogin: "เล่นแบบแขก", rotateLeft: "หันซ้าย", rotateRight: "หันขวา",
    rosterHint: "ดับเบิลคลิก แตะสองครั้ง หรือกด Enter ที่การ์ดเพื่อเข้าเกม", savedCharacters: "ตัวละครจากเซฟเดิม", rosterFull: "สร้างตัวละครครบ 3 ช่องแล้ว",
    createCharacter: "สร้างตัวละคร", selectCharacter: "เลือกตัวละคร", characterName: "ชื่อตัวละคร", explorer: "นักสำรวจ", male: "ชาย", female: "หญิง",
    hairstyle: "ทรงผม", hairColor: "สีผม", eyeColor: "สีตา", avatarPreview: "ตัวอย่างตัวละคร", enterWorld: "เข้าเกม",
    faceLabel: "หน้าตา", sitDown: "นั่ง", standUp: "ลุกขึ้น",
    femaleWaveLayered: "ลอนประบ่า (ค่าเริ่มต้น)", femaleRoundedBob: "บ๊อบงุ้ม", femaleHighPony: "หางม้าสูง",
    femaleDoubleBun: "มวยคู่", femaleSideBraid: "เปียเฉียง",
    resetSaves: "ลบเซฟเกม", confirmResetSaves: "ยืนยันลบเซฟ",
    resetSavesDescription: "ลบตัวละครและความคืบหน้าของ REO ทั้งหมดในเบราว์เซอร์นี้ บัญชีทดลองและภาษาที่เลือกจะยังใช้ได้",
    resetSavesDone: "ลบเซฟเกมในเบราว์เซอร์นี้แล้ว", resetSavesEmpty: "เบราว์เซอร์นี้ยังไม่มีเซฟเกม REO", resetSavesFailed: "เบราว์เซอร์ไม่อนุญาตให้ลบเซฟ",
    editorialSweep: "ปัดข้าง (ค่าเริ่มต้น)", editorialCrop: "สั้นรองทรง", editorialCurls: "ลอนฟู",
    editorialPart: "แสกกลาง", editorialBun: "รวบจุกสูง",
    faceWarm: "ยิ้มอุ่น (ค่าเริ่มต้น)", faceBold: "มั่นใจ", faceFreckles: "กระฝ้า", faceGentle: "ยิ้มบาง", faceCalm: "สุขุม",
    editorialMoss: "เขียวเสจ", editorialBlue: "ฟ้าหม่น",
    rifle: "ปืนไรเฟิล", wand: "คทาเล็ก", staff: "คทาใหญ่", orb: "ออร์บ", cross: "กางเขนใหญ่",
    newCharacter: "ตัวละครใหม่", backToSelect: "กลับหน้าเลือกตัวละคร", logOut: "ออกจากบัญชี",
    equipmentJob: "อาชีพ", equipmentOffhand: "มือรอง", emptyOffhand: "ว่าง", starterShield: "โล่เริ่มต้น", shieldEquipment: "โล่", axe1h: "ขวานมือเดียว", axe2h: "ขวานสองมือ", thrown: "อาวุธปา", dualOrb: "ออร์บคู่", book: "สมุดมือเดียว", codex: "โคเด็กซ์สองมือ", equipmentWeapon: "อาวุธ", fighter: "Fighter", ranger: "Ranger", spellcaster: "Spellcaster", supporter: "Supporter",
    beginner: "Beginner", talkToIona: "คุยกับ Iona", chooseArchetype: "เลือก Archetype", confirmArchetype: "ยืนยันเปลี่ยนสาย",
    ionaTraining: "กลับมาคุยกับฉันเมื่อ Beginner ถึง Job Lv. 10 เพื่อเลือก Archetype",
    ionaChoose: "เลือกสายของคุณ เมื่อยืนยันแล้วจะเริ่มที่ Job Lv. 1",
    ionaAlreadyPromoted: "คุณเลือก Archetype แล้ว", archetypeChanged: "เปลี่ยนสายเป็น {job} แล้ว",
    ionaReady: "คุยกับ Iona ในเมือง Gadolinium เพื่อเลือก Archetype",
    unarmed: "มือเปล่า", dagger: "มีด", sword: "ดาบ", greatsword: "ดาบใหญ่", bow: "ธนู", crossbow: "หน้าไม้",
    scepter1h: "คทายาวมือเดียว", scepter2h: "คทายาวสองมือ", staff1h: "ไม้เท้ามือเดียว", staff2h: "ไม้เท้าสองมือ",
    accountMissing: "ไม่พบบัญชีนี้ในเบราว์เซอร์", accountExists: "มีชื่อบัญชีนี้แล้ว", passwordMismatch: "รหัสทดลองทั้งสองช่องต้องตรงกัน",
    nameEmpty: "กรุณากรอกชื่อ", nameExists: "มีตัวละครชื่อนี้แล้ว", saveUnavailable: "พื้นที่จัดเก็บของเบราว์เซอร์ใช้ไม่ได้ เซฟจะอยู่จนกว่าจะปิดหน้านี้",
    defaultLook: "ค่าเริ่มต้น",
    maleSweep: "ผมซอยปัดเสย (ค่าเริ่มต้น)", maleQuiff: "ควิฟฟ์ไถข้าง", maleHawk: "ฟ็อกซ์ฮอว์ก", maleUndercut: "อันเดอร์คัตหน้าม้าเฉียง",
    maleTwists: "ทวิสต์สั้น", maleCrop: "เฟรนช์ครอป", maleMullet: "มัลเล็ตสั้น",
    femaleBob: "บ๊อบแสกข้าง (ค่าเริ่มต้น)", femalePonytail: "หางม้าต่ำ", femaleFishtail: "เปียก้างปลา", femalePixie: "พิกซีปัดโค้ง",
    femaleTwinBraids: "เปียคู่ต่ำ", femaleCrown: "เปียพาดศีรษะ", femaleCurls: "ลอนยาวแสกกลาง",
    umber: "น้ำตาลเข้ม", chestnut: "น้ำตาลแดง", sand: "ทราย", silver: "เงิน", plum: "ม่วงพลัม", blue: "ฟ้า", moss: "เขียวมอส", amber: "อำพัน", rose: "ชมพู",
    monument: "อนุสาวรีย์ Gadolinium", salvage: "ลานซากยาน", southPortal: "วาร์ปไป Field 01", returnPortal: "วาร์ปกลับ Gadolinium",
    welcomeTown: "ยินดีต้อนรับสู่", welcomeField: "ออกสำรวจ", fieldTag: "เขตสำรวจนอกเมือง · เขตฝึกหัด",
    fieldHint: "คลิกซ้ายหรือแตะมอนสเตอร์เพื่อโจมตี", townHint: "คลิกซ้ายหรือแตะพื้นเพื่อเดิน · ใช้ล้อเมาส์ซูมกล้อง",
    defeated: "พลังชีวิตหมด กลับมาพักที่ Gadolinium", lostTarget: "เป้าหมายอยู่ไกลเกินไป",
    baseLevel: "Base Lv.", jobLevel: "Job Lv.", kills: "มอนสเตอร์ที่ปราบแล้ว", levelUp: "เลเวลอัป",
    statPoints: "แต้มสเตตัส", skillPoints: "แต้มสกิล", beginnerSkillPoints: "แต้มสกิล Beginner", undoStats: "ล้างที่เลือก", confirmStats: "ยืนยัน",
    previewStats: "ค่าหลังอัป", statCost: "ใช้ {points}", decreaseStat: "ลด {stat}", increaseStat: "เพิ่ม {stat}", combatMiss: "พลาด",
    "web-jelly": "วุ้นใยตาเดียว", sporecap: "เห็ดเดินได้", "ring-crawler": "ตัวคลานเกราะวงแหวน", "drift-ray": "กระเบนลอย",
    "jelly-thread": "เส้นใยวุ้น", "spore-cap": "หมวกสปอร์", "ring-fragment": "เศษเกราะวงแหวน", "drift-membrane": "เยื่อกระเบนลอย",
    arrival: "สำรวจ Gadolinium Field 01", objective: "ใช้วาร์ปด้านใต้ของเมือง แล้วลองปราบมอนสเตอร์ตัวแรก",
  },
  en: {
    logIn: "Log in", register: "Register", username: "Username", password: "Test password", confirmPassword: "Confirm test password",
    mockAccount: "Browser-only mock account. Use a test password.", createAccount: "Create account", backToLogin: "Back to log in",
    rememberId: "Remember ID", guestLogin: "Guest Login", rotateLeft: "Face left", rotateRight: "Face right",
    rosterHint: "Double-click, double-tap, or press Enter on a card to play", savedCharacters: "Characters from older saves", rosterFull: "All 3 character slots are filled.",
    createCharacter: "Create character", selectCharacter: "Select character", characterName: "Character name", explorer: "Explorer", male: "Male", female: "Female",
    hairstyle: "Hairstyle", hairColor: "Hair color", eyeColor: "Eye color", avatarPreview: "Character preview", enterWorld: "Enter game",
    faceLabel: "Face", sitDown: "Sit", standUp: "Stand",
    femaleWaveLayered: "Shoulder waves (Default)", femaleRoundedBob: "Rounded bob", femaleHighPony: "High ponytail",
    femaleDoubleBun: "Double buns", femaleSideBraid: "Side braid",
    resetSaves: "Delete game saves", confirmResetSaves: "Delete saves",
    resetSavesDescription: "Delete all REO characters and progress in this browser. Your test accounts and language setting are kept.",
    resetSavesDone: "Game saves in this browser were deleted.", resetSavesEmpty: "This browser has no REO saves.", resetSavesFailed: "The browser denied access to the saves.",
    editorialSweep: "Side sweep (Default)", editorialCrop: "Short crop", editorialCurls: "Soft curls",
    editorialPart: "Center part", editorialBun: "Top knot",
    faceWarm: "Warm smile (Default)", faceBold: "Confident", faceFreckles: "Freckles", faceGentle: "Soft smile", faceCalm: "Reserved",
    editorialMoss: "Sage", editorialBlue: "Dusty blue",
    rifle: "Rifle", wand: "Small staff", staff: "Greatstaff", orb: "Orb", cross: "Great cross",
    newCharacter: "New character", backToSelect: "Back to character select", logOut: "Log out",
    equipmentJob: "Job", equipmentOffhand: "Off hand", emptyOffhand: "Empty", starterShield: "Starter shield", shieldEquipment: "Shield", axe1h: "One-handed axe", axe2h: "Two-handed axe", thrown: "Throwing weapon", dualOrb: "Dual orbs", book: "One-handed book", codex: "Two-handed codex", equipmentWeapon: "Weapon", fighter: "Fighter", ranger: "Ranger", spellcaster: "Spellcaster", supporter: "Supporter",
    beginner: "Beginner", talkToIona: "Talk to Iona", chooseArchetype: "Choose an Archetype", confirmArchetype: "Confirm Archetype",
    ionaTraining: "Come back at Beginner Job Lv. 10 to choose your Archetype.",
    ionaChoose: "Pick your Archetype. After confirming, you will start at Job Lv. 1.",
    ionaAlreadyPromoted: "You have already chosen an Archetype.", archetypeChanged: "Archetype changed to {job}",
    ionaReady: "Talk to Iona in Gadolinium to choose your Archetype",
    unarmed: "Unarmed", dagger: "Dagger", sword: "Sword", greatsword: "Greatsword", bow: "Bow", crossbow: "Crossbow",
    scepter1h: "One-handed scepter", scepter2h: "Two-handed scepter", staff1h: "One-handed staff", staff2h: "Two-handed staff",
    accountMissing: "This browser has no account by that name.", accountExists: "That account name is already in use.", passwordMismatch: "The test passwords must match.",
    nameEmpty: "Enter a name.", nameExists: "You already have a character by that name.", saveUnavailable: "Browser storage is unavailable. Saves last until this page is closed.",
    defaultLook: "Default",
    maleSweep: "Textured sweep (Default)", maleQuiff: "Fade quiff", maleHawk: "Faux hawk", maleUndercut: "Asymmetric undercut",
    maleTwists: "Short twists", maleCrop: "French crop", maleMullet: "Short mullet",
    femaleBob: "Curtain bob (Default)", femalePonytail: "Low ponytail", femaleFishtail: "Fishtail braid", femalePixie: "Swept pixie",
    femaleTwinBraids: "Low twin braids", femaleCrown: "Crown braid", femaleCurls: "Long parted curls",
    umber: "Umber", chestnut: "Chestnut", sand: "Sand", silver: "Silver", plum: "Plum", blue: "Blue", moss: "Moss", amber: "Amber", rose: "Rose",
    monument: "Gadolinium Monument", salvage: "Salvage Yard", southPortal: "Warp to Field 01", returnPortal: "Warp to Gadolinium",
    welcomeTown: "Welcome to", welcomeField: "Entering", fieldTag: "Outside the city · Beginner field",
    fieldHint: "Left-click or tap a monster to attack", townHint: "Left-click or tap to walk · Scroll to zoom",
    defeated: "You ran out of HP and returned to Gadolinium.", lostTarget: "The target is out of reach.",
    baseLevel: "Base Lv.", jobLevel: "Job Lv.", kills: "Monsters defeated", levelUp: "Level up",
    statPoints: "Stat Points", skillPoints: "Skill Points", beginnerSkillPoints: "Beginner Skill Points", undoStats: "Undo changes", confirmStats: "Confirm",
    previewStats: "Preview", statCost: "Cost {points}", decreaseStat: "Decrease {stat}", increaseStat: "Increase {stat}", combatMiss: "MISS",
    "web-jelly": "One-eyed Web Jelly", sporecap: "Sporecap", "ring-crawler": "Ring Crawler", "drift-ray": "Drift Ray",
    "jelly-thread": "Jelly Thread", "spore-cap": "Spore Cap", "ring-fragment": "Ring Fragment", "drift-membrane": "Drift Membrane",
    arrival: "Explore Gadolinium Field 01", objective: "Take the south portal and defeat your first monster.",
  },
  ja: {
    logIn: "ログイン", register: "アカウント登録", username: "ユーザー名", password: "テスト用パスワード", confirmPassword: "パスワード確認",
    mockAccount: "ブラウザー内のテスト用アカウントです。仮のパスワードを使用してください。", createAccount: "アカウントを作成", backToLogin: "ログインに戻る",
    rememberId: "ユーザー名を記憶", guestLogin: "ゲストログイン", rotateLeft: "左向き", rotateRight: "右向き",
    rosterHint: "カードをダブルクリック、ダブルタップ、または Enter キーでゲーム開始", savedCharacters: "以前のセーブのキャラクター", rosterFull: "キャラクター枠が3つすべて埋まっています。",
    createCharacter: "キャラクター作成", selectCharacter: "キャラクター選択", characterName: "キャラクター名", explorer: "探索者", male: "男性", female: "女性",
    hairstyle: "髪型", hairColor: "髪色", eyeColor: "目の色", avatarPreview: "キャラクタープレビュー", enterWorld: "ゲーム開始",
    faceLabel: "顔", sitDown: "座る", standUp: "立つ",
    femaleWaveLayered: "肩までのウェーブ（初期設定）", femaleRoundedBob: "内巻きボブ", femaleHighPony: "ハイポニーテール",
    femaleDoubleBun: "ツインお団子", femaleSideBraid: "サイド三つ編み",
    resetSaves: "セーブデータを削除", confirmResetSaves: "削除する",
    resetSavesDescription: "このブラウザーに保存されたREOのキャラクターと進行状況を削除します。テスト用アカウントと言語設定は保持されます。",
    resetSavesDone: "このブラウザーのセーブデータを削除しました。", resetSavesEmpty: "このブラウザーにREOのセーブデータはありません。", resetSavesFailed: "ブラウザーでセーブデータへのアクセスが拒否されました。",
    editorialSweep: "流し前髪（初期設定）", editorialCrop: "ショートクロップ", editorialCurls: "ふんわりカール",
    editorialPart: "センターパート", editorialBun: "トップノット",
    faceWarm: "笑顔（初期設定）", faceBold: "自信", faceFreckles: "そばかす", faceGentle: "微笑み", faceCalm: "落ち着いた顔",
    editorialMoss: "セージグリーン", editorialBlue: "くすみブルー",
    rifle: "ライフル", wand: "小杖", staff: "大杖", orb: "オーブ", cross: "大十字架",
    newCharacter: "新しいキャラクター", backToSelect: "キャラクター選択へ", logOut: "ログアウト",
    equipmentJob: "職業", equipmentOffhand: "サブ装備", emptyOffhand: "なし", starterShield: "初心者の盾", shieldEquipment: "盾", axe1h: "片手斧", axe2h: "両手斧", thrown: "投擲武器", dualOrb: "双オーブ", book: "片手の魔導書", codex: "両手の魔導書", equipmentWeapon: "武器", fighter: "ファイター", ranger: "レンジャー", spellcaster: "術師", supporter: "サポーター",
    beginner: "ビギナー", talkToIona: "Ionaと話す", chooseArchetype: "職業を選ぶ", confirmArchetype: "転職を確定する",
    ionaTraining: "ビギナーのJob Lv.が10になったら、職業を選びに来てください。",
    ionaChoose: "職業を選んでください。確定するとJob Lv. 1から始まります。",
    ionaAlreadyPromoted: "すでに職業を選んでいます。", archetypeChanged: "{job}に転職しました",
    ionaReady: "ガドリニウムのIonaと話して職業を選ぼう",
    unarmed: "素手", dagger: "短剣", sword: "剣", greatsword: "大剣", bow: "弓", crossbow: "クロスボウ",
    scepter1h: "片手の王笏", scepter2h: "両手の王笏", staff1h: "片手杖", staff2h: "両手杖",
    accountMissing: "このブラウザーにアカウントがありません。", accountExists: "この名前は使用されています。", passwordMismatch: "パスワードが一致しません。",
    nameEmpty: "名前を入力してください。", nameExists: "同じ名前のキャラクターがいます。", saveUnavailable: "保存領域が使用できません。ページを閉じるまでデータが保持されます。",
    defaultLook: "初期設定",
    maleSweep: "無造作ショート（初期設定）", maleQuiff: "フェードクイッフ", maleHawk: "ソフトモヒカン", maleUndercut: "アシンメトリーアンダーカット",
    maleTwists: "ショートツイスト", maleCrop: "フレンチクロップ", maleMullet: "ショートマレット",
    femaleBob: "カーテンボブ（初期設定）", femalePonytail: "ローポニーテール", femaleFishtail: "フィッシュボーン", femalePixie: "流し前髪ピクシー",
    femaleTwinBraids: "低めの三つ編みツイン", femaleCrown: "クラウンブレイド", femaleCurls: "センター分けロングカール",
    umber: "濃い茶", chestnut: "栗色", sand: "砂色", silver: "銀", plum: "紫", blue: "青", moss: "緑", amber: "琥珀", rose: "桃色",
    monument: "ガドリニウム記念碑", salvage: "残骸置き場", southPortal: "フィールド01へ", returnPortal: "ガドリニウムへ",
    welcomeTown: "ようこそ", welcomeField: "探索開始", fieldTag: "町の外 · 初心者フィールド",
    fieldHint: "モンスターを左クリックまたはタップして攻撃", townHint: "左クリックまたはタップで移動 · ホイールでズーム",
    defeated: "HPが尽き、ガドリニウムに戻りました。", lostTarget: "対象に届きません。",
    baseLevel: "Base Lv.", jobLevel: "Job Lv.", kills: "討伐数", levelUp: "レベルアップ",
    statPoints: "ステータスポイント", skillPoints: "スキルポイント", beginnerSkillPoints: "ビギナーのスキルポイント", undoStats: "取り消す", confirmStats: "確定",
    previewStats: "変更後", statCost: "必要 {points}", decreaseStat: "{stat}を下げる", increaseStat: "{stat}を上げる", combatMiss: "ミス",
    "web-jelly": "単眼ウェブゼリー", sporecap: "スポアキャップ", "ring-crawler": "リングクローラー", "drift-ray": "ドリフトレイ",
    "jelly-thread": "ゼリーの糸", "spore-cap": "胞子のかさ", "ring-fragment": "リングのかけら", "drift-membrane": "レイの膜",
    arrival: "ガドリニウムのフィールド01を探索", objective: "南の転送門を通り、モンスターを1体倒そう。",
  },
};

const hairstyles = {
  male: ["maleSweep", "maleQuiff", "maleHawk", "maleUndercut", "maleTwists", "maleCrop", "maleMullet"],
  female: ["femaleBob", "femalePonytail", "femaleFishtail", "femalePixie", "femaleTwinBraids", "femaleCrown", "femaleCurls"],
};
const hairPalette = { defaultLook: "", umber: "#382c2a", chestnut: "#a2573f", sand: "#c6a16d", silver: "#bfc4ce", plum: "#806090", blue: "#4f6c9e" };
const eyePalette = { defaultLook: "", umber: "#503428", moss: "#74915b", amber: "#be8d3d", plum: "#9c6db6", blue: "#5890bb", rose: "#b56a93" };
const defaultAppearance = { body: "male", style: 0, hair: "defaultLook", eye: "defaultLook" };

const savePrefix = "reo:draft05:";
const activeSessionKey = "reo:draft05:active-session";
const temporarySaves = new Map();
let browserSaveAvailable = true;
let accountKey = "";
let guestAccount = false;
let selectedCharacter = "";
let launchView = "log-in";
let creatorDirection = avatarFacing.right;
let restoredAdventure = null;
const rosterSlots = 3;

function readSave(key) {
  let raw = temporarySaves.get(key);
  try {
    const stored = localStorage.getItem(savePrefix + key);
    if (raw === undefined) raw = stored;
  } catch {
    browserSaveAvailable = false;
  }
  try {
    return JSON.parse(raw ?? "null");
  } catch {
    return null;
  }
}

function writeSave(key, value) {
  const raw = JSON.stringify(value);
  try {
    localStorage.setItem(savePrefix + key, raw);
    temporarySaves.delete(key);
  } catch {
    browserSaveAvailable = false;
    temporarySaves.set(key, raw);
  }
}

function deleteGameSaves() {
  const keys = new Set(temporarySaves.keys());
  for (let index = 0; index < localStorage.length; index++) {
    const key = localStorage.key(index);
    if (key?.startsWith(savePrefix)) keys.add(key.slice(savePrefix.length));
  }
  let deleted = false;
  for (const key of keys) {
    if (key.startsWith("account:")) {
      const account = readSave(key);
      if (!account?.characters?.length) continue;
      localStorage.setItem(savePrefix+key,JSON.stringify({ ...account, characters:[] }));
    } else if (key === "guest-roster" || key.startsWith("character:")) {
      localStorage.removeItem(savePrefix+key);
    } else {
      continue;
    }
    temporarySaves.delete(key);
    deleted = true;
  }
  return deleted;
}

function setupSaveReset() {
  const dialog = document.querySelector("#save-reset");
  const status = document.querySelector("#save-reset-status");
  document.querySelector("#open-save-reset").addEventListener("click", () => {
    dialog.returnValue = "";
    dialog.showModal();
  });
  dialog.addEventListener("close", () => {
    if (dialog.returnValue !== "reset") return;
    let message;
    try {
      message = deleteGameSaves() ? "resetSavesDone" : "resetSavesEmpty";
    } catch {
      message = "resetSavesFailed";
    }
    selectedCharacter = "";
    clearActiveSession();
    status.dataset.text = message;
    status.textContent = translations[language.value][message];
    status.hidden = false;
  });
}

function newProgress() {
  const stats = defaultStats();
  return {
    progressionVersion,
    map: town.id, x: town.spawn.x, y: town.spawn.y, direction: avatarFacing.right,
    baseLevel: 1, jobLevel: 1, baseExp: 0, jobExp: 0, hp: 100, sp: maxSpFor(stats),
    job: "beginner", weapon: "dagger", offhand: "",
    equipment: equipmentDefaultLoadout("beginner"),
    stats, beginnerSkillPoints: 0,
    byte: 0, token: 0, kills: 0, items: {}, hotbar: {}, equipmentBag: [],
  };
}

function readProgress(id) {
  const defaults = newProgress();
  const stored = readSave("character:" + id);
  if (!stored || typeof stored !== "object") return defaults;
  if (stored.map === field.id) Object.assign(defaults, field.arrival, { map: field.id });
  for (const [key, value] of Object.entries(defaults)) {
    if (typeof value === "number" && Number.isFinite(stored[key]) && stored[key] >= 0) defaults[key] = stored[key];
  }
  const savedDirection = Math.floor(defaults.direction) % 8;
  defaults.direction = savedDirection >= 5 ? avatarFacing.left : avatarFacing.right;
  defaults.job = validDollJob(stored.job);
  defaults.weapon = stored.weapon;
  defaults.offhand = stored.offhand;
  const equipment = equipmentDefaultLoadout(defaults.job);
  if (defaults.weapon === "unarmed") equipment.weapon = "";
  else {
    const legacyType = ({ scepter1h: "wand", scepter2h: "staff" })[defaults.weapon] ?? defaults.weapon;
    const legacyWeapon = equipmentWeaponItem(defaults.job, legacyType, equipmentLevelSets[defaults.job][0]);
    if (legacyWeapon) equipment.weapon = legacyWeapon.id;
  }
  if (stored.equipment && typeof stored.equipment === "object" && !Array.isArray(stored.equipment)) {
    for (const [slot, id] of Object.entries(stored.equipment)) {
      const item = getEquipmentItem(id);
      if (item && item.slot === slot && item.job === defaults.job) equipment[slot] = id;
    }
  }
  defaults.equipment = equipment;
  normalizeLoadout(defaults);
  const legacyProgress = !(stored.progressionVersion >= progressionVersion);
  const oldBaseRequirement = legacyProgress ? 28 + (Math.max(1, Math.floor(defaults.baseLevel)) - 1) * 12 : null;
  const oldJobRequirement = legacyProgress ? 21 + (Math.max(1, Math.floor(defaults.jobLevel)) - 1) * 9 : null;
  normalizeExperience(defaults, "baseLevel", "baseExp", baseExperience, oldBaseRequirement);
  normalizeExperience(defaults, "jobLevel", "jobExp", jobExperienceFor(defaults.job), oldJobRequirement);
  defaults.progressionVersion = progressionVersion;
  defaults.stats = restoreStats(stored.stats, defaults.baseLevel);
  const maxSp = maxSpFor(defaults.stats);
  defaults.sp = Number.isFinite(stored.sp) && stored.sp >= 0 ? Math.min(maxSp, Math.floor(stored.sp)) : maxSp;
  defaults.beginnerSkillPoints = defaults.job === "beginner" ? 0
    : Number.isFinite(stored.beginnerSkillPoints)
      ? Math.min(beginnerJobExperience.length, Math.max(0, Math.floor(stored.beginnerSkillPoints)))
      : beginnerJobExperience.length;
  // Rebase old saves so players keep their position in the original area.
  if (defaults.map === field.id && stored.fieldLayoutVersion === undefined && Number.isFinite(stored.x) && stored.x >= 0) {
    defaults.x += fieldExpansionPerSide;
  }
  for (const key of ["items", "hotbar"]) {
    if (stored[key] && typeof stored[key] === "object" && !Array.isArray(stored[key])) defaults[key] = stored[key];
  }
  if (Array.isArray(stored.equipmentBag)) {
    defaults.equipmentBag = stored.equipmentBag.map(entry => {
      if (typeof entry === "string") return getEquipmentItem(entry) ? entry : "";
      if (getEquipmentItem(entry?.itemId)) return entry.itemId;
      if (entry?.type === "weapon" && typeof entry.id === "string") return equipmentWeaponItem(defaults.job, entry.id)?.id ?? "";
      return "";
    }).filter(Boolean);
  }
  return defaults;
}

function accountCharacters() {
  const key = accountStorageKey();
  const account = key && readSave(key);
  return Array.isArray(account?.characters) ? account.characters : [];
}

function accountStorageKey() {
  return guestAccount ? "guest-roster" : accountKey && "account:" + accountKey;
}

function normalizedName(name) {
  return name.trim().normalize("NFKC").toLowerCase();
}

function reportLauncher(form, key) {
  const message = form.querySelector("[data-launch-message]");
  message.hidden = !key;
  if (key) message.dataset.text = key;
  else delete message.dataset.text;
  message.textContent = key ? translations[language.value][key] : "";
}

function showLauncher(view) {
  launchView = view;
  for (const panel of document.querySelectorAll("[data-launch-view]")) panel.hidden = panel.id !== view;
  if (["create-character", "select-character"].includes(view)) saveActiveSession(view);
  if (view === "create-character") {
    document.querySelector("#back-to-roster").hidden = accountCharacters().length === 0;
    updateCreator();
  }
  if (view === "select-character") renderRoster();
}

function saveActiveSession(view = "select-character", characterId = "") {
  if (!guestAccount && !accountKey) return;
  try {
    sessionStorage.setItem(activeSessionKey, JSON.stringify({
      guest: guestAccount,
      accountKey: guestAccount ? "" : accountKey,
      view,
      characterId,
    }));
  } catch {}
}

function clearActiveSession() {
  try { sessionStorage.setItem(activeSessionKey, JSON.stringify({ signedOut: true })); } catch {}
}

function restoreSingleCharacterOnReload() {
  const navigation = performance.getEntriesByType("navigation")[0];
  if (navigation?.type !== "reload") return "log-in";
  const candidates = [];
  try {
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);
      if (!key?.startsWith(savePrefix)) continue;
      const saveKey = key.slice(savePrefix.length);
      if (saveKey !== "guest-roster" && !saveKey.startsWith("account:")) continue;
      const roster = readSave(saveKey);
      if (!Array.isArray(roster?.characters)) continue;
      for (const character of roster.characters) {
        candidates.push({ guest: saveKey === "guest-roster", accountKey: saveKey.startsWith("account:") ? saveKey.slice(8) : "", character });
      }
    }
  } catch { return "log-in"; }
  if (candidates.length !== 1) return "log-in";
  const [candidate] = candidates;
  guestAccount = candidate.guest;
  accountKey = candidate.accountKey;
  selectedCharacter = candidate.character.id;
  restoredAdventure = { character: candidate.character, progress: readProgress(candidate.character.id) };
  saveActiveSession("game", candidate.character.id);
  return "select-character";
}

function restoreActiveSession() {
  let session;
  try { session = JSON.parse(sessionStorage.getItem(activeSessionKey) ?? "null"); } catch {}
  if (session?.signedOut) return "log-in";
  if (!session) return restoreSingleCharacterOnReload();
  if (session.guest !== true && typeof session.accountKey !== "string") return "log-in";
  guestAccount = session.guest === true;
  accountKey = guestAccount ? "" : session.accountKey;
  if (!guestAccount && !readSave("account:" + accountKey)) {
    guestAccount = false;
    accountKey = "";
    clearActiveSession();
    return "log-in";
  }
  const characters = accountCharacters();
  const character = characters.find(item => item.id === session.characterId);
  if (character) {
    selectedCharacter = character.id;
    restoredAdventure = { character, progress: readProgress(character.id) };
    return "select-character";
  }
  selectedCharacter = characters[0]?.id ?? "";
  return session.view === "create-character" && characters.length < rosterSlots
    ? "create-character"
    : characters.length ? "select-character" : "create-character";
}

function resumeActiveSession() {
  if (!restoredAdventure) return false;
  const saved = restoredAdventure;
  restoredAdventure = null;
  enterAdventure(saved.character, saved.progress);
  return true;
}

function formAppearance(form) {
  const body = form.elements.body.value === "female" ? "female" : "male";
  const eye = form.elements.eye.value;
  return {
    body, rig: "editorial",
    style: editorialAvatar.choice(Number(form.elements.style.value)),
    face: editorialAvatar.choice(Number(form.elements.face.value)),
    hair: Object.hasOwn(hairPalette, form.elements.hair.value) ? form.elements.hair.value : "defaultLook",
    eye: Object.hasOwn(editorialAvatar.creatorOptions(body).eyes, eye) ? eye : "defaultLook",
  };
}

function updateCreator() {
  const form = document.querySelector("#character-form");
  updateHairstyleOptions(form);
  drawAvatarPreview(document.querySelector("#creator-preview"), formAppearance(form), false, creatorDirection);
  document.querySelector("#creator-angle").textContent =
    draftText[language.value][creatorDirection === avatarFacing.left ? "rotateLeft" : "rotateRight"];
}

function openCreator() {
  if (!accountStorageKey() || accountCharacters().length >= rosterSlots) return;
  const form = document.querySelector("#character-form");
  form.reset();
  reportLauncher(form, "");
  creatorDirection = avatarFacing.right;
  showLauncher("create-character");
}

function makeCharacterCard(character, strings, cards) {
  const card = document.createElement("button");
  const art = document.createElement("span");
  const preview = document.createElement("canvas");
  const caption = document.createElement("span");
  const name = document.createElement("strong");
  const level = document.createElement("small");
  card.type = "button";
  card.className = "roster-card";
  card.setAttribute("aria-pressed", String(character.id === selectedCharacter));
  art.className = "roster-art";
  caption.className = "roster-caption";
  preview.width = avatarFrame.width;
  preview.height = avatarFrame.height;
  preview.setAttribute("aria-hidden", "true");
  const progress = readProgress(character.id);
  drawAvatarPreview(preview, { ...character.look, job: progress.job, weapon: progress.weapon });
  name.textContent = character.name;
  level.textContent = strings[progress.job] + " · " + strings.baseLevel + " " + progress.baseLevel + " · " + strings.jobLevel + " " + progress.jobLevel;
  art.append(preview);
  caption.append(name, level);
  card.append(art, caption);

  function selectCard() {
    selectedCharacter = character.id;
    for (const entry of cards) entry.setAttribute("aria-pressed", String(entry === card));
  }
  function enterCard() {
    if (launchView !== "select-character" || activeCharacter) return;
    selectCard();
    enterAdventure(character, readProgress(character.id));
  }
  card.addEventListener("click", event => {
    selectCard();
    if (event.detail === 0) enterCard();
  });
  card.addEventListener("dblclick", enterCard);
  let lastTouch = -Infinity;
  card.addEventListener("pointerup", event => {
    if (event.pointerType !== "touch") return;
    if (event.timeStamp - lastTouch < 420) enterCard();
    lastTouch = event.timeStamp;
  });
  cards.push(card);
  return card;
}

function renderRoster() {
  const list = document.querySelector("#roster");
  const overflow = document.querySelector("#legacy-roster");
  const legacy = document.querySelector("#legacy-cards");
  const characters = accountCharacters();
  if (!characters.some(character => character.id === selectedCharacter)) selectedCharacter = characters[0]?.id ?? "";
  const strings = translations[language.value];
  const cards = [];
  list.replaceChildren();
  legacy.replaceChildren();
  for (let slot = 0; slot < rosterSlots; slot++) {
    const character = characters[slot];
    if (character) {
      list.append(makeCharacterCard(character, strings, cards));
      continue;
    }
    const empty = document.createElement("button");
    const plus = document.createElement("span");
    const label = document.createElement("span");
    empty.type = "button";
    empty.className = "roster-card roster-empty";
    plus.className = "slot-plus";
    plus.textContent = "+";
    plus.setAttribute("aria-hidden", "true");
    label.textContent = strings.createCharacter;
    empty.append(plus, label);
    empty.addEventListener("click", openCreator);
    list.append(empty);
  }
  overflow.hidden = characters.length <= rosterSlots;
  for (const character of characters.slice(rosterSlots)) legacy.append(makeCharacterCard(character, strings, cards));
}

function refreshLauncherAppearance() {
  clearAvatarCaches();
  if (!document.querySelector("#launcher").hidden) {
    if (launchView === "create-character") updateCreator();
    if (launchView === "select-character") renderRoster();
  }
  refreshEquipmentPortrait();
}

function refreshEquipmentPortrait() {
  if (!activeCharacter) return;
  renderEquippedSlots();
  const look = { ...activeCharacter.look, job: progress.job, weapon: progress.weapon };
  drawAvatarPreview(document.querySelector("#profile-portrait"), look, false, player.direction);
  drawAvatarPreview(document.querySelector("#hud-portrait"), look, true, player.direction);
}

function labelEquipment() {
  const strings = translations[language.value];
  document.querySelector("#equipment-job").textContent = strings[progress.job];
}

function updateLauncherLabels() {
  updateHairstyleOptions(document.querySelector("#character-form"));
  for (const label of document.querySelectorAll("#hair-colors [data-color]")) {
    label.title = translations[language.value][label.dataset.color];
  }
  if (launchView === "select-character") renderRoster();
}

function updateHairstyleOptions(form) {
  const select = form.elements.style;
  const { body, style } = formAppearance(form);
  const locale = language.value;
  if (select.dataset.body === body && select.dataset.locale === locale) return;
  select.dataset.body = body;
  select.dataset.locale = locale;
  const strings = translations[locale];
  const options = editorialAvatar.creatorOptions(body);
  select.replaceChildren();
  for (const [index, key] of options.styles.entries()) {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = strings[key];
    select.append(option);
  }
  select.value = String(style);
  const face = form.elements.face;
  const previousFace = editorialAvatar.choice(Number(face.value));
  face.replaceChildren(...options.faces.map((key, index) => new Option(strings[key], index)));
  face.value = String(previousFace);
  for (const label of form.querySelectorAll("#eye-colors [data-color]")) {
    const key = label.dataset.color;
    const textKey = key === "moss" ? "editorialMoss" : key === "blue" ? "editorialBlue" : key;
    label.title = strings[textKey];
    label.querySelector(".screen-reader").dataset.text = textKey;
    label.querySelector(".screen-reader").textContent = strings[textKey];
    label.querySelector(".swatch").style.setProperty("--swatch",options.eyes[key]);
  }
}

function setupLauncher() {
  const login = document.querySelector("#login-form");
  const register = document.querySelector("#register-form");
  const creator = document.querySelector("#character-form");
  setupSaveReset();
  const remember = login.elements.remember;
  const rememberedId = readSave("remembered-id");
  if (typeof rememberedId === "string" && rememberedId) {
    login.elements.username.value = rememberedId;
    remember.checked = true;
  }
  remember.addEventListener("change", () => {
    if (!remember.checked) writeSave("remembered-id", null);
  });
  for (const [id, direction] of [["rotate-left", avatarFacing.left], ["rotate-right", avatarFacing.right]]) {
    document.querySelector("#" + id).addEventListener("click", () => {
      creatorDirection = direction;
      updateCreator();
    });
  }
  const palettes = {
    hair: { ...hairPalette, defaultLook: "#54382f" },
    eye: editorialAvatar.creatorOptions("male").eyes,
  };
  for (const [type,palette] of Object.entries(palettes)) {
    const swatches = document.querySelector("#" + type + "-colors .swatches");
    for (const [key,color] of Object.entries(palette)) {
      const label = document.createElement("label");
      const input = document.createElement("input");
      const chip = document.createElement("span");
      const accessible = document.createElement("span");
      input.type = "radio";
      input.name = type;
      input.value = key;
      input.defaultChecked = key === "defaultLook";
      label.dataset.color = key;
      chip.style.setProperty("--swatch",color);
      chip.className = "swatch";
      chip.setAttribute("aria-hidden", "true");
      accessible.className = "screen-reader";
      accessible.dataset.text = key;
      label.append(input,chip,accessible);
      swatches.append(label);
    }
  }

  for (const control of document.querySelectorAll("[data-launch]")) {
    control.addEventListener("click", () => {
      const view = control.dataset.launch;
      if (view === "log-in") {
        clearActiveSession();
        accountKey = "";
        guestAccount = false;
        selectedCharacter = "";
      }
      showLauncher(view);
    });
  }

  login.addEventListener("submit", event => {
    event.preventDefault();
    const key = normalizedName(login.elements.username.value);
    const exists = key && readSave("account:" + key);
    login.elements.password.value = "";
    if (!exists) return reportLauncher(login, "accountMissing");
    guestAccount = false;
    accountKey = key;
    writeSave("remembered-id", remember.checked ? login.elements.username.value.trim() : null);
    reportLauncher(login, "");
    if (accountCharacters().length) showLauncher("select-character");
    else openCreator();
  });
  document.querySelector("#guest-entry").addEventListener("click", () => {
    accountKey = "";
    guestAccount = true;
    selectedCharacter = "";
    login.elements.password.value = "";
    reportLauncher(login, "");
    if (accountCharacters().length) showLauncher("select-character");
    else openCreator();
  });
  register.addEventListener("submit", event => {
    event.preventDefault();
    const key = normalizedName(register.elements.username.value);
    if (!key) return reportLauncher(register, "nameEmpty");
    if (readSave("account:" + key)) return reportLauncher(register, "accountExists");
    if (register.elements.password.value !== register.elements.confirm.value) return reportLauncher(register, "passwordMismatch");
    guestAccount = false;
    accountKey = key;
    writeSave("account:" + key, { characters: [] });
    login.elements.username.value = register.elements.username.value.trim();
    register.reset();
    reportLauncher(register, "");
    openCreator();
  });
  creator.addEventListener("input", event => {
    if (event.target.name !== "name") updateCreator();
  });
  creator.addEventListener("submit", event => {
    event.preventDefault();
    const storageKey = accountStorageKey();
    if (!storageKey) return;
    const name = creator.elements.name.value.trim();
    const characters = accountCharacters();
    if (characters.length >= rosterSlots) return reportLauncher(creator, "rosterFull");
    if (!name) return reportLauncher(creator, "nameEmpty");
    if (characters.some(record => normalizedName(record.name) === normalizedName(name))) return reportLauncher(creator, "nameExists");
    const id = globalThis.crypto?.randomUUID?.() ?? (Date.now() + "-" + Math.random().toString(36).slice(2));
    const record = { id, name, look: formAppearance(creator) };
    writeSave("character:" + id, newProgress());
    writeSave(storageKey, { characters: [...characters, record] });
    selectedCharacter = id;
    reportLauncher(creator, "");
    showLauncher("select-character");
  });
  document.querySelector("#return-roster").addEventListener("click", returnToRoster);
  for (const name of avatarSpriteNames) {
    sprites[name].addEventListener("load", refreshLauncherAppearance);
  }
  editorialAvatar.ready.then(refreshLauncherAppearance);
  showLauncher(restoreActiveSession());
}
