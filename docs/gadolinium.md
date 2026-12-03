# Gadolinium

## Training Dummy

เสาคริสตัลแดงพาสเทลแบบผลึกหลักกับผลึกเล็กสองข้างตั้งอยู่บนช่องเดียวที่พิกัด (13, 41) ในลานหินใกล้วาร์ปไป Field 01 ฐานเสากันเดินผ่าน คลิกที่คริสตัลเพื่อเริ่มทดสอบการโจมตี อ่านรายละเอียด HP และการจับเวลาได้ใน [ระบบต่อสู้](combat.md#training-dummy)

## ผังเมือง Valley Colony

![ผัง Gadolinium จากตัวเกม เห็นถนนกลางลานคริสตัล ถนนตลาด และผาน้ำตก](gadolinium-valley.webp)

Gadolinium คือเมืองเริ่มต้นขนาด 48 × 48 ช่อง ถนนสีทรายกว้าง 4.4 ช่องพาดจากวาร์ปทางใต้ ผ่านจัตุรัสคริสตัลกลางเมือง ไปถึงประตูด้านเหนือ ผังใช้ถนนกลางหุบเขาจากแบบ A และใช้รากไม้ยักษ์กับน้ำตกจากแบบ C เป็นจุดจำทิศริมเมือง

| จุดหมาย | เส้นทางบนแผนที่ย่อ |
|---|---|
| จัตุรัสและ Iona | เดินขึ้นเหนือจากวาร์ป Iona ยืนทางตะวันตกของคริสตัล คลิกที่ Iona เพื่อเดินเข้าไปคุยเรื่องเปลี่ยนอาชีพ |
| ถนนตลาด | แยกไปทางตะวันตกของจัตุรัส Mira, Tavi และ Neris ยืนหน้าร้านเรียงจากเหนือไปใต้ ถนนตลาดเชื่อมกลับมาที่ถนนหลักใกล้วาร์ป |
| บ้านพักและโดม | บ้านพักอยู่สองข้างของซอยตะวันตกเฉียงเหนือ โดมสีเขียวอมฟ้าตั้งอยู่ฝั่งตรงข้ามถนนหลัก |
| โรงช่างและซากยาน | จากจัตุรัสไปทางตะวันออกจะถึง Rook หน้าโรงช่าง มองเห็นซากยานด้านหลัง |
| ลานจอดและคลัง | ใช้ทางแยกตะวันออกเฉียงใต้ไปถึง Lyra ข้างยาน ทางขนส่งแยกลงไปถึงคลัง |
| ลานฝึก | ก่อนถึงวาร์ปใต้ เลี้ยวไปตามทางสั้นจากปลายถนนตลาดถึง Training Dummy |

เมื่อเข้าเมืองจะได้ยิน Signal Frontier — Gadolinium เพลงโทนอุ่นที่ใช้ทำนองเดียวกับหน้า Login [เพลงประกอบ](audio.md#เพลงประกอบ)

พื้นหุบเขาใช้สีเสจ ตัดกับถนนทรายอ่อนและแนวผาเขียวคราม น้ำตกอยู่ริมฝั่งตะวันตก รากไม้สูงอยู่ตามขอบนิคม ตัวเกมใช้ตำแหน่งฐานเดียวกันสำหรับวาดฉาก กำหนดช่องกันเดิน และวาดแผนที่ย่อ เมื่อโหลดตัวละครที่บันทึกไว้ในตำแหน่งซึ่งกลายเป็นสิ่งกีดขวาง เกมจะพากลับจุดเกิดในเมือง

คลิกหรือแตะพื้นเพื่อเดิน กล้องตามตัวละครและซูมด้วยล้อเมาส์ที่ 50%, 75%, 100%, 125% และ 150% เมื่อเปลี่ยนระดับจะเห็นข้อความประมาณหนึ่งวินาที เช่น `Zoom 125%` หรือ `Normal View` ที่ 100% แผนที่ย่อมีปุ่มซูมของตัวเอง แสดงตำแหน่งผู้เล่น และซ่อนได้ด้วยสามเหลี่ยมมุมขวาบน ([HUD](ui.md#แผนที่ย่อ)) เมื่อซูมออกไกลจะเห็นแผนที่โลกจำลอง ใช้วาร์ปบนถนนด้านใต้เพื่อออกไปยัง Field 01 และวาร์ปที่ประตูเหนือเพื่อไป [Path to The Great](great-path.md)

- ผังเมือง ทางเดิน NPC และจุดเข้าออกอยู่ใน [world.js](../dist/world.js) ส่วนกล้อง แผนที่ย่อ และการเลือกแอสเซ็ตอยู่ใน [game.js](../dist/game.js)
- ภาพเมืองปัจจุบันอยู่ใน [editorial](../dist/sprites/editorial/) และ [town-b](../dist/sprites/editorial/town-b/) รวมถึง [ซากยานที่เกมโหลด](../dist/sprites/editorial/town-b/colossal-wreck.png)
- [แอสเซ็ต Valley Colony](../dist/sprites/editorial/valley/) มีสไปรต์ WebP โปร่งใสแปดชิ้น ได้แก่ ผาน้ำตก ต้นไม้รากค้ำ แนวผาเตี้ย โดมอาณานิคม บ้านพัก และร้านสามแบบ ร้านเสบียงใช้กันสาดลายแถบ ร้านอุปกรณ์ใช้กันสาดส้ม และร้านรับซื้อแร่ใช้ธงผลึกสีม่วง
- ดู [Gadolinium Field](gadolinium-field.md), [Loading](loading.md) และ [Archetypes](archetypes.md)

## แอสเซ็ตเมืองชุด A รุ่นเดิม

ผลิตด้วย ImageGen จากแผ่นภาพ A ที่อนุมัติในแชตและแยกเป็น PNG สำหรับ Canvas [แอสเซ็ต Gadolinium A](../dist/sprites/gadolinium-a/)

| ชุด | ไฟล์ |
|---|---|
| พื้นผิว | `terrain-road`, `terrain-plaza`, `terrain-pad`, `terrain-regolith` |
| ร้านค้า | `shop-provisions`, `shop-equipment`, `shop-ores`, `workshop` |
| อาคารประกอบ | `habitat`, `habitat-vaulted`, `workshop-annex`, `freight-depot` |
| แลนด์มาร์ก | `crystal`, `gate`, `shuttle` |
| พร็อพ | `lamp`, `planter`, `outcrop`, `crystal-outcrop`, `crates`, `rail` |
| NPC | `npc-provisions`, `npc-equipment`, `npc-ores`, `npc-mechanic`, `npc-dispatcher`, `npc-attendant`, `npc-guide`, `npc-resident` |

### พรอมป์เมืองชุด A

<details>
<summary>ร้านค้าและโรงช่าง</summary>

```text
Use case: stylized-concept. Create a production raster sprite atlas for the original REO browser RPG town Gadolinium. Input image 1 is the approved A concept board and serves strictly as a visual reference, not as a layout reference. Reproduce the approved original visual direction: warm amber windows, pale brass fittings, dusty purple riveted cargo metal, muted lavender and cream fabric, orthographic isometric 2.5D anime, honest worn materials, compact friendly proportions. Controlled readable forms at small in-game size. Fixed 2:1 isometric projection for structures and props, with visible near wall slopes about 26.6 degrees. These are scene sprites viewed from the same in-game camera. Exactly FOUR separate complete buildings in a wide 2-column by 2-row contact sheet, one per equal quadrant, well away from all boundaries and neighboring objects. Read order by row: (1) cargo-module provisions shop, lavender-cream striped cloth awning over a front counter displaying small food packages and bottles; (2) explorer equipment shop, distinct split sloping roof, compact ochre fabric canopy, counter with bags and field scanners; (3) ore buying station, distinct low gabled reinforced building, purple hanging cloth with simple white gem symbol, violet mineral specimens and a small scale at its front counter; (4) repair workshop, larger lavender armored bay with an open front, orange articulated hoist and tool chest tucked inside it. Intrinsic floors only as needed below front counter and garage, no independent base platform or extraneous ground. Entire sprite silhouettes visible. Genuine transparent canvas and gaps. No labels, dividers, shadows outside object footprints, scenery, borders, checkerboard, or text. Match roof heights and relative structure sizes of an isometric game tileset. Maximize artwork size while leaving visible spaces around each quadrant.
```

</details>

<details>
<summary>แลนด์มาร์ก</summary>

```text
Use case: stylized-concept. Create a production raster sprite atlas for the original REO browser RPG town Gadolinium. Input image 1 is the approved A concept board and serves strictly as a visual reference, not as a layout reference. Reproduce the approved original visual direction: warm amber windows, pale brass fittings, dusty purple riveted cargo metal, muted lavender and cream fabric, orthographic isometric 2.5D anime, honest worn materials, compact friendly proportions. Controlled readable forms at small in-game size. Fixed 2:1 isometric projection for structures and props, with visible near wall slopes about 26.6 degrees. These are scene sprites viewed from the same in-game camera. A wide 2-column by 2-row production contact sheet, FOUR separate complete sprites, one centered in each equal quadrant with generous gaps. In order: TOP LEFT compact full modular residence has dusty mauve armor, small muted sage panels, warm windows, reinforced front door, a low footprint; TOP RIGHT standalone expedition gateway, one sturdy brass and violet beam spanning TWO large lavender pylons, deep unobstructed transparent opening between pylons, full legs and direct walk-through, oriented along a 2:1 isometric grid axis with the right pylon somewhat lower in frame; BOTTOM LEFT a single landed compact short-range transport shuttle, cream hull with dusty violet side panels and small muted gold details, nose to lower-right, landing gear visible, no circular landing pad and no engine exhaust; BOTTOM RIGHT a large violet crystal cluster mounted vertically in a compact round riveted brass and purple pedestal, one main crystal and short satellites as in A. Include entire silhouettes. True translucent alpha, no background at all, no table surface, no painted cast shadow outside the footprint, no letters, no guides, no checkerboard. No scenes.
```

</details>

<details>
<summary>อาคารเขตที่พักและโรงช่าง</summary>

```text
Use case: stylized-concept. Input image 1 is the approved REO Gadolinium style board A. Create a production 2.5D 2:1 isometric game sprite contact sheet in the exact same dusty lavender cargo-metal, muted cream glass, small brass hardware, warm amber interior windows and hand-painted anime style. Four objects exactly on transparent background, tightly within their own equally sized quadrant of a 2-by-2 wide grid, generous transparent margins and gutters. Each entire structure visible from overhead front-right corner, same projection, no surrounding terrain, recognizable distinct function, no text. Top-left one compact single-storey modular residential home with front door, warm curtained windows, soft lavender panels, small dusty sage trim around the door, tiny potted plant. Top-right a clearly different compact modular residential home with a short rounded vaulted roof in dusty mauve, small covered front stoop, amber recessed windows with curtains, navy-violet and pale sage panels. Both houses are private homes, no shop counters, no shop awning, no items for sale, no logos or signs. Bottom-left a small workshop machine annex with closed reinforced rollup service door, rooftop vents, amber light strip and covered industrial equipment, greyer lavender than the houses. Bottom-right a freight service building with visibly different double cargo doors, an outside clamp or crane and grey lavender panels, low profile. True transparent background including gaps and no guides, no text, no checkerboard, no base platforms, no separate props away from buildings.
```

</details>

<details>
<summary>พร็อพ</summary>

```text
Use case: stylized-concept. Create a production raster sprite atlas for the original REO browser RPG town Gadolinium. Input image 1 is the approved A concept board and serves strictly as a visual reference, not as a layout reference. Reproduce the approved original visual direction: warm amber windows, pale brass fittings, dusty purple riveted cargo metal, muted lavender and cream fabric, orthographic isometric 2.5D anime, honest worn materials, compact friendly proportions. Controlled readable forms at small in-game size. Fixed 2:1 isometric projection for structures and props, with visible near wall slopes about 26.6 degrees. These are scene sprites viewed from the same in-game camera. Exactly SIX isolated independent scene prop game sprites separated in a fixed 3 columns x 2 rows grid, wide landscape, each centers in an equal cell with generous margins. Read in rows from left to right: (1) one short cylindrical amber street lamp on a simple sturdy bronze and purple bollard pedestal; (2) one rectangular lavender metal planter with leaves and a few cream/mauve blooms; (3) one blunt split slate-violet boulder outcrop, no dirt patch; (4) one different outcrop of violet crystal shards growing from a low slate-violet boulder; (5) a stack of two compact riveted purple cargo cases with brass corners; (6) a single compact low brass and violet barrier rail, two posts, angled along the 2:1 isometric axis from upper left to lower right (roughly 26.6 degrees), see-through opening, no floor. Readable materials and high silhouette clarity. Each sprite floats on fully transparent moat with no side shading except its intrinsic contact shadow where appropriate. No titles, lines, scenery, labels, backdrop or fake checkerboard. Entire object fits comfortably within its grid cell.
```

</details>

<details>
<summary>พื้นผิว</summary>

```text
Use case: stylized-concept. Create a 2x2 texture atlas for the approved original REO game Gadolinium, using the approved A image as a material and palette reference. Four large square orthographic true TOP-DOWN, full bleed seamless surface textures, one exactly per quadrant, no gap, no margins, no perspective, no light direction, no borders, no rendered 3D objects, no writing. Use a square output. TOP LEFT: medium cool dusty lavender alloy deck plates, faint painterly grain, minimal small scuffs, quiet for playable roads, no line marks. TOP RIGHT: lightly warm lavender gray fine-grained alloy with almost imperceptible panel surfaces for plaza, low contrast. BOTTOM LEFT: slightly deeper slate lavender steel for landing pad, subdued detail, no hazard marks, designed to carry yellow markings applied in the game. BOTTOM RIGHT: fine mid-to-dark violet gray lunar gravel and subtle pale rocks part of material, minimal details. Each quadrant must look internally homogeneous with edges based on similar colors, and tiling the middle of each quadrant must be possible. No text. Flat, softly painted anime RPG textures matching reference, values tightly controlled, no big seams or cracks. Four noticeably different average hues. Do not include any areas or details from reference other than these materials.
```

</details>

<details>
<summary>NPC</summary>

```text
Use case: stylized-concept. Create a production raster sprite atlas for the original REO browser RPG town Gadolinium. Input image 1 is the approved A concept board and serves strictly as a visual reference, not as a layout reference. Reproduce the approved original visual direction: warm amber windows, pale brass fittings, dusty purple riveted cargo metal, muted lavender and cream fabric, orthographic isometric 2.5D anime, honest worn materials, compact friendly proportions. Controlled readable forms at small in-game size. Fixed 2:1 isometric projection for structures and props, with visible near wall slopes about 26.6 degrees. These are scene sprites viewed from the same in-game camera. A game-ready atlas of EXACTLY EIGHT different full-body chibi adult Gadolinium NPCs, all facing the 3/4 front toward the viewer's lower right, about 3.5 heads tall with readable hands and boots. Four equal columns by two equal rows, each isolated and completely inside its exact cell, with ample gutters, no character touching an edge. Row one, left to right: (1) cheerful brown-haired woman provisions vendor with cream bandana, apron and small basket; (2) dark-skinned male explorer equipment merchant with dark plum vest, goggles and utility satchel, holding a small folded supply pouch; (3) serious older woman ore buyer with soft grey braid and monocle, holding a small purple rock; (4) tousle-haired male mechanic with amber wrench and dusty lavender work overalls from the reference. Row two, left to right: (5) black-haired woman landing dispatcher with violet peaked cap, light uniform coat and radio from the reference; (6) muscular older woman expedition gate attendant in lavender padded uniform and light cream shoulder scarf, holding a simple clipboard; (7) friendly short-bearded man city guide in light lavender coat with a folded cream map; (8) local adult woman resident in dusty lavender and muted sage everyday work clothing with a small bundle. Painted anime style as in A, distinct silhouette and cloth arrangement for every role, equal heights across each row, neutral eye-level heads visible from slightly elevated game view, relaxed standing feet. Transparent background throughout, no ground, borders, labels, perspective grid, lighting effects, gradients, shadows beside the characters or overlap. Maximize height while respecting generous clear spacing.
```

</details>

### พรอมป์ซากยานดราฟท์ 06

ซากจรวดรุ่นนี้เคยแสดงกว้าง 816 หน่วยภาพที่ซูม 1 เท่า [colossal-wreck.png รุ่นเดิม](../dist/sprites/gadolinium-06/colossal-wreck.png)

<details>
<summary>long-wreck</summary>

```text
Use case: stylized-concept. Large standalone production sprite for a COLOSSAL busted old rocket from bottom-right of original REO approved option 1 (image 1). Image 2 shows existing isometric asset finish as a material reference only. Single gigantic elongated crash fuselage facing along the image diagonal, empty damaged open engine bell in LEFT foreground and narrowed hull extending into RIGHT upper background, interior ribs and scaffolding integrated into fuselage, weathered cream and dusty violet bands with amber bolts, shape significantly longer and heavier than any shop. Preserve the recognizable long body, elaborate ribs, and palette from option 1 exactly. Orthographic isometric, camera fixed to same original REO pitch as the reference. View of top and left-facing hull, strong distinct silhouette. Must appear huge when displayed 800–900 px wide, capture large detailed material surfaces for crisp and playable zoom. Whole object with every extremity inside a wide 2:1 image and clean true PNG alpha. Any tiny debris should stay touching the foot of the hull. No buildings, humans, landscape, base slab, hard cast shadow, satellite dish or words. True transparent background and no fake checkerboard.
```

</details>
## กล้องในฉากเกม

กล้องเริ่มที่ `Normal View` (100% ของมุมมองปกติตามขนาดหน้าจอ) หมุนล้อเมาส์เพื่อเปลี่ยนทีละระดับระหว่าง 50%, 75%, 100%, 125% และ 150% เมื่อเปลี่ยนระดับ แถบด้านบนกึ่งกลางฉากจะแสดง `Zoom <เปอร์เซ็นต์>%` หรือ `Normal View` ประมาณ 1 วินาที

