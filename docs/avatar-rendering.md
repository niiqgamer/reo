# ระบบแสดงผลตัวละคร

## แถบสถานะใต้ตัวผู้เล่น

ใต้เท้าตัวละครที่ควบคุมจะแสดงแถบ HP สีเขียว แถบ SP สีฟ้า และชื่อตัวละครเรียงกันจากบนลงล่าง แถบอ้างอิงค่า HP/SP ปัจจุบันและค่าสูงสุดของตัวละคร และคงขนาดบนหน้าจอเมื่อซูม

## Editorial

[PoseStudio](posestudio.md) ใช้ฟังก์ชัน `drawStudioMale` ของตัวเรนเดอร์เดียวกับเกมสำหรับแก้ท่าชุดนักสำรวจชายโดยตรง ภาพหัวเริ่มต้นสำหรับเครื่องมืออยู่ใน `tools/posestudio/reo-head.js` ซึ่งฝัง PNG จาก body, front-0, back-0, face-0 และ eye-0 เพื่อให้ส่งออกภาพได้เมื่อเปิดจากไฟล์ในเครื่อง หากแก้ภาพต้นทางทั้งห้านี้ ให้อัปเดตสำเนาฝังด้วย

ตัวละคร Editorial ชายและหญิงใช้ [ภาพหัวแบบ PNG](../dist/sprites/editorial-avatar/explorer-heads/) ฝั่งละห้าทรง ผม สีตา และใบหน้าอยู่ในภาพเดียวกัน แต่ละทรงมีจุดต่อคอและขนาดของตัวเองตาม [ค่าประกอบหัว](../dist/explorer-heads.js) ตัวละคร Beginner ทั้งสองแบบใช้ชุดนักสำรวจเดียวกันเมื่อถือมีด ภาพผู้เล่นในฉากและหน้าสร้างหันได้สองด้านคือซ้ายและขวา ด้านซ้ายสะท้อนจากด้านขวา เมื่อเคลื่อนขึ้นหรือลงตรง ๆ ผู้เล่นจะคงด้านล่าสุด การแสดงผลในฉากขยาย 50% รอบจุดยึดที่เท้า

หัวทรงหญิงวางสูงขึ้นตามความยาวของผมเพื่อให้เห็นปกเสื้อและขอบเกราะไหล่ ทรง 4 และ 5 ยกมากกว่าทรงอื่น ตำแหน่งนี้ใช้ร่วมกันในหน้าสร้าง การ์ดตัวละคร ฉากเกม และคลังหัวใน PoseStudio

ตัวชาย Editorial อาชีพ Beginner ที่ถือมีดใช้ [Sprite Sheet แยกตามทรงผม](../dist/sprites/editorial-avatar/male-styles/) ตั้งแต่ `boy-1` ถึง `boy-5` แต่ละทรงมี `idle1-sheet.png`, `walk1-sheet.png`, `beginner-sit-sheet.png`, `combo1-sheet.png` และ `attack1-sheet.png` ภาพแต่ละเฟรมมีหัวพร้อมตัว แถวบนหันขวา แถวล่างหันซ้าย และเกมโหลดชุดที่ตรงกับทรงของตัวละคร ตัวละครที่ใช้ชุดหรืออาวุธอื่นใช้ตัวเรนเดอร์เกม

ไฟล์ที่นำเข้ามาจาก [โฟลเดอร์คลิป PoseStudio](../tools/posestudio/motions/) เช่น `ชายทรง 2 + โจมตีมีด-ชาย-01-sheet.png` ตรงกับ `male-styles/boy-2/attack1-sheet.png` ท่าแทงเดี่ยวของชุดนี้มี 5 เฟรมต่อด้าน ช่องละ 256 × 288 พิกเซล เกมใช้เฟรมที่ 3 ตรงจังหวะโดน

คลิปทั้งห้าใช้ท่าที่ปรับจังหวะการเคลื่อนไหวที่น้ำหนัก 100% และเปิด Mesh ที่ศอก ข้อมือ เข่า และข้อเท้าทั้งสองข้าง เกมใช้แผ่นลำตัว `*-body.png` คู่กับตำแหน่งและมุมหัวจาก `*-head.js` ของแต่ละเฟรมเพื่อแสดงทรงที่เลือก ตัวละครหญิง Beginner ถือมีดใช้ท่าแทงเดี่ยว `attack1` ส่วนท่าเดิน ยืนพัก และนั่งใช้ชุดเฟรมร่วมกับตัวชาย หากต้องการแก้คลิป ให้เปิด JSON จาก [โฟลเดอร์คลิปของ PoseStudio](../tools/posestudio/motions/)

เมื่อส่งคลิปที่ปรับ Depth จนชิ้นส่วนอยู่หน้าศีรษะ PoseStudio จะเก็บชิ้นเหล่านั้นใน `*-front.png` เกมวาดแผ่นลำตัว หลังจากนั้นวาดศีรษะตามทรงที่เลือก แล้ววาดแผ่นส่วนหน้าทับตามลำดับที่ตั้งไว้

- idle1 มี 28 เฟรมต่อด้าน วนรอบละ 2.8 วินาที walk1 มี 24 เฟรมต่อด้านและเปลี่ยนเฟรมตามระยะเคลื่อนที่ combo1 มี 41 เฟรมต่อด้านและปรับเวลาตามความเร็วโจมตี ทรัพยากรกลางใช้สำรองเมื่อแผ่นประจำทรงยังโหลดไม่สำเร็จ ท่าแทงเดี่ยวกลาง [attack1](../dist/sprites/editorial-avatar/attack1-sheet.png) มี 17 เฟรมต่อด้าน
- Beginner-Sit มี 17 เฟรมต่อด้าน ย่อลงใน 0.4 วินาที ค้างเฟรมสุดท้ายขณะนั่ง และเล่นย้อนกลับตอนลุก โหมดลดการเคลื่อนไหวเปลี่ยนตรงไปที่เฟรมนั่งหรือยืน
- ช่วงกระโดดของ `combo1` ยกต้นขาจากสะโพก พับส้นเท้าไปด้านหลังเข่า แล้วคลายเข่าและข้อเท้าตอนรับพื้น ดูเฟรมที่ 1.10 วินาทีและช่วงยอดกระโดดที่ 1.28 วินาทีได้ใน [คลิปที่ใช้ในเกม](../tools/posestudio/motions/combo1.json)
- แผ่น 2× ใช้ช่องละ 256 × 288 พิกเซลสำหรับ idle1, walk1 และ Beginner-Sit ส่วน attack1 กลางใช้ 288 × 288 พิกเซล และ combo1 ใช้ 288 × 368 พิกเซลเพื่อเผื่อความสูงตอนกระโดด โหมดลดการเคลื่อนไหวแสดงเฟรมแรกของ idle1

ชุด A เปลี่ยนตามอาชีพ ข้อต่อแขนและขาขยับเกราะ สนับแขน แขนเสื้อ และชายเสื้อคลุม จุดจับอาวุธคำนวณร่วมกับมือ ท่าโจมตีในฉากใช้ทิศที่กำหนดเมื่อเริ่มการโจมตีจนจบท่า

- ภาพตัวละครอยู่ใน [editorial-avatar](../dist/sprites/editorial-avatar/) ตัวเรนเดอร์อยู่ใน [editorial-avatar.js](../dist/editorial-avatar.js) และฉากเรียกผ่าน `drawPlayer` ใน [game.js](../dist/game.js)
- ดู [สร้างตัวละคร](build-character.md), [ชุดอาชีพ](archetypes.md) และ [ดราฟท์ท่าทางกับจุดจับอาวุธ](../drafts/reo-motion-study.html)

## Paper Doll

เซฟที่ใช้ระบบ Paper Doll จะแสดงผลด้วยแผ่นภาพชุดยืนและเดินแยกตามร่างและอาชีพใน [paper-doll](../dist/sprites/paper-doll/) ฉากเลือกใช้ช่องหันซ้ายและขวาจากแผ่นภาพ ตัวเรนเดอร์ประกอบทรงผมและม่านตากับแผ่นภาพ แล้วขยับปลายแขนตามท่าโจมตี อาชีพและตัวเลือกอาวุธอ่านจากเซฟ

- การประกอบหัว ผม ชุดและเฟรมเดินอยู่ใน [avatar.js](../dist/avatar.js) ส่วนการลงทะเบียนชุด จุดจับอาวุธและการโจมตีอยู่ใน [paper-doll.js](../dist/paper-doll.js)
- ตรวจการเรนเดอร์ท่ายืน เดิน และโจมตีด้วยแผ่นภาพเดิมสำหรับตัวละครชายและหญิงทั้งสี่อาชีพแล้ว

### สเปกแผ่นภาพและตำแหน่งจับ

The male and female base sheets and the corresponding Default outfit sheets are 1152 × 832 RGBA PNGs. Each cell is 288 × 416. The direction order is down, down-right, right, up-right, up, up-left, left, down-left, in four columns and two rows. The standing character is centered at `(144, 400)` in each cell. Compositing the base and Default outfit reproduces the original starter appearance, with hair and iris colors applied independently.

The walking sheets use eight 96 × 112 columns in the same direction order, with the four walking poses on rows 1–4. `avatar.js` composites the selected head and hair onto the walk poses and builds the idle row from the standing layers. The class walk sheets transfer the outfit's colors and details onto the existing gait sprites. `paper-doll.js` maps Beginner, Fighter, Ranger, Spellcaster, and Supporter to outfits and registers the standing and walking sheets in [paper-doll/a](../dist/sprites/paper-doll/a/) for each body.

Each weapon is a transparent PNG named `weapon-<id>.png` in that same folder. The normalized `grip` and `offGrip` coordinates in `weaponTypes` identify its primary and secondary hand positions. The renderer rotates and foreshortens the same sprite around its primary grip for each facing. Blades, crossbows, scepters, and staves point right in the source sprites. The bow is upright with the string on the left.

Equipment atlases load separately from [sprites/equipment-basics](../dist/sprites/equipment-basics/) and are browsed in Inventory → Equipments. The equipment catalog crops per-item icons at runtime and connects them to the character's equipment slots and save data. Armor art is not yet layered over the walking/standing Paper Doll sprites; weapons in the scene still use the established Paper Doll weapon sprites and grip metadata.

| Weapon | ID | Hands | Shared motion |
| --- | --- | --- | --- |
| Dagger | `dagger` | 1 | Thrust |
| Sword | `sword` | 1 | Sweep |
| Greatsword | `greatsword` | 2 | Heavy sweep |
| Bow | `bow` | 2 | Draw |
| Crossbow | `crossbow` | 2 | Aim |
| One-handed scepter | `scepter1h` | 1 | Cast |
| Two-handed scepter | `scepter2h` | 2 | Cast |
| One-handed staff | `staff1h` | 1 | Sweep |
| Two-handed staff | `staff2h` | 2 | Heavy sweep |

The selected job determines the outfit. Beginners wear the Default outfit and can choose an archetype with Iona at Beginner Job Lv. 10. Weapons can be selected independently in the Character panel. Choices persist in browser saves. Earlier Explorer saves load as Beginner. Bows, crossbows, and scepters use projectile travel time and line of sight in Field 01.

### บันทึก ImageGen สำหรับชุด Paper Doll A

The built-in ImageGen tool used the approved A concept sheet and the existing male or female eight-direction turnaround as references. The outfit prompt asked to change the clothes below the scarf, preserve silhouettes and pose anchors, and deliver a transparent four-column, two-row sheet. The design details were:

- Fighter with a steel breastplate, bronze-trim pauldrons and bracers, armored knees, plum sleeves, and beige trousers.
- Ranger with a sage-green shoulder cape, gold embroidery, a plum scout coat, and buff cargo pants.
- Spellcaster with plum and ivory split robe panels, geometric bronze trim, and a violet crystal brooch.
- Supporter with an ivory field coat, a sage-green belt satchel, and a violet vial.

The weapon prompt asked for a transparent three-by-three sheet of the nine approved antique-brass and lilac weapons, with horizontal right-facing blades, crossbow, scepters, and staves, and an upright recurve bow. Each weapon was cropped to its own sprite and fitted to the corresponding grip.

### แผ่นภาพเดินของนักสำรวจรุ่นเดิม

`explorer.png` และ `explorer-portrait.png` มาจากชุด Gadolinium A เฟรมเดินชายในเกมใช้ `explorer.png` เฟรมเดินหญิงใช้ `explorer-female.png` จากดราฟท์ 05 แผ่นเดินใช้ช่อง 96 × 112 พิกเซล แบบ 8 คอลัมน์ × 5 แถว แถวแรกเป็นท่ายืน สี่แถวถัดไปเป็นเฟรมเดิน ทิศเรียงเหมือนแผ่นท่ายืน และงานต้นทางจัดเฟรมให้อยู่ที่จุดยึดเท้าเดียวกัน [แผ่นเดินชาย](../dist/sprites/gadolinium-a/explorer.png) · [แผ่นเดินหญิง](../dist/sprites/gadolinium-05/explorer-female.png)

ดราฟท์ 05 มี `hair-styles.png` เก็บผมเสริมหกแบบ มาสก์ `*-hair-mask` และ `*-eye-mask` ใช้ลงสีในหน้าสร้างรุ่นนั้น [ชุดแอสเซ็ตดราฟท์ 05](../dist/sprites/gadolinium-05/)

#### พรอมป์นักสำรวจชายชุด Gadolinium A

<details>
<summary>นักสำรวจท่ายืน</summary>

```text
Use case: stylized-concept. A game-ready sprite master atlas of the SAME hero from approved original REO Gadolinium concept board A, shown bottom-right in the input. Exact visual continuity: short dark tousled hair, violet beret with brass goggles, long cream scarf, dusty violet cropped utility jacket edged with brass, cream trousers tucked into dark brown boots, compact square brown backpack and tiny violet sample vial at belt. No hand-carried briefcase (hands free to swing). 3.5 heads high, original hand-painted anime chibi. Mildly elevated game camera. Exactly EIGHT individual full body standing images arranged cleanly in a wide fixed grid of FOUR columns and TWO rows, all same scale feet consistently close to bottom within each cell, margins for trimming, no shadows. Directions are relative to screen and MUST DIFFER: row 1 column 1 front facing directly toward bottom of picture, column 2 45-degree quarter facing down-and-right, column 3 exact 90-degree profile facing right, column 4 135-degree rear quarter facing up-and-right. Row 2 column 1 full back facing directly toward top of picture (only backpack and back of head), column 2 135-degree rear quarter facing up-and-left, column 3 exact 90-degree profile facing left, column 4 45-degree front facing down-and-left. The camera stays fixed while the body rotates in 45-degree horizontal increments; eye gaze, shoulders, nose and both feet all agree. Feet slightly apart, relaxed arms, same costume and light. True transparent backdrop, no writing, no divider lines, no checkerboard, no ground plane, no crop and no overlap. Each character centered in its fixed cell with large transparent gutters.
```

</details>

<details>
<summary>นักสำรวจท่าเดิน</summary>

```text
Use case: precise-object-edit. Input image 1 is the actual production idle sprite atlas of the original REO hero. Edit it into one specific matching WALK CYCLE frame for every sprite with exact identity and shape consistency. Change only arms, legs and the subtle matching walking body mechanics for the phase asked below. Preserve the face, facial expression, proportions, hair, goggles, beret, scarf, jacket, utility gear, backpack, boots, palette, camera and screen direction of each reference sprite. Precisely preserve 4 equal columns by 2 equal rows, same cell ordering: facing down/front, down-right quarter, right profile, up-right rear quarter, up/back, up-left rear quarter, left profile, down-left quarter. All figures fit fully in their original cell including their boots, same scale and separate transparent gutters. No different angles. For straight front/back views foot strides read by overlap, foreshortening and uneven screen heights; for profile and quarter views visually distinct front and back knee/foot positions. Movement reads as a brisk natural walk, not running, no exaggerated legs and no airborne pose. Exactly one walking character in each cell, same eight directions. Leave alpha background genuinely transparent, no added shadows or floor.

Exact walk phase: first contact. Character's LEFT heel is just planting visibly ahead in their facing direction while RIGHT leg trails with heel starting to lift behind. Both legs visible in all applicable directions. Natural opposing arm swing, RIGHT arm forward and LEFT arm back. This is drawn as a clearly extended, clean walking silhouette.

Exact walk phase: first passing pose. Character's LEFT leg is under body and supports their full weight. Character's RIGHT leg is bent at knee, heel lifted, visibly passing the planted left boot, with the right toe off the ground. Forearms swing back towards a neutral hanging position. One planted flat boot, one swinging bent leg. This is visibly a walk cycle drawing, not idle.

Exact walk phase: second contact. Character's RIGHT heel is just planting visibly ahead in their facing direction while LEFT leg trails with heel starting to lift behind. Both legs visible in all applicable directions. Natural opposing arm swing, LEFT arm forward and RIGHT arm back. This is drawn as a clearly extended, clean walking silhouette.

Exact walk phase: second passing pose. Character's RIGHT leg is under body and supports their full weight. Character's LEFT leg is bent at knee, heel lifted, visibly passing the planted right boot, with the left toe off the ground. Forearms swing back towards a neutral hanging position. One planted flat boot, one swinging bent leg. This is visibly a walk cycle drawing, not idle.
```

</details>

#### พรอมป์นักสำรวจหญิงและทรงผมดราฟท์ 05

<details>
<summary>hairstyles</summary>

```text
Use case: stylized-concept. Create production assets for the original REO game, matching the exact approved concept reference. Orthographic isometric 2:1 painted semirealistic anime with dusty purple spaceport technology and amber materials. All requested sprites unconnected and fully visible in a precisely laid out grid, sufficient transparent gutters. Real transparent background, no labels, no text, no borders, no checkerboards, no drawn shadow outside silhouettes. Reference contains an unrelated layout and you are creating the sprite sheet described here. Six separate detachable HAIR silhouette PNG game sprite overlays, one exactly per cell in a 3x2 grid, over a real unobstructed transparent background. Inspired by the two explorers in bottom right panel A1. Everything should look like brown painted anime hair, realistic chibi shape with crisp silhouettes. No heads, hats, eyes, faces, eyes, neck or other body parts. Deliberate triangular transparent gap in the central lower half of every main silhouette for exposed face, fringes hang into the upper part of the gap. Draw a low wide useful hairstyle cap with extents to the side of the implied temples. All front near 3/4, no guides. Top left side-swept fringe with one long side lock; top center bouncy short spikes; top right neat rounded bob with short center fringe; bottom left mid-length waves with two curling sidelocks; bottom center swept back with a small ponytail on viewer's right; bottom right short curved braid on viewer's left. Strong, distinct shapes and fine dark brown hair texture. Use a fixed scale and consistent silhouette head width, except for dangling ponytail and braid. No colored highlights except shading in neutral brown. Each is entirely within its square grid segment.
```

</details>

<details>
<summary>female-idle</summary>

```text
Use case: precise-object-edit. Image 1 contains the approved original female explorer in the lower right panel, on its LEFT side, wearing violet beret and goggles, cream scarf, weathered plum field uniform, tan trousers, brown backpack and practical brown boots. Image 2 is the male game sprites atlas of animation phase idle, isometric 8 directions. Produce an eight-direction phase idle game sprite atlas for the FEMALE explorer, keeping the exact figure design from image 1 (very short bob, dark brown softly swept chin-length hair, subtly feminine face and brows). Exactly match the figure's size, camera angle, foot and arm pose and image arrangement of Image 2, and change the male heads to the short dark-bob female heads. No briefcase or hand-carried objects. Preserve cream scarf, trousers, wearable gear, field boots. Specific same angle order left to right, top row: direct front, front right, exact right side view, back right; bottom row: exact back, back left, exact left side view, front left. No deviation. Fixed 4 equal columns by 2 equal rows, each figure fits completely inside cell. Separate and transparent gutters. Game camera, consistent female proportions and outfit across all. True alpha, no floor, no hard shadow, no text or checkerboard.
```

</details>

<details>
<summary>female-contact-left</summary>

```text
Use case: precise-object-edit. Image 1 contains the approved original female explorer in the lower right panel, on its LEFT side, wearing violet beret and goggles, cream scarf, weathered plum field uniform, tan trousers, brown backpack and practical brown boots. Image 2 is the male game sprites atlas of animation phase contact-left, isometric 8 directions. Produce an eight-direction phase contact-left game sprite atlas for the FEMALE explorer, keeping the exact figure design from image 1 (very short bob, dark brown softly swept chin-length hair, subtly feminine face and brows). Exactly match the figure's size, camera angle, foot and arm pose and image arrangement of Image 2, and change the male heads to the short dark-bob female heads. No briefcase or hand-carried objects. Preserve cream scarf, trousers, wearable gear, field boots. Specific same angle order left to right, top row: direct front, front right, exact right side view, back right; bottom row: exact back, back left, exact left side view, front left. No deviation. Fixed 4 equal columns by 2 equal rows, each figure fits completely inside cell. Separate and transparent gutters. Game camera, consistent female proportions and outfit across all. True alpha, no floor, no hard shadow, no text or checkerboard.
```

</details>

<details>
<summary>female-pass-right</summary>

```text
Use case: precise-object-edit. Image 1 contains the approved original female explorer in the lower right panel, on its LEFT side, wearing violet beret and goggles, cream scarf, weathered plum field uniform, tan trousers, brown backpack and practical brown boots. Image 2 is the male game sprites atlas of animation phase pass-right, isometric 8 directions. Produce an eight-direction phase pass-right game sprite atlas for the FEMALE explorer, keeping the exact figure design from image 1 (very short bob, dark brown softly swept chin-length hair, subtly feminine face and brows). Exactly match the figure's size, camera angle, foot and arm pose and image arrangement of Image 2, and change the male heads to the short dark-bob female heads. No briefcase or hand-carried objects. Preserve cream scarf, trousers, wearable gear, field boots. Specific same angle order left to right, top row: direct front, front right, exact right side view, back right; bottom row: exact back, back left, exact left side view, front left. No deviation. Fixed 4 equal columns by 2 equal rows, each figure fits completely inside cell. Separate and transparent gutters. Game camera, consistent female proportions and outfit across all. True alpha, no floor, no hard shadow, no text or checkerboard.
```

</details>

<details>
<summary>female-contact-right</summary>

```text
Use case: precise-object-edit. Image 1 contains the approved original female explorer in the lower right panel, on its LEFT side, wearing violet beret and goggles, cream scarf, weathered plum field uniform, tan trousers, brown backpack and practical brown boots. Image 2 is the male game sprites atlas of animation phase contact-right, isometric 8 directions. Produce an eight-direction phase contact-right game sprite atlas for the FEMALE explorer, keeping the exact figure design from image 1 (very short bob, dark brown softly swept chin-length hair, subtly feminine face and brows). Exactly match the figure's size, camera angle, foot and arm pose and image arrangement of Image 2, and change the male heads to the short dark-bob female heads. No briefcase or hand-carried objects. Preserve cream scarf, trousers, wearable gear, field boots. Specific same angle order left to right, top row: direct front, front right, exact right side view, back right; bottom row: exact back, back left, exact left side view, front left. No deviation. Fixed 4 equal columns by 2 equal rows, each figure fits completely inside cell. Separate and transparent gutters. Game camera, consistent female proportions and outfit across all. True alpha, no floor, no hard shadow, no text or checkerboard.
```

</details>

<details>
<summary>female-pass-left</summary>

```text
Use case: precise-object-edit. Image 1 contains the approved original female explorer in the lower right panel, on its LEFT side, wearing violet beret and goggles, cream scarf, weathered plum field uniform, tan trousers, brown backpack and practical brown boots. Image 2 is the male game sprites atlas of animation phase pass-left, isometric 8 directions. Produce an eight-direction phase pass-left game sprite atlas for the FEMALE explorer, keeping the exact figure design from image 1 (very short bob, dark brown softly swept chin-length hair, subtly feminine face and brows). Exactly match the figure's size, camera angle, foot and arm pose and image arrangement of Image 2, and change the male heads to the short dark-bob female heads. No briefcase or hand-carried objects. Preserve cream scarf, trousers, wearable gear, field boots. Specific same angle order left to right, top row: direct front, front right, exact right side view, back right; bottom row: exact back, back left, exact left side view, front left. No deviation. Fixed 4 equal columns by 2 equal rows, each figure fits completely inside cell. Separate and transparent gutters. Game camera, consistent female proportions and outfit across all. True alpha, no floor, no hard shadow, no text or checkerboard.
```

</details>

### ฐานตัวละครและพรอมป์ดราฟท์ 06

`avatar-male.png` และ `avatar-female.png` เป็นภาพนักสำรวจไม่ใส่หมวกสำหรับหน้าสร้างและหน้าเลือกในดราฟท์ 06 เฟรม 288 × 416 พิกเซล จัด 4 คอลัมน์ × 2 แถว เรียงแปดทิศเหมือน Paper Doll

`avatar-styles.png` มีผมเพิ่มหกทรงจากค่าเริ่มต้น ทรงละห้ามุม มุมซ้ายสะท้อนจากด้านขวา มาสก์ `*-hair.png` กับ `*-eyes.png` แยกผมกับม่านตา และ `*-scalp.png` รองหน้าผากเมื่อเปลี่ยนทรง ในดราฟท์ 06 ท่าเดินประกอบศีรษะและผมจากชุดนี้บนเฟรมเดินรุ่นก่อน [ชุดแอสเซ็ตดราฟท์ 06](../dist/sprites/gadolinium-06/)

<details>
<summary>male-master</summary>

```text
Use case: precise-object-edit. This is a cylindrical rotation production sprite atlas for original REO. Image 1 is the approved option 1 character design in its bottom-left panel, male on the LEFT HALF with a short tousled dark layered haircut. Image 2 is the previous production sprite atlas to trace pose, clothing and layout. Create EXACTLY ONE 4-column by 2-row aligned atlas of the hatless explorer in EIGHT idle directions. Use only the male matching reference character, at the same scale and full-body stance through all directions. Remove ALL headwear, hats, cap, helmet, goggles, glasses, hairpin, hair ornament. Style of the uncovered hair must stay fixed across all eight angles. Make original darker iris pupils readable from front / three-quarter. Clothing unchanged: short dusty-purple utility jacket, cream scarf, tan field trousers, backpack, boots and small sample vial. Keep hands empty and arms down as in atlas image 2. Exact same angle order and 2x4 grid positions in image 2. Row 1 faces directly toward viewer, front three-quarter right, right profile, back three-quarter right. Row 2 faces fully away, back three-quarter left, left profile, front three-quarter left. No left/right interchange. Fixed mid-elevated game camera, semi-realistic hand-painted chibi character, no lighting gradients outside character. TRUE transparent PNG behind all the figures and gutters. Large distinct equal cells; each figure occupies ample height, visible head to boot, 3–4% safety to edges. No labels, cast shadows or checkerboard. Preserve visual identity and anatomy, hair silhouette exact and entirely visible. Wide 2:1 layout.
```

</details>

<details>
<summary>female-master</summary>

```text
Use case: precise-object-edit. This is a cylindrical rotation production sprite atlas for original REO. Image 1 is the approved option 1 character design in its bottom-left panel, female on the RIGHT HALF with a tidy short dark bob. Image 2 is the previous production sprite atlas to trace pose, clothing and layout. Create EXACTLY ONE 4-column by 2-row aligned atlas of the hatless explorer in EIGHT idle directions. Use only the female matching reference character, at the same scale and full-body stance through all directions. Remove ALL headwear, hats, cap, helmet, goggles, glasses, hairpin, hair ornament. Style of the uncovered hair must stay fixed across all eight angles. Make original darker iris pupils readable from front / three-quarter. Clothing unchanged: short dusty-purple utility jacket, cream scarf, tan field trousers, backpack, boots and small sample vial. Keep hands empty and arms down as in atlas image 2. Exact same angle order and 2x4 grid positions in image 2. Row 1 faces directly toward viewer, front three-quarter right, right profile, back three-quarter right. Row 2 faces fully away, back three-quarter left, left profile, front three-quarter left. No left/right interchange. Fixed mid-elevated game camera, semi-realistic hand-painted chibi character, no lighting gradients outside character. TRUE transparent PNG behind all the figures and gutters. Large distinct equal cells; each figure occupies ample height, visible head to boot, 3–4% safety to edges. No labels, cast shadows or checkerboard. Preserve visual identity and anatomy, hair silhouette exact and entirely visible. Wide 2:1 layout.
```

</details>

<details>
<summary>hair-short</summary>

```text
Use case: stylized-concept. Game-production LAYER atlas of hair for the original REO chibi game. Input visual reference is ONLY the hair painting style of the bottom-left approved original characters. Isolate hair ONLY. This asset will be placed on top of a separate sprite head. Extremely regular wide grid of FIVE equal columns and TWO equal rows, exactly TEN small isolated hair sprites, one centered in each equal cell and sufficient transparent space around all four sides. The first row is a neat side-swept fringe with a strong center part. Second row is short upward spikes with pronounced tufts. Keep hair texture neutral chestnut brown with softly painted highlights. Each row shows the EXACT SAME haircut in FIVE orientations: front view, front 3/4 toward right, true right-facing profile, rear 3/4 looking away right, and direct back view. Camera is gently elevated like an orthographic isometric anime RPG sprite. Each hair is painted to be worn on the head of a big-headed chibi explorer, consistent cranial diameter and crown. No faces, necks, eyes, head, skin, ears, bust or mannequin. The foreground of front and right-side hair outlines must have a true transparent open shape at the lower side where the forehead/eyes and cheek go; on a side view put the open face area toward the right. Rear hair reads as an intact crown. No backdrops, hats, labels, guides, checkerboard or shadows. True PNG transparency. Keep hair cap proportions compact, locks readable and shape true to the same hair as it rotates.
```

</details>

<details>
<summary>hair-medium</summary>

```text
Use case: stylized-concept. Game-production LAYER atlas of hair for the original REO chibi game. Input visual reference is ONLY the hair painting style of the bottom-left approved original characters. Isolate hair ONLY. This asset will be placed on top of a separate sprite head. Extremely regular wide grid of FIVE equal columns and TWO equal rows, exactly TEN small isolated hair sprites, one centered in each equal cell and sufficient transparent space around all four sides. The first row is a rounded jaw-length bob with blunt short fringe. Second row is medium-length soft loose waves. Keep hair texture neutral chestnut brown with softly painted highlights. Each row shows the EXACT SAME haircut in FIVE orientations: front view, front 3/4 toward right, true right-facing profile, rear 3/4 looking away right, and direct back view. Camera is gently elevated like an orthographic isometric anime RPG sprite. Each hair is painted to be worn on the head of a big-headed chibi explorer, consistent cranial diameter and crown. No faces, necks, eyes, head, skin, ears, bust or mannequin. The foreground of front and right-side hair outlines must have a true transparent open shape at the lower side where the forehead/eyes and cheek go; on a side view put the open face area toward the right. Rear hair reads as an intact crown. No backdrops, hats, labels, guides, checkerboard or shadows. True PNG transparency. Keep hair cap proportions compact, locks readable and shape true to the same hair as it rotates.
```

</details>

<details>
<summary>hair-tied</summary>

```text
Use case: stylized-concept. Game-production LAYER atlas of hair for the original REO chibi game. Input visual reference is ONLY the hair painting style of the bottom-left approved original characters. Isolate hair ONLY. This asset will be placed on top of a separate sprite head. Extremely regular wide grid of FIVE equal columns and TWO equal rows, exactly TEN small isolated hair sprites, one centered in each equal cell and sufficient transparent space around all four sides. The first row is a swept-back practical mid ponytail, short fringe and visible little tied tail. Second row is one short distinctive loose side braid with clear woven sections. Keep hair texture neutral chestnut brown with softly painted highlights. Each row shows the EXACT SAME haircut in FIVE orientations: front view, front 3/4 toward right, true right-facing profile, rear 3/4 looking away right, and direct back view. Camera is gently elevated like an orthographic isometric anime RPG sprite. Each hair is painted to be worn on the head of a big-headed chibi explorer, consistent cranial diameter and crown. No faces, necks, eyes, head, skin, ears, bust or mannequin. The foreground of front and right-side hair outlines must have a true transparent open shape at the lower side where the forehead/eyes and cheek go; on a side view put the open face area toward the right. Rear hair reads as an intact crown. No backdrops, hats, labels, guides, checkerboard or shadows. True PNG transparency. Keep hair cap proportions compact, locks readable and shape true to the same hair as it rotates.
```

</details>

### ฐานและทรงผมชุด B จากดราฟท์ 07

สร้างด้วย ImageGen และแยกเป็น PNG โปร่งใสสำหรับ Paper Doll [ชุดแอสเซ็ตดราฟท์ 07](../dist/sprites/gadolinium-07/)

| ไฟล์ | หน้าที่ |
|---|---|
| `avatar-male-bald.png`, `avatar-female-bald.png` | ฐานหัวโล้นเต็มตัว ชุดละ 8 ทิศ เฟรมละ 288 × 416 พิกเซล |
| `avatar-male-styles.png`, `avatar-female-styles.png` | ผมแยกชายและหญิง ชุดละ 7 ทรง แนวนอน 5 มุมและใช้ภาพสะท้อนสำหรับมุมซ้าย ขนาดช่องละ 180 × 180 พิกเซล |
| `avatar-male-eyes.png`, `avatar-female-eyes.png` | มาสก์ม่านตาที่ตรงกับพิกัดของฐานหัวโล้น |

ตัวเรนเดอร์วาดผมหลัง ฐาน สีม่านตา และผมหน้า ท่าเดินประกอบส่วนหัวกับเฟรมเดินเดิม เลขช่องทรง 0–6 ใช้แผ่นทรงของร่างที่บันทึกไว้

#### พรอมป์ฐานและผมดราฟท์ 07

<details>
<summary>male-bald</summary>

```text
Use case: precise-object-edit. IMAGE 1 is the ORIGINAL production REO male explorer atlas. IMAGE 2 is the approved B head design, use its upper-left BALD reference as guidance for scalp and exact face. EDIT only the HEAD TOP and HAIR of IMAGE 1. Produce one exact 4-columns by 2-rows production FULL-BODY atlas, all eight figures entirely BALD, no hair at any scalp or sides, no cap, goggle or other head accessory. Keep the exact eyes, iris position, eyebrows, eyeballs, tiny nose, smiling mouth, cheek shape, ears and undamaged entire natural neck and jaw of each character at every angle. Restore previously covered skin on scalp, temple, ear, nape; a complete round scalp whose size fits previous head, natural soft underlying shape. The head and neck are part of the full figure, attached seamlessly to coat and scarf. Full body feet to HEAD, scarf, jacket, cargo pants, boots, bag and pose all follow Image 1. Shape and color matching to actual REO game art. Fixed matching arrangements: row 1 facing straight forward, front right-three-quarter, RIGHT profile, back-right three-quarter. Row 2 fully BACK, back-left three-quarter, LEFT profile, front-left three-quarter. One figure centered in each of eight equal cells, ample true transparent gutters and exterior. No cropping, duplicated poses, labels, shadow, checkerboard or other background. Stand relaxed with arms down same as production, clean complete human outline with no detached head parts. Painted semirealistic chibi, wide format.
```

</details>

<details>
<summary>female-bald</summary>

```text
Use case: precise-object-edit. IMAGE 1 is the ORIGINAL production REO female explorer atlas. IMAGE 2 is the approved B head design, use its lower-left BALD reference as guidance for scalp and exact face. EDIT only the HEAD TOP and HAIR of IMAGE 1. Produce one exact 4-columns by 2-rows production FULL-BODY atlas, all eight figures entirely BALD, no hair at any scalp or sides, no cap, goggle or other head accessory. Keep the exact eyes, iris position, eyebrows, eyeballs, tiny nose, smiling mouth, cheek shape, ears and undamaged entire natural neck and jaw of each character at every angle. Restore previously covered skin on scalp, temple, ear, nape; a complete round scalp whose size fits previous head, natural soft underlying shape. The head and neck are part of the full figure, attached seamlessly to coat and scarf. Full body feet to HEAD, scarf, jacket, cargo pants, boots, bag and pose all follow Image 1. Shape and color matching to actual REO game art. Fixed matching arrangements: row 1 facing straight forward, front right-three-quarter, RIGHT profile, back-right three-quarter. Row 2 fully BACK, back-left three-quarter, LEFT profile, front-left three-quarter. One figure centered in each of eight equal cells, ample true transparent gutters and exterior. No cropping, duplicated poses, labels, shadow, checkerboard or other background. Stand relaxed with arms down same as production, clean complete human outline with no detached head parts. Painted semirealistic chibi, wide format.
```

</details>

<details>
<summary>male-01</summary>

```text
Use case: stylized-concept. Render an isolated HAIR-ONLY sprite production atlas for the original REO chibi RPG male explorer. Image 1 is the B approval, matching the upper-right hairstyles exactly as specified. Image 2 is a scale and angle reference for the male's head. TWO rows, each of FIVE exactly equally sized columns, 10 total isolated sprites; first style occupies row 1, second occupies row 2. Use these exact five columns in every row, depicting identical hair across the five angles: direct FRONT facing viewer, FRONT THREE-QUARTER looking screen-right, exact RIGHT PROFILE looking to the right with open face region on right, BACK THREE-QUARTER with face angled away towards screen-right, direct BACK with the nape and no face. Preserve the chosen hairstyle design across angles. Style rows in top-to-bottom order: default B wavy textured short swept-back layered crop, loose tousled top with a forward curl like thumbnail 1 ; Option B quiff, deep skin fade, long angular lifted but compact quiff shaped clearly up and back, closely cropped side. Moderate stylized head diameter for chibi explorer, sharp fine neutral chestnut-brown painted strands, sculpted hair silhouette and small highlights. Crisp front fringe with no filled area where bare forehead, eyes, cheeks or ears should be visible. Cutout hair only, no mannequin, skin or head, no skin color panels on shaved portions (short stippled brown hair texture there), no brow, face, eyes, clothing, hair over the eyes unless required by specified fringe, lettering, grid marks, shadows or background. Genuine PNG alpha and empty gutters. Every complete standalone isolated silhouette inside its own cell, keep a visible clear moat at all edges, especially for braids/tied tails. Use a wide, precisely regular layout, large per-cell art for real in-game sprites.
```

</details>

<details>
<summary>male-23</summary>

```text
Use case: stylized-concept. Render an isolated HAIR-ONLY sprite production atlas for the original REO chibi RPG male explorer. Image 1 is the B approval, matching the upper-right hairstyles exactly as specified. Image 2 is a scale and angle reference for the male's head. TWO rows, each of FIVE exactly equally sized columns, 10 total isolated sprites; first style occupies row 1, second occupies row 2. Use these exact five columns in every row, depicting identical hair across the five angles: direct FRONT facing viewer, FRONT THREE-QUARTER looking screen-right, exact RIGHT PROFILE looking to the right with open face region on right, BACK THREE-QUARTER with face angled away towards screen-right, direct BACK with the nape and no face. Preserve the chosen hairstyle design across angles. Style rows in top-to-bottom order: Option B upright faux-hawk, short upright central pointed ridge, clipped temples and sides, no long bangs ; Option B asymmetric undercut, rake a long distinct full fringe toward viewer right, one tightly short temple. Moderate stylized head diameter for chibi explorer, sharp fine neutral chestnut-brown painted strands, sculpted hair silhouette and small highlights. Crisp front fringe with no filled area where bare forehead, eyes, cheeks or ears should be visible. Cutout hair only, no mannequin, skin or head, no skin color panels on shaved portions (short stippled brown hair texture there), no brow, face, eyes, clothing, hair over the eyes unless required by specified fringe, lettering, grid marks, shadows or background. Genuine PNG alpha and empty gutters. Every complete standalone isolated silhouette inside its own cell, keep a visible clear moat at all edges, especially for braids/tied tails. Use a wide, precisely regular layout, large per-cell art for real in-game sprites.
```

</details>

<details>
<summary>male-45</summary>

```text
Use case: stylized-concept. Render an isolated HAIR-ONLY sprite production atlas for the original REO chibi RPG male explorer. Image 1 is the B approval, matching the upper-right hairstyles exactly as specified. Image 2 is a scale and angle reference for the male's head. TWO rows, each of FIVE exactly equally sized columns, 10 total isolated sprites; first style occupies row 1, second occupies row 2. Use these exact five columns in every row, depicting identical hair across the five angles: direct FRONT facing viewer, FRONT THREE-QUARTER looking screen-right, exact RIGHT PROFILE looking to the right with open face region on right, BACK THREE-QUARTER with face angled away towards screen-right, direct BACK with the nape and no face. Preserve the chosen hairstyle design across angles. Style rows in top-to-bottom order: Option B short sponge twists, individual compact cylindrical twists and tight short sides, densely rooted ; Option B short French crop, short straight low horizontal fringe and low taper at temple, round compact silhouette. Moderate stylized head diameter for chibi explorer, sharp fine neutral chestnut-brown painted strands, sculpted hair silhouette and small highlights. Crisp front fringe with no filled area where bare forehead, eyes, cheeks or ears should be visible. Cutout hair only, no mannequin, skin or head, no skin color panels on shaved portions (short stippled brown hair texture there), no brow, face, eyes, clothing, hair over the eyes unless required by specified fringe, lettering, grid marks, shadows or background. Genuine PNG alpha and empty gutters. Every complete standalone isolated silhouette inside its own cell, keep a visible clear moat at all edges, especially for braids/tied tails. Use a wide, precisely regular layout, large per-cell art for real in-game sprites.
```

</details>

<details>
<summary>male-6</summary>

```text
Use case: stylized-concept. Render an isolated HAIR-ONLY sprite production atlas for the original REO chibi RPG male explorer. Image 1 is the B approval, matching the upper-right hairstyles exactly as specified. Image 2 is a scale and angle reference for the male's head. ONE row of FIVE exactly equally sized columns, five total isolated sprites; stretch the atlas wide. Use these exact five columns in every row, depicting identical hair across the five angles: direct FRONT facing viewer, FRONT THREE-QUARTER looking screen-right, exact RIGHT PROFILE looking to the right with open face region on right, BACK THREE-QUARTER with face angled away towards screen-right, direct BACK with the nape and no face. Preserve the chosen hairstyle design across angles. Style rows in top-to-bottom order: Option B shaggy short mullet with layered top and a very short tapered visible nape tail, asymmetrical soft fringe. Moderate stylized head diameter for chibi explorer, sharp fine neutral chestnut-brown painted strands, sculpted hair silhouette and small highlights. Crisp front fringe with no filled area where bare forehead, eyes, cheeks or ears should be visible. Cutout hair only, no mannequin, skin or head, no skin color panels on shaved portions (short stippled brown hair texture there), no brow, face, eyes, clothing, hair over the eyes unless required by specified fringe, lettering, grid marks, shadows or background. Genuine PNG alpha and empty gutters. Every complete standalone isolated silhouette inside its own cell, keep a visible clear moat at all edges, especially for braids/tied tails. Use a wide, precisely regular layout, large per-cell art for real in-game sprites.
```

</details>

<details>
<summary>female-01</summary>

```text
Use case: stylized-concept. Render an isolated HAIR-ONLY sprite production atlas for the original REO chibi RPG female explorer. Image 1 is the B approval, matching the lower-right hairstyles exactly as specified. Image 2 is a scale and angle reference for the female's head. TWO rows, each of FIVE exactly equally sized columns, 10 total isolated sprites; first style occupies row 1, second occupies row 2. Use these exact five columns in every row, depicting identical hair across the five angles: direct FRONT facing viewer, FRONT THREE-QUARTER looking screen-right, exact RIGHT PROFILE looking to the right with open face region on right, BACK THREE-QUARTER with face angled away towards screen-right, direct BACK with the nape and no face. Preserve the chosen hairstyle design across angles. Style rows in top-to-bottom order: Option B rounded medium bob with sweeping curtain bangs, fine cheek-framing tendrils, low shoulder length, like first thumbnail ; Option B loose low ponytail with clear bound short tail at nape, soft diagonal parted fringe. Moderate stylized head diameter for chibi explorer, sharp fine neutral chestnut-brown painted strands, sculpted hair silhouette and small highlights. Crisp front fringe with no filled area where bare forehead, eyes, cheeks or ears should be visible. Cutout hair only, no mannequin, skin or head, no skin color panels on shaved portions (short stippled brown hair texture there), no brow, face, eyes, clothing, hair over the eyes unless required by specified fringe, lettering, grid marks, shadows or background. Genuine PNG alpha and empty gutters. Every complete standalone isolated silhouette inside its own cell, keep a visible clear moat at all edges, especially for braids/tied tails. Use a wide, precisely regular layout, large per-cell art for real in-game sprites.
```

</details>

<details>
<summary>female-23</summary>

```text
Use case: stylized-concept. Render an isolated HAIR-ONLY sprite production atlas for the original REO chibi RPG female explorer. Image 1 is the B approval, matching the lower-right hairstyles exactly as specified. Image 2 is a scale and angle reference for the female's head. TWO rows, each of FIVE exactly equally sized columns, 10 total isolated sprites; first style occupies row 1, second occupies row 2. Use these exact five columns in every row, depicting identical hair across the five angles: direct FRONT facing viewer, FRONT THREE-QUARTER looking screen-right, exact RIGHT PROFILE looking to the right with open face region on right, BACK THREE-QUARTER with face angled away towards screen-right, direct BACK with the nape and no face. Preserve the chosen hairstyle design across angles. Style rows in top-to-bottom order: Option B long wide single fishtail braid running down from temple/nape with graduated finer woven sections, and sweeping curtain bangs ; Option B short feminine pixie with sweeping crescent fringe and subtle point at nape, clearly shorter than bob. Moderate stylized head diameter for chibi explorer, sharp fine neutral chestnut-brown painted strands, sculpted hair silhouette and small highlights. Crisp front fringe with no filled area where bare forehead, eyes, cheeks or ears should be visible. Cutout hair only, no mannequin, skin or head, no skin color panels on shaved portions (short stippled brown hair texture there), no brow, face, eyes, clothing, hair over the eyes unless required by specified fringe, lettering, grid marks, shadows or background. Genuine PNG alpha and empty gutters. Every complete standalone isolated silhouette inside its own cell, keep a visible clear moat at all edges, especially for braids/tied tails. Use a wide, precisely regular layout, large per-cell art for real in-game sprites.
```

</details>

<details>
<summary>female-45</summary>

```text
Use case: stylized-concept. Render an isolated HAIR-ONLY sprite production atlas for the original REO chibi RPG female explorer. Image 1 is the B approval, matching the lower-right hairstyles exactly as specified. Image 2 is a scale and angle reference for the female's head. TWO rows, each of FIVE exactly equally sized columns, 10 total isolated sprites; first style occupies row 1, second occupies row 2. Use these exact five columns in every row, depicting identical hair across the five angles: direct FRONT facing viewer, FRONT THREE-QUARTER looking screen-right, exact RIGHT PROFILE looking to the right with open face region on right, BACK THREE-QUARTER with face angled away towards screen-right, direct BACK with the nape and no face. Preserve the chosen hairstyle design across angles. Style rows in top-to-bottom order: Option B matching low twin braids, each separately tied, clear pair silhouette and a long smooth center fringe ; Option B beautiful woven crown-braid ring across the head and wispy diagonal loose forehead locks, no hanging braid. Moderate stylized head diameter for chibi explorer, sharp fine neutral chestnut-brown painted strands, sculpted hair silhouette and small highlights. Crisp front fringe with no filled area where bare forehead, eyes, cheeks or ears should be visible. Cutout hair only, no mannequin, skin or head, no skin color panels on shaved portions (short stippled brown hair texture there), no brow, face, eyes, clothing, hair over the eyes unless required by specified fringe, lettering, grid marks, shadows or background. Genuine PNG alpha and empty gutters. Every complete standalone isolated silhouette inside its own cell, keep a visible clear moat at all edges, especially for braids/tied tails. Use a wide, precisely regular layout, large per-cell art for real in-game sprites.
```

</details>

<details>
<summary>female-6</summary>

```text
Use case: stylized-concept. Render an isolated HAIR-ONLY sprite production atlas for the original REO chibi RPG female explorer. Image 1 is the B approval, matching the lower-right hairstyles exactly as specified. Image 2 is a scale and angle reference for the female's head. ONE row of FIVE exactly equally sized columns, five total isolated sprites; stretch the atlas wide. Use these exact five columns in every row, depicting identical hair across the five angles: direct FRONT facing viewer, FRONT THREE-QUARTER looking screen-right, exact RIGHT PROFILE looking to the right with open face region on right, BACK THREE-QUARTER with face angled away towards screen-right, direct BACK with the nape and no face. Preserve the chosen hairstyle design across angles. Style rows in top-to-bottom order: Option B very long loose cascading layered curls, opening in long center part, no bands or braids. Moderate stylized head diameter for chibi explorer, sharp fine neutral chestnut-brown painted strands, sculpted hair silhouette and small highlights. Crisp front fringe with no filled area where bare forehead, eyes, cheeks or ears should be visible. Cutout hair only, no mannequin, skin or head, no skin color panels on shaved portions (short stippled brown hair texture there), no brow, face, eyes, clothing, hair over the eyes unless required by specified fringe, lettering, grid marks, shadows or background. Genuine PNG alpha and empty gutters. Every complete standalone isolated silhouette inside its own cell, keep a visible clear moat at all edges, especially for braids/tied tails. Use a wide, precisely regular layout, large per-cell art for real in-game sprites.
```

</details>
