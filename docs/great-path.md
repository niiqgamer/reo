# Path to The Great (พื้นที่ตีนเขายักษ์)

แมพล่าทางเหนือของ Gadolinium ขนาด 72 × 54 ช่อง เป็นเขตตีนเขาที่เต็มไปด้วยหินกับหญ้าแห้ง ภูเขายักษ์ The Great ตั้งอยู่ไกลออกไปทางเหนือ เลเวลที่แนะนำ 10–20 [ดราฟท์ผังและมอนสเตอร์](../drafts/gadolinium-north-field.html)

| หัวข้อ | รายละเอียด |
|---|---|
| ทางเข้า | วาร์ปที่ประตูเหนือของเมือง (24.5, 2.5) พามาถึงจุด (36, 49.6) ทางใต้ของแมพ |
| ทางกลับ | วาร์ปที่ (36, 51.5) พากลับเมืองที่ (24.5, 6.6) และเติม HP เต็มเหมือนกลับจาก Field 01 |
| พื้นที่เดินได้ | แถว 0–2 เป็นสันเขา (`ridge: 3`) เดินไม่ได้ ก้อนหินใหญ่และหินแตกกันเดิน แผ่นหิน หญ้าสูง กอหญ้า และพุ่มหนามเดินผ่านได้ |
| มอนสเตอร์ | 4 สายพันธุ์ ปกติ 48 ตัว Elite 8 ตัว เก่งกว่า Field 01 ราวเท่าตัว ทุกตัวรวม Elite ยังไม่ติก Aggressive ค่าเป็น mock ดู [มอนสเตอร์](monster.md#path-to-the-great) |
| ไอเท็ม | ดรอป 12 ชิ้น ดู [Etcs](itemdb_etc.md) |
| เพลงและลม | ใช้เพลง Field 01 กับเสียงลมและฝุ่นชุดเดียวกับแมพล่าอื่น |

## การวาดแมพ

- พื้นใช้ผิวหญ้าแห้งเป็นฐาน มีหย่อมดินหินรูปวงรี 46 จุด และหินกรวดไล่ความเข้มบนแถว 0–6 ใกล้สันเขา ทางเดินกรวดสามเส้นแยกจากวาร์ปขึ้นเหนือ การวาดอยู่ใน `paintGreatPathGround` ของ [game.js](../dist/game.js)
- ภาพฉากหลังภูเขาวาดเป็นผนังเฉียงตามแนวไอโซเมตริกที่ขอบเหนือ (y = 0.4) กว้างเท่าแมพ ส่วนพื้นเหนือ y = 0 ไม่ถูกวาด จึงเห็นสีม่วงของฉากเป็นท้องฟ้า ดู `drawMapBackdrop`
- พร็อพวางมือ (หิน แผ่นหิน พุ่มหนาม) และกอหญ้า 110 กอที่สุ่มแบบคงที่อยู่ใน `terrainProps["great-path"]` ของ [world.js](../dist/world.js) ชนิดพร็อพอยู่ใน `greatPath.propKinds`
- แผนที่ย่อใช้สีดินทรายกับแถบสันเขาสีม่วงเทา และแสดงวาร์ปทุกจุด

## ระบบหลายแมพล่า

แมพล่าทุกแมพมี `hunt: true` เกมใช้ค่านี้แทนการเช็กว่าเป็น Field 01 เช่น Auto ฝุ่น ลม การเก็บของ และปุ่ม Tab

- แต่ละแมพมี `portals` เป็นรายการ `{x, y, to, arrival, label}` เมืองมีวาร์ปใต้ไป Field 01 และวาร์ปเหนือไป Path to The Great ค้นแมพจาก ID ด้วย `mapById` รายการแมพอยู่ใน `huntMaps` และ `worldMaps`
- มอนแต่ละสายพันธุ์ระบุ `map` ใน [monsters.js](../dist/monsters.js) ถ้าไม่ระบุจะอยู่ Field 01 เกมแยกมอนตามแมพใน `monstersByMap` และสู้เฉพาะมอนของแมพปัจจุบัน (`zoneCombatTargets`) ใน [combat.js](../dist/combat.js)
- มอนที่สุ่มตำแหน่งเกิดจะอยู่ห่างวาร์ปทุกจุดอย่างน้อย 5 ช่อง (`portalSpawnClearance`) ไม่ให้รุมจุดมาถึง ส่วนรังที่วางเองต้องห่างอย่างน้อย 1.8 ช่อง
- ไอเท็มบนพื้นจำแมพที่ตก (`map`) และแสดงหรือเก็บได้เฉพาะในแมพนั้น ดู [ground-items.js](../dist/ground-items.js)
- เซฟเก็บ ID แมพ ถ้าออกจากเกมในแมพล่า เข้าเกมใหม่จะมาที่จุดมาถึงของแมพนั้น ดู `readProgress` ใน [profile.js](../dist/profile.js)

## ภาพที่ใช้

ภาพอยู่ใน [sprites/editorial/great-path](../dist/sprites/editorial/great-path/) ตัดจากภาพต้นฉบับใน `drafts/arts_for_work`

| ไฟล์ | ที่มา |
|---|---|
| `ground-grass` `ground-stony` `ground-gravel` `ground-scree` | Gadolinium Field Four-Tile Terrain Atlas |
| `backdrop` | Gadolinium Field North Mountain Backdrop |
| `boulder` `split-rock` `rock-slab` `tall-grass` `grass-clump` `thorn-shrub` | Rare Earth Six-Prop Sprite Sheet |

## พรอมป์ภาพพื้นที่

<details>
<summary>พื้นผิว 4 แบบ</summary>

```text
Use case: stylized-concept. Exact square 2x2 TEXEL ATLAS for the original REO game, matching the painted style of the attached Field 01 props. True TOP DOWN orthographic material, four equal SQUARE quadrants, seamless texture full bleed to each quadrant border. No shadows, grid lines, perspective, objects or text. TOP LEFT: dry straw-gold short grass over dusty tan soil, walkable, soft painted blades, medium-low contrast. TOP RIGHT: stony dry dirt with scattered small pebbles and sparse dead grass, warm grey-ochre. BOTTOM LEFT: compacted pale gravel foot path, worn ruts, no single continuous lines. BOTTOM RIGHT: loose grey-violet mountain scree of broken flat stones with faint lavender mineral flecks. Highland foothill mood, late-afternoon warm light compatible with REO dusty purple and amber palette.
```

</details>

<details>
<summary>ฉากหลังภูเขา The Great</summary>

```text
Use case: stylized-concept. Wide panoramic BACKDROP for the original REO game, matching the painted style of the attached Field 01 props, orthographic isometric game camera looking north. One enormous distant mountain called The Great rises far away in the center, colossal snow-dusted violet-grey peak half veiled in haze, with layered closer foothill ridges of dry golden grass and grey rock stepping down toward the viewer. Bottom edge of the image is the nearest rocky ridge line that will sit at the top of the playable field; everything below that ridge line is fully transparent. Soft atmospheric perspective, dusty purple and amber sky gradient, no characters, no buildings, no text, no borders. Very wide 3:1 landscape.
```

</details>

<details>
<summary>พร็อพ 6 ชิ้น</summary>

```text
Use case: stylized-concept. Create production assets for the original REO game, matching the painted style of the attached Field 01 props. Orthographic isometric 2:1 painted semirealistic anime, dusty warm highland palette with subtle lavender mineral accents. Exactly six sprites in ONE 3x2 landscape grid, fully separate, generous transparent gutters, true transparent background, no labels, no text, no borders, no checkerboard, no ground patches or shadows outside silhouettes. Top row left to right: one large weathered grey-ochre boulder cluster that blocks movement; one medium split rock with dry lichen; one low flat rock slab half sunk in soil. Bottom row left to right: one big tuft of tall dry straw-gold grass bending in wind; one small low dry grass clump; one dead thorny highland shrub with bare twisted brown branches. Strong readable in-game shapes.
```

</details>

ดู [เมือง Gadolinium](gadolinium.md), [Gadolinium Field 01](gadolinium-field.md) และ [การต่อสู้](combat.md)
