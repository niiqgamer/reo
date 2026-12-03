# Gadolinium Field 01

Field 01 เป็นทุ่งเปิดขนาด 80 × 54 ช่อง วาร์ปจากถนนด้านใต้ของเมืองมาถึงทางเหนือของ Field ใกล้จุดวาร์ปกลับ ทางดินหลักจากวาร์ปทอดลงใต้และแตกแขนงออกสองข้าง ผู้เล่นเดินตัดลานกลางทุ่งได้ หินและกอพืชต่างดาวรวมเป็นกลุ่มตามขอบสนาม พื้นสนามและแผนที่ย่อใช้ผังทุ่งสีครีมและเขียวหม่นชุดเดียวกัน [ดูดราฟท์เทียบผัง](../drafts/gadolinium-open-field.html)

มอนสเตอร์ 54 ตัวกระจายตามทุ่งและขอบสนาม ลดลง 10 ตัวจากเดิม 64 ตัว (15.6%) Elite กระจายอยู่ที่รังเดิมครบ 8 ตัว [จำนวนมอนสเตอร์และรางวัล](monster.md)

ฝุ่นสีครีมและม่วงหม่นพัดเฉียงผ่านหน้าจอเป็นชั้นโปร่ง มีลมแรงขึ้นเป็นช่วง เอฟเฟกต์วาดใต้เลขดาเมจและป้ายสถานะ และหยุดเมื่ออุปกรณ์ตั้งค่าลดการเคลื่อนไหว ในสนามมีเพลง Dustbound Caravan — Field 01 เล่นคู่กับเสียงลมที่เริ่มเมื่อเข้า Field และหยุดเมื่อออก [ระบบเสียง](audio.md)

- ผัง สนาม จุดวาร์ป เส้นทาง และตำแหน่งรังอยู่ใน [world.js](../dist/world.js)
- พื้น Field ถูกเตรียมเป็นแผ่นย่อยระหว่างโหลด การวาดพื้น ทางเดิน แผนที่ย่อ และฝุ่นอยู่ใน [game.js](../dist/game.js) และใช้ภาพพร็อพเดิมจาก [editorial](../dist/sprites/editorial/)
- เซฟ Field รุ่น 2 เลื่อนพิกัด X ไป 10 ช่อง ส่วนเซฟจากผังรุ่นแรกเลื่อนไป 22 ช่อง การย้ายทำใน `readProgress` ของ [profile.js](../dist/profile.js) ผังทุ่งเปิดใช้พิกัดและจุดวาร์ปรุ่น 3 และพาผู้เล่นไปจุดมาถึงของ Field เมื่อช่องที่เซฟไว้กลายเป็นจุดกีดขวาง
- ดู [เมือง Gadolinium](gadolinium.md), [มอนสเตอร์](monster.md), [การต่อสู้](combat.md) และ [Loading](loading.md)

## พรอมป์พื้นผิวและพร็อพยุคแรก

ดราฟท์ 05 ใช้ ImageGen สร้างผิวบะซอลต์ ซากจรวด จานดาวเทียม อนุสาวรีย์และวาร์ปจากชุด A1 สำหรับเมืองและสนาม พร็อพ PNG มีพื้นโปร่งใส [ชุดภาพดราฟท์ 05](../dist/sprites/gadolinium-05/)

<details>
<summary>world-pieces</summary>

```text
Use case: stylized-concept. Create production assets for the original REO game, matching the exact approved concept reference. Orthographic isometric 2:1 painted semirealistic anime with dusty purple spaceport technology and amber materials. All requested sprites unconnected and fully visible in a precisely laid out grid, sufficient transparent gutters. Real transparent background, no labels, no text, no borders, no checkerboards, no drawn shadow outside silhouettes. Reference contains an unrelated layout and you are creating the sprite sheet described here. Exactly four game sprites in a 2x2 landscape grid: top-left, massive crashed scuffed cream-lavender rocket engine half hull from the approved concept upper left, long cylindrical form and loose but attached plating; top-right, one giant old wrecked concave satellite dish at an angle with bent aerial and crooked brass supports; bottom-left, monumental central Gadolinium obelisk from the picture, a single tall prominent violet crystal and small satellites on tiered circular low brass-purple wide base, full crystal top and full base; bottom-right, one walk-through oval suspended vertical warped purple energy portal stand, flanked by ragged dark crystalline ribs, black-magenta vortex with bright violet wisps and a discreet narrow platform with low nonblocking height. No separate ground patches, platforms only attached to obelisk and portal. Keep center of dish visible; strong readable in-game shapes.
```

</details>

<details>
<summary>surface</summary>

```text
Use case: stylized-concept. Exact square 2x2 TEXEL ATLAS. Approved Gadolinium A1 top-right reference material, imagined in true TOP DOWN orthographic bedding. Four equal SQUARE quadrants, seamless texture clusters full bleed to the quadrant borders without space. No shadows, boundary gradients, grid lines, perspective, scenes or objects, no text. TOP LEFT: dark muted lavender-black basalt dust and compressed flat basalt scutes, walkable, irregular overlapping broken-plate material with subtle mineral freckles and occasionally small lavender-dark blue seams, painted RPG material, medium-low contrast. TOP RIGHT: textured grey violet crumbled basalt with 2-3 subtle cyan deposits in small fracture edges. BOTTOM LEFT: compacted natural path grey-warm-tan fine dusty gravel over the dark muted mauve world, worn ruts, no single continuous lines. BOTTOM RIGHT: moderately dark dusty mauve broken paving with varied octagonal hand-painted alloy blocks, no stripes, restrained seams. Ensure the visual environment is A1's specifically dark slate-purple crust with glowing blue mineral traces; coherent cloth and building-compatible lighting. Source A1 used for materials and not composition.
```

</details>

<details>
<summary>field-pieces</summary>

```text
Use case: stylized-concept. Create production assets for the original REO game, matching the exact approved concept reference. Orthographic isometric 2:1 painted semirealistic anime with dusty purple spaceport technology and amber materials. All requested sprites unconnected and fully visible in a precisely laid out grid, sufficient transparent gutters. Real transparent background, no labels, no text, no borders, no checkerboards, no drawn shadow outside silhouettes. Reference contains an unrelated layout and you are creating the sprite sheet described here. Precisely six sprites in ONE 3x2 landscape grid, no contact between them. Top row left to right: one broad fractured stack of low dark purple basalt rock sheets like approved field around the path, one compact group of thin pale lavender alien fungi bulbs with base stems, one dark split stone plate with subdued glowing cyan fracture along its visible upper planar surface. Bottom row left to right: one large dark slate basalt outcrop with three slender glowing blue-lavender crystal spires, one small low field cluster of strange mauve fungal scrubs, one medium dark rocky depression tile with rounded fractured rim and translucent blue glowing mineral seams. Fully transparent around each individual sprite. No horizon, structures, scenery, no text or dividers.
```

</details>
