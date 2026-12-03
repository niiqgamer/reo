# มอนสเตอร์

มอนสเตอร์ใน Field 01 มี 54 ตัว แบ่งเป็นตัวปกติ 46 ตัวและ Elite 8 ตัว ข้อมูล HP ดาเมจ EXP และ Byte ในตารางเป็นค่าต่อตัวปกติ

| มอนสเตอร์ | ประเภท | ปกติ | Elite | HP | ดาเมจ | Base EXP | Job EXP | Byte | ไอเท็ม |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| Web Jelly | Melee | 10 | 2 | 22 | 4 | 300 | 80 | 5 | `jelly-thread` |
| Sporecap | Magic | 13 | 2 | 26 | 4 | 320 | 100 | 6 | `spore-cap` |
| Ring Crawler | Melee | 13 | 2 | 31 | 5 | 340 | 124 | 7 | `ring-fragment` |
| Drift Ray | Ranged | 10 | 2 | 29 | 6 | 360 | 148 | 8 | `drift-membrane` |

มอนที่พักอยู่จะขยับทีละช่วงในรัศมี 0.9 ช่องจากรัง แล้วหยุดประมาณ 1.1–2.9 วินาที หันซ้าย–ขวาตามทิศทางบนจอและหันหาเป้าหมายก่อนเริ่มโจมตี เมื่อผู้เล่นเลือกโจมตี มอนจะหยุดเดินเล่นแล้วใช้กฎต่อสู้ตามปกติ

- **Web Jelly** ย่อตัววางน้ำหนักแล้วเด้งสั้น ๆ
- **Sporecap** ย่ำเบา ๆ และโยกตัวตามจังหวะก้าว
- **Ring Crawler** ขยับต่ำติดพื้นด้วยก้าวสั้นถี่
- **Drift Ray** ลอยต่ำและเอียงตัวเมื่อเคลื่อนที่

โหมดลดการเคลื่อนไหวปิดการย่อ เด้ง และเอียงของภาพ มอนยังเดินและหันตามทิศทางได้

## Path to The Great

แมพตีนเขาทางเหนือของเมืองมีมอน 56 ตัว ปกติ 48 ตัว Elite 8 ตัว ค่าทั้งหมดเป็น mock ตั้งให้เก่งกว่า Field 01 ราวเท่าตัว (HP และดาเมจประมาณสองเท่า) ทุกตัวยังไม่ Aggressive ภาพทุกตัวหันขวา [รายละเอียดแมพ](great-path.md)

| มอนสเตอร์ | ธาตุ | ประเภท | เลเวล | ปกติ | Elite | HP | ดาเมจ | Base EXP | Job EXP | Byte | สถานะ / Elite | ดรอป |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| Crag Tardigrade | Earth | Melee | 14 | 12 | 2 | 62 | 10 | 680 | 248 | 14 | มึนงง / แข็งเป็นหิน | `crag-claw` 50%, `crag-shell` 25%, `orbit-key` 0.5% |
| Glass Diatom | Water | Ranged | 16 | 12 | 2 | 58 | 12 | 720 | 296 | 16 | เย็นจัด / โดนสาป | `pore-frustule` 50%, `glass-sliver` 25%, `star-cube` 0.5% |
| Grassleaf Euglena | Wind | Magic | 12 | 12 | 2 | 52 | 8 | 640 | 200 | 12 | ติดพิษ / ติดพิษ | `eyespot-cyst` 50%, `flagellum-strand` 25%, `galaxy-vial` 0.5% |
| Coil Vorticella | Neutral | Melee | 10 | 12 | 2 | 44 | 8 | 600 | 160 | 10 | – / มึนงง | `coil-sprout` 50%, `cilia-crown` 25%, `eclipse-amulet` 0.5% |

ภาพอยู่ที่ `sprites/editorial/<id>.png` และ `<id>-elite.png` ตัดจากชีตมอนสเตอร์ที่ผู้ใช้ให้มา มอนใหม่ทั้ง 4 ตัวใช้ท่าเดินแบบ Sporecap

เศษและลูกแสงเมื่อมอนสเตอร์ตายมีทั้งสีขาวและสีธาตุประจำสายพันธุ์ ส่วน Elite มีเศษสีทองผสมด้วย โดย Web Jelly ให้แสงไฟสีส้มแดง, Sporecap ให้แสงพิษสีม่วง, Ring Crawler ให้แสงดินสีน้ำตาลทอง และ Drift Ray ให้แสงน้ำสีฟ้า ดูจังหวะการแตกเศษใน [ระบบต่อสู้](combat.md)

| ประเภท | ระยะโจมตี | ระยะตรวจจับของ Elite |
|---|---:|---:|
| Melee | 1–2 | 5 |
| Ranged | 1–9 | 9 |
| Magic | 1–7 | 7 |

Elite เป็น Aggressive ทุกสายพันธุ์ เริ่มไล่เมื่อผู้เล่นเข้าระยะตรวจจับและมีทางโล่งถึงตัว เมื่อผู้เล่นออกห่างรังเกิน 14 ช่อง Elite จะกลับรัง ตัวปกติเริ่มสู้เมื่อถูกโจมตี ท่าที่มีสถานะมีโอกาสติดตาม `statusChance` / `eliteStatusChance` ของแต่ละสายพันธุ์ (ตอนนี้ 25% ทุกตัว) เมื่อโจมตีโดน โดย VIT ของผู้เล่นลดโอกาสติดพิษและมึนงง มอนปกติ Sporecap ใช้ติดพิษ, Ring Crawler ใช้มึนงง และ Drift Ray ใช้เย็นจัด ส่วน Elite เรียงตามตารางใช้ไฟไหม้, ติดพิษ, แข็งเป็นหิน และโดนสาป

Elite มี HP 2.45 เท่าโดยปัดเป็นจำนวนเต็ม ดาเมจโจมตี 2 เท่า รางวัล Base EXP และ Byte 3 เท่า (Byte สุ่มระหว่าง `byteMin`–`byteMax` แล้วคูณ) ส่วน Job EXP 2 เท่า และดรอปไอเท็ม 2 ชิ้น ตัวปกติกลับมาหลัง 11 วินาทีและ Elite หลัง 23 วินาที

ใต้มอนแต่ละตัวมีหลอดเลือดเล็ก 56×5px ส่วนมอนที่กำลังตี มอนที่ Lock ไว้ หรือมอนที่ไล่ตีผู้เล่นอยู่ จะแสดงชื่อ เลเวล ธาตุ สถานะ และเลือดที่ [แผงเลือดมอน](monster-panel.md) ตัว Elite มีป้าย `★ Elite` และหลอดสีทอง

- ค่าสายพันธุ์และรังอยู่ใน `species` ของ [monsters.js](../dist/monsters.js) ซึ่งสร้างจาก Monster Studio ตัวที่เกิดจริง รางวัล และการเกิดซ้ำอยู่ใน [combat.js](../dist/combat.js)
- มอนหันซ้ายหรือขวาตามทางที่เดิน และหันหาผู้เล่นทุกครั้งที่ตั้งท่าโจมตี เกมกลับด้านภาพตาม `artFacing` ของสายพันธุ์ ซึ่งบอกว่าภาพต้นฉบับหันไปทางไหน (`"right"` หรือ `"left"`) ตอนนี้ Ring Crawler หันซ้าย ตัวอื่นหันขวา ภาพปกติและ Elite ต้องหันทางเดียวกัน ภาพที่วาดหน้าตรงมองกล้องจะดูไม่หันแม้กลับด้าน จึงต้องใช้ภาพเฉียง 3/4
- ภาพ Web Jelly และ Sporecap (ปกติและ Elite) เปลี่ยนเป็นแบบเฉียง 3/4 หันขวา จากแผ่นภาพ ImageGen 4 คอลัมน์ × 3 แถว (เฉียง 20°, 35°, 50°) ที่สร้างจากภาพเดิม โดยเลือกแถวกลาง 35° ตัดเป็นภาพละตัวที่ขอบโปร่ง
- เกมโหลดภาพตาม ID และรูปแบบ `<id>-elite.png` จาก [editorial](../dist/sprites/editorial/) ดู [การต่อสู้](combat.md) และ [รายการของดรอป](itemdb_etc.md)

## Monster Studio

[monster-admin.html](../drafts/monster-admin.html) ใช้สร้างและแก้มอนสเตอร์ เปิดผ่าน localhost ด้วย Chrome หรือ Edge ปุ่ม “บันทึกดราฟท์” เก็บงานไว้ใน `localStorage` ของเบราว์เซอร์ ส่วนปุ่ม **นำเข้าเกมจริง** เขียนข้อมูลลงโปรเจกต์ หน้าจอพอดีจอโดยไม่มีแถบเลื่อน แบ่งเป็นแท็บ

- **Basic Info** ชื่อไทย อังกฤษ ญี่ปุ่น, Monster ID, Races, Sizes, Elements, เลเวล, “แมพที่อาศัย” (`map`), ภาพปกติ/Elite และ “ภาพหันไปทาง” ขวาหรือซ้าย (`artFacing`) ให้ตรงกับภาพที่อัปโหลด
- **Primary Stats** STR, AGI, VIT, INT, DEX, LUK
- **Secondary Stats** HP, DEF, MDEF, Range, Attack, Magic Attack และค่าคำนวณ Required HIT / Required FLEE พร้อมช่องลองใส่ Lv/DEX/AGI ผู้เล่น
- **Abilities & AI** รูปแบบการโจมตี สถานะของตัวปกติและ Elite และ Monster AI: Aggressive, Looter, Run-away, Immobile
- **Rewards** Base/Job EXP, Bytes ต่ำสุด–สูงสุด (สุ่มจำนวนเต็มในช่วงนี้) และไอเท็มดรอป 5 ช่องแบบเมนูมีรูป แต่ละช่องมีอัตราดรอป 0–100% (ทศนิยมได้) ช่องที่ต่ำกว่า 1% มีเครื่องหมาย ★ บอกว่าเป็นของหายาก
- **จุดเกิด** วางพิกัดบนผังของแมพที่มอนอาศัย แยกปกติ/Elite ผังแสดงสิ่งกีดขวาง สันเขา วาร์ปทุกจุด และรังของมอนตัวอื่นในแมพเดียวกัน ถ้าเปลี่ยนแมพแล้วจุดที่วางไว้ใช้ไม่ได้ Studio จะไม่ให้บันทึกจนกว่าจะลบจุดนั้น ตัวที่ไม่ได้ระบุพิกัดจะสุ่มตำแหน่งในช่องว่างของแมพ ปุ่ม “ลองสุ่มจุดเกิด” แสดงตัวอย่างผลสุ่ม

Required HIT / FLEE ใช้สูตรแบบ RO ซึ่งเป็นแต้ม HIT/FLEE ไม่ใช่สเตตัส

- HIT = Lv + DEX และ FLEE = Lv + AGI ทั้งผู้เล่นและมอน
- โอกาสโดนตี = 80% + HIT ฝ่ายตี − FLEE ฝ่ายหลบ ผู้เล่นตีโดน 5–100% และหลบได้ 5–95%
- Required HIT = Lv มอน + AGI มอน + 20 คือ HIT ที่ผู้เล่นตีโดน 100%
- Required FLEE = Lv มอน + DEX มอน + 75 คือ FLEE ที่ผู้เล่นหลบได้ 95%
- ช่องลองเทียบรับ Lv, DEX และ AGI ของผู้เล่น แล้วแสดง HIT/FLEE กับเปอร์เซ็นต์ตีโดนและหลบ

เกมใช้สูตรเดียวกันใน [progression.js](../dist/progression.js) ดู [ระบบต่อสู้](combat.md#hit-และ-flee) ตอนนี้ทุกสายพันธุ์มี `agi: 1` และ `dex: 1` ส่วน Elite ใช้ HIT/FLEE เท่าตัวปกติ

### นำเข้าเกมจริง

1. บันทึกดราฟท์ทุกตัวที่แก้ค้างไว้ก่อน ปุ่มจะไม่ทำงานถ้ายังมีงานค้าง
2. กดปุ่มแล้วยืนยัน ครั้งแรกเลือกโฟลเดอร์ `dist` ของโปรเจกต์และอนุญาตให้เขียนไฟล์ เบราว์เซอร์จำโฟลเดอร์ไว้ ครั้งต่อไปขอแค่สิทธิ์
3. Studio เขียน [monsters.js](../dist/monsters.js) ใหม่ทั้งไฟล์ และเขียนภาพ `sprites/editorial/<id>.png` กับ `<id>-elite.png` จากภาพที่อัปโหลด (แปลง WebP เป็น PNG) หรือคัดลอกภาพเดิมเมื่อเปลี่ยน ID มอนใหม่ที่ไม่มีภาพ Elite ใช้ภาพปกติแทน
4. ดราฟท์ในเบราว์เซอร์ถูกล้าง Studio รีโหลดข้อมูลจากไฟล์ใหม่ รีโหลดเกมเพื่อเห็นผล แล้ว commit ไฟล์ที่เปลี่ยนตามปกติ

ทุกตัวต้องมีภาพปกติ ไอเท็มดรอปไม่บังคับ ไอเท็มที่ใช้ได้ตอนนี้คือของ Field 01 4 ชิ้น (`jelly-thread`, `spore-cap`, `ring-fragment`, `drift-membrane`) และของ Path to The Great 12 ชิ้น ([Etcs](itemdb_etc.md)) Studio เขียน `category` ของไอเท็มที่มีประเภทลงตารางดรอปให้เอง (`orbit-key`, `star-cube`, `eclipse-amulet` เป็น `artifact` และ `galaxy-vial` เป็น `usable`) ส่วน “ผลึกแร่ (ตัวอย่าง)” ยังเป็นภาพตัวอย่างและไม่ถูกเขียนลงไฟล์ ช่องที่อัตรา 0% ก็ไม่ถูกเขียนเช่นกัน

ค่าที่เกมใช้แล้ว

- เลเวล ธาตุ รูปแบบการโจมตี HP, AGI, DEX และชื่อสามภาษา (`names`) ดาเมจใช้ Attack หรือ Magic Attack สำหรับมอนเวท
- สถานะและโอกาสติดของตัวปกติและ Elite, Monster AI ทั้ง 4 แบบ, Base/Job EXP และ Bytes สุ่มระหว่างต่ำสุด–สูงสุด
- ไอเท็มดรอปทั้ง 5 ช่องเขียนเป็น `drops: [{"id": "spore-cap", "rate": 0.5}]` (rate เป็นเปอร์เซ็นต์) แต่ละช่องสุ่มแยกกัน ตัวปกติได้ 1 ชิ้น Elite 2 ชิ้น ตกพื้นให้ผู้เล่นเก็บ ของต่ำกว่า 1% มีแสงทองและประกาศเมื่อเก็บได้ ดู [ไอเท็มบนพื้น](combat.md#ไอเท็มบนพื้น)
- จำนวนปกติ/Elite ที่เกินจุดเกิดที่วางไว้จะสุ่มลงช่องว่างในแมพทุกครั้งที่โหลดเกม โดยห่างวาร์ปอย่างน้อย 5 ช่อง
- `map` บอกแมพล่าที่มอนเกิด (`field-01` หรือ `great-path`)

ค่าที่เก็บไว้แต่ยังไม่มีผลในเกม คือ Races, Sizes, STR, VIT, INT, LUK, DEF, MDEF และ Range มอนใหม่ใช้ท่าเดินแบบ Sporecap จนกว่าจะเพิ่มค่าใน `monsterMotion` ของ [combat.js](../dist/combat.js)

### Monster AI

ตั้งในแท็บ Abilities & AI ของ Studio ตอนนี้มอน 4 ตัวใน Field 01 ยังปิดทุกแบบ ส่วน Elite ไล่ผู้เล่นเองเสมอเหมือนเดิม

| ค่า | ในเกม |
|---|---|
| Aggressive | ตัวปกติไล่ผู้เล่นเองเมื่อเข้าระยะตรวจจับและมีทางโล่ง เหมือน Elite |
| Looter | ตอนที่ไม่ได้สู้ ถ้าเห็นไอเท็มบนพื้นภายใน 6 ช่องและอยู่ในเขตรัง จะรีบเดินไปขโมย ขึ้นข้อความ “ขโมย!” เก็บของไว้กับตัว และดรอปของที่ขโมยทั้งหมดพร้อมของตัวเองเมื่อถูกปราบ |
| Run-away | เมื่อ HP ต่ำกว่าครึ่งระหว่างสู้ จะหยุดโจมตีแล้วค่อย ๆ ถอยห่างจากผู้เล่นด้วยความเร็ว 1.6 ช่อง/วินาที (ผู้เล่น 3.6) ไม่ออกนอกเขต 14 ช่องจากรัง ถ้าถูกต้อนจนไม่มีทางถอยจะหันกลับมาสู้ |
| Immobile | ไม่เดินเลย ไม่เดินเล่น ไม่ไล่ ไม่หนี และไม่ขโมยของ แต่ยังโจมตีผู้เล่นที่อยู่ในระยะ ใช้กับรัง ไข่ หรือรังไหมในอนาคต ถ้าไม่อยากให้โจมตี ให้ตั้ง Attack เป็น 0 |

## พรอมป์มอนสเตอร์ดราฟท์ 05

ชุด A1–A3 สร้างด้วย ImageGen แต่ละชุดมีสี่สายพันธุ์พร้อม Elite รวม 24 ภาพ ชุด A1 เคยเป็นชุดที่เลือกใช้ใน Field 01 [ชุดภาพ A1–A3](../dist/sprites/gadolinium-05/monsters/)

<details>
<summary>monsters-a1</summary>

```text
Use case: stylized-concept. Input image is the REO A1 monster design approval. Preserve faithfully the eight different designs from ONLY the lower left panel, including their silhouettes, coloring, body shape, face and accents. RECREATE THESE as a clean production game sprite atlas, not the rest of the board. Native fully transparent backdrop. Exactly 4 equally spaced columns by 2 equally spaced rows, wide landscape, each creature completely and separately within its cell, with generous gutters all around (each sprite centered in its cell), all facing 3/4 towards the right on the screen, isometric game-camera, at rest. Top row left to right are four NORMAL alien monsters: webbed single-eye jelly; adorable round short-legged sporecap; ring-armored pebble crawler; tiny levitating stingray. Bottom row are precisely their corresponding ELITES from the board, ENLARGED with matching same-species shapes and art detail, not simply recolors. Soft game art, concise readable outline, varied shapes, clean edges and true alpha. No float shadow or ground below, no drawing around them, no labels, no text or dividers. Specific version colorways exactly match lower-left referenced designs.
```

</details>

<details>
<summary>monsters-a2</summary>

```text
Use case: stylized-concept. Input image is the REO A2 monster design approval. Preserve faithfully the eight different designs from ONLY the lower left panel, including their silhouettes, coloring, body shape, face and accents. RECREATE THESE as a clean production game sprite atlas, not the rest of the board. Native fully transparent backdrop. Exactly 4 equally spaced columns by 2 equally spaced rows, wide landscape, each creature completely and separately within its cell, with generous gutters all around (each sprite centered in its cell), all facing 3/4 towards the right on the screen, isometric game-camera, at rest. Top row left to right are four NORMAL alien monsters: webbed single-eye jelly; adorable round short-legged sporecap; ring-armored pebble crawler; tiny levitating stingray. Bottom row are precisely their corresponding ELITES from the board, ENLARGED with matching same-species shapes and art detail, not simply recolors. Soft game art, concise readable outline, varied shapes, clean edges and true alpha. No float shadow or ground below, no drawing around them, no labels, no text or dividers. Specific version colorways exactly match lower-left referenced designs.
```

</details>

<details>
<summary>monsters-a3</summary>

```text
Use case: stylized-concept. Input image is the REO A3 monster design approval. Preserve faithfully the eight different designs from ONLY the lower left panel, including their silhouettes, coloring, body shape, face and accents. RECREATE THESE as a clean production game sprite atlas, not the rest of the board. Native fully transparent backdrop. Exactly 4 equally spaced columns by 2 equally spaced rows, wide landscape, each creature completely and separately within its cell, with generous gutters all around (each sprite centered in its cell), all facing 3/4 towards the right on the screen, isometric game-camera, at rest. Top row left to right are four NORMAL alien monsters: webbed single-eye jelly; adorable round short-legged sporecap; ring-armored pebble crawler; tiny levitating stingray. Bottom row are precisely their corresponding ELITES from the board, ENLARGED with matching same-species shapes and art detail, not simply recolors. Soft game art, concise readable outline, varied shapes, clean edges and true alpha. No float shadow or ground below, no drawing around them, no labels, no text or dividers. Specific version colorways exactly match lower-left referenced designs.
```

</details>
## พรอมป์ภาพเฉียง 3/4 ของ Web Jelly และ Sporecap

แนบภาพเดิม 4 ไฟล์จาก [editorial](../dist/sprites/editorial/) ใช้แถวกลาง (35°)

<details>
<summary>jelly-sporecap-3q</summary>

```text
Use case: precise-object-edit. Input images are the current production REO monster sprites: web jelly, web jelly elite, sporecap, sporecap elite. Keep each creature's exact design, palette, painted texture, face style, accents and proportions. Redraw them turned to a 3/4 view facing toward the RIGHT side of the screen: body, face, eyes and smile shifted toward screen-right so the creature clearly looks right, isometric game camera, at rest. Produce one transparent sprite atlas: 4 columns (web jelly, web jelly elite, sporecap, sporecap elite) by 3 rows of turn strength (row 1 slight 20°, row 2 medium 35°, row 3 strong 50°). Each sprite fully separate and centered in its equal cell with generous transparent gutters. Elites stay larger with their crystal crowns. Soft game art, clean edges, true alpha. No shadows, ground, labels, text, grid lines or background.
```

</details>

## แถบสถานะใต้ตัวมอนสเตอร์

มอนสเตอร์ที่ยังมีชีวิตในฉากแสดงแถบ HP สีแดงและชื่อแบบ `🔥 Web Jelly [LV.5]` ใต้จุดยืน ชื่อใช้ขอบอักษรสีเข้มบนฉากโดยตรง ตัว Elite มีคำว่า `Elite` นำหน้าชื่อ ชื่อและแถบคงขนาดบนหน้าจอเมื่อซูม

ธาตุและเลเวลสำหรับป้าย Field 01 ตั้งไว้ใน `species` ของ [monsters.js](../dist/monsters.js) เกมอ่านภาพจาก `dist/sprites/elements/Element_<Element>.webp` และแสดงสัญลักษณ์สำรองหากภาพยังโหลดไม่ได้

| มอนสเตอร์ | ธาตุ | เลเวล |
|---|---|---:|
| Web Jelly | Fire | 5 |
| Sporecap | Poison | 6 |
| Ring Crawler | Earth | 7 |
| Drift Ray | Water | 8 |
