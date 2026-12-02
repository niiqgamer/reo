# มอนสเตอร์

มอนสเตอร์ใน Field 01 มี 64 ตัว แบ่งเป็นตัวปกติ 56 ตัวและ Elite 8 ตัว ข้อมูล HP ดาเมจ EXP และ Byte ในตารางเป็นค่าต่อตัวปกติ

| มอนสเตอร์ | ประเภท | ปกติ | Elite | HP | ดาเมจ | Base EXP | Job EXP | Byte | ไอเท็ม |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| Web Jelly | Melee | 12 | 2 | 22 | 4 | 300 | 80 | 5 | `jelly-thread` |
| Sporecap | Magic | 16 | 2 | 26 | 4 | 320 | 100 | 6 | `spore-cap` |
| Ring Crawler | Melee | 16 | 2 | 31 | 5 | 340 | 124 | 7 | `ring-fragment` |
| Drift Ray | Ranged | 12 | 2 | 29 | 6 | 360 | 148 | 8 | `drift-membrane` |

เศษและลูกแสงเมื่อมอนสเตอร์ตายมีทั้งสีขาวและสีธาตุประจำสายพันธุ์ ส่วน Elite มีเศษสีทองผสมด้วย โดย Web Jelly ให้แสงไฟสีส้มแดง, Sporecap ให้แสงพิษสีม่วง, Ring Crawler ให้แสงดินสีน้ำตาลทอง และ Drift Ray ให้แสงน้ำสีฟ้า ดูจังหวะการแตกเศษใน [ระบบต่อสู้](combat.md)

| ประเภท | ระยะโจมตี | ระยะตรวจจับของ Elite |
|---|---:|---:|
| Melee | 1–2 | 5 |
| Ranged | 1–9 | 9 |
| Magic | 1–7 | 7 |

Elite เป็น Aggressive ทุกสายพันธุ์ เริ่มไล่เมื่อผู้เล่นเข้าระยะตรวจจับและมีทางโล่งถึงตัว เมื่อผู้เล่นออกห่างรังเกิน 14 ช่อง Elite จะกลับรัง ตัวปกติเริ่มสู้เมื่อถูกโจมตี ท่าที่มีสถานะมีโอกาสติดพื้นฐาน 25% เมื่อโจมตีโดน โดย VIT ของผู้เล่นลดโอกาสติดพิษและมึนงง มอนปกติ Sporecap ใช้ติดพิษ, Ring Crawler ใช้มึนงง และ Drift Ray ใช้เย็นจัด ส่วน Elite เรียงตามตารางใช้ไฟไหม้, ติดพิษ, แข็งเป็นหิน และโดนสาป

Elite มี HP 2.45 เท่าโดยปัดเป็นจำนวนเต็ม ดาเมจโจมตี 2 เท่า รางวัล Base EXP และ Byte 3 เท่า ส่วน Job EXP 2 เท่า และดรอปไอเท็ม 2 ชิ้น ตัวปกติกลับมาหลัง 11 วินาทีและ Elite หลัง 23 วินาที

ใต้มอนแต่ละตัวมีหลอดเลือดเล็ก 56×5px ส่วนมอนที่กำลังตี มอนที่ Lock ไว้ หรือมอนที่ไล่ตีผู้เล่นอยู่ จะแสดงชื่อ เลเวล ธาตุ สถานะ และเลือดที่ [แผงเลือดมอน](monster-panel.md) ตัว Elite มีป้าย `★ Elite` และหลอดสีทอง

- ค่าสายพันธุ์และรังอยู่ใน `species` ของ [world.js](../dist/world.js) ตัวที่เกิดจริง รางวัล และการเกิดซ้ำอยู่ใน [combat.js](../dist/combat.js)
- เกมโหลดภาพตาม ID และรูปแบบ `<id>-elite.png` จาก [editorial](../dist/sprites/editorial/) ดู [การต่อสู้](combat.md) และ [รายการของดรอป](itemdb_etc.md)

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
## แถบสถานะใต้ตัวมอนสเตอร์

มอนสเตอร์ที่ยังมีชีวิตในฉากแสดงแถบ HP สีแดงและชื่อแบบ `🔥 Web Jelly [LV.5]` ใต้จุดยืน ชื่อใช้ขอบอักษรสีเข้มบนฉากโดยตรง ตัว Elite มีคำว่า `Elite` นำหน้าชื่อ ชื่อและแถบคงขนาดบนหน้าจอเมื่อซูม

ธาตุและเลเวลสำหรับป้าย Field 01 ตั้งไว้ใน `species` ของ [world.js](../dist/world.js) เกมอ่านภาพจาก `dist/sprites/elements/Element_<Element>.webp` และแสดงสัญลักษณ์สำรองหากภาพยังโหลดไม่ได้

| มอนสเตอร์ | ธาตุ | เลเวล |
|---|---|---:|
| Web Jelly | Fire | 5 |
| Sporecap | Poison | 6 |
| Ring Crawler | Earth | 7 |
| Drift Ray | Water | 8 |
