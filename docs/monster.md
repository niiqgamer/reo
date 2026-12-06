# มอนสเตอร์

มอนสเตอร์ใน Field 01 มี 54 ตัว แบ่งเป็นตัวปกติ 46 ตัวและ Elite 8 ตัว ข้อมูล HP ดาเมจ EXP และ Byte ในตารางเป็นค่าของตัวปกติ ส่วน Elite เป็นอีกเรคคอร์ดที่มีค่าของตัวเอง ดู [Elite](#elite)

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

แมพตีนเขาทางเหนือของเมืองมีมอน 56 ตัว ปกติ 48 ตัว Elite 8 ตัว ค่าทั้งหมดเป็น mock ตั้งให้เก่งกว่า Field 01 ราวเท่าตัว (HP และดาเมจประมาณสองเท่า) ทุกตัวรวม Elite ยังไม่ Aggressive ภาพทุกตัวหันขวา [รายละเอียดแมพ](great-path.md)

| มอนสเตอร์ | ธาตุ | ประเภท | เลเวล | ปกติ | Elite | HP | ดาเมจ | Base EXP | Job EXP | Byte | สถานะ / Elite | ดรอป |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| Crag Tardigrade | Earth | Melee | 14 | 12 | 2 | 62 | 10 | 680 | 248 | 14 | มึนงง / แข็งเป็นหิน | `crag-claw` 50%, `crag-shell` 25%, `orbit-key` 0.5% |
| Glass Diatom | Water | Ranged | 16 | 12 | 2 | 58 | 12 | 720 | 296 | 16 | เย็นจัด / โดนสาป | `pore-frustule` 50%, `glass-sliver` 25%, `star-cube` 0.5% |
| Grassleaf Euglena | Wind | Magic | 12 | 12 | 2 | 52 | 8 | 640 | 200 | 12 | ติดพิษ / ติดพิษ | `eyespot-cyst` 50%, `flagellum-strand` 25%, `galaxy-vial` 0.5% |
| Coil Vorticella | Neutral | Melee | 10 | 12 | 2 | 44 | 8 | 600 | 160 | 10 | – / มึนงง | `coil-sprout` 50%, `cilia-crown` 25%, `eclipse-amulet` 0.5% |

ภาพอยู่ที่ `sprites/editorial/<id>.png` และ `<id>-elite.png` ตัดจากชีตมอนสเตอร์ที่ผู้ใช้ให้มา มอนใหม่ทั้ง 4 ตัวใช้ท่าเดินแบบ Sporecap

เศษและลูกแสงเมื่อมอนสเตอร์ตายมีทั้งสีขาวและสีธาตุประจำสายพันธุ์ ส่วน Elite มีเศษสีทองผสมด้วย โดย Web Jelly ให้แสงไฟสีส้มแดง, Sporecap ให้แสงพิษสีม่วง, Ring Crawler ให้แสงดินสีน้ำตาลทอง และ Drift Ray ให้แสงน้ำสีฟ้า ดูจังหวะการแตกเศษใน [ระบบต่อสู้](combat.md)

| ประเภท | ระยะโจมตี | ระยะตรวจจับเมื่อ Aggressive |
|---|---:|---:|
| Melee | 0–1 ช่อง | ปกติ 3 ช่อง / Elite 5 ช่อง |
| Ranged | 0–7 ช่อง | 9 ช่อง |
| Magic | 0–5 ช่อง | 7 ช่อง |

ระยะโจมตีใช้ตามประเภทของมอนทั้งตัวปกติและ Elite นับแนวทแยงเป็นหนึ่งช่อง ระยะ 0 คืออยู่ช่องเดียวกับผู้เล่น และต้องมีทางโล่งถึงเป้าหมาย

มอนที่ติก Aggressive เริ่มไล่เมื่อผู้เล่นเข้าระยะตรวจจับและมีทางโล่งถึงตัว (Elite สาย Melee ตรวจจับได้ 5 ช่อง ตัวปกติ 3 ช่อง) เมื่อผู้เล่นออกห่างรังเกิน 14 ช่องจะกลับรัง มอนที่ไม่ได้ติกเริ่มสู้เมื่อถูกโจมตี ใน Field 01 Elite ทั้ง 4 ตัวติก Aggressive ไว้ตามพฤติกรรมเดิม ท่าที่มีสถานะมีโอกาสติดตาม `statusChance` ของแต่ละเรคคอร์ด (ตอนนี้ 25% ทุกตัว) เมื่อโจมตีโดน โดย VIT ของผู้เล่นลดโอกาสติดพิษและมึนงง มอนปกติ Sporecap ใช้ติดพิษ, Ring Crawler ใช้มึนงง และ Drift Ray ใช้เย็นจัด ส่วน Elite เรียงตามตารางใช้ไฟไหม้, ติดพิษ, แข็งเป็นหิน และโดนสาป

### Elite

Elite เป็นมอนสเตอร์อีกเรคคอร์ดใน `species` มี `elite: true` และ `family` ชี้ ID ของตัวปกติสายพันธุ์เดียวกัน ทุกค่า เช่น HP สเตตัส ดาเมจ สถานะ AI รางวัล ดรอป จำนวนตัว และจุดเกิด ตั้งแยกจากตัวปกติได้ เกมไม่คูณค่าให้อีก ธง `elite` ใช้แค่กับภาพ (ตัวใหญ่ 79×65 วงทอง ป้าย `Elite` เศษสีทองตอนตาย และป้ายบนแผงเลือดมอน) เสียงเตือนตอนเริ่มไล่ ระยะตรวจจับ Melee 5 ช่อง และเวลาเกิดใหม่ ตัวปกติกลับมาหลัง 11 วินาทีและ Elite หลัง 23 วินาที `family` ใช้จับท่าเดิน การแสดงตอนชี้ และเสียงตอนล้มให้เหมือนตัวปกติ

Elite ที่แปลงจากระบบเดิมยังใช้ค่าที่เคยคำนวณ คือ HP 2.45 เท่า ดาเมจ 2 เท่า Base EXP และ Bytes 3 เท่า Job EXP 2 เท่า และดรอปช่องละ 2 ชิ้น (`min`/`max` = 2)

| Elite | จำนวน | HP | ดาเมจ | Base EXP | Job EXP | Bytes | Aggressive |
|---|---:|---:|---:|---:|---:|---:|---|
| Web Jelly Elite | 2 | 54 | 8 | 900 | 160 | 15 | ติก |
| Sporecap Elite | 2 | 64 | 8 | 960 | 200 | 18 | ติก |
| Ring Crawler Elite | 2 | 76 | 10 | 1,020 | 248 | 21 | ติก |
| Drift Ray Elite | 2 | 71 | 12 | 1,080 | 296 | 24 | ติก |
| Crag Tardigrade Elite | 2 | 152 | 20 | 2,040 | 496 | 42 | – |
| Glass Diatom Elite | 2 | 142 | 24 | 2,160 | 592 | 48 | – |
| Grassleaf Euglena Elite | 2 | 127 | 16 | 1,920 | 400 | 36 | – |
| Coil Vorticella Elite | 2 | 108 | 16 | 1,800 | 320 | 30 | – |

ใต้มอนแต่ละตัวมีหลอดเลือดเล็ก 56×5px ส่วนมอนที่กำลังตี มอนที่ Lock ไว้ หรือมอนที่ไล่ตีผู้เล่นอยู่ จะแสดงชื่อ เลเวล ธาตุ สถานะ และเลือดที่ [แผงเลือดมอน](monster-panel.md) ตัว Elite มีป้าย `★ Elite` และหลอดสีทอง

- ค่ามอนแต่ละเรคคอร์ด จำนวน (`count`) และรัง (`nests`) อยู่ใน `species` ของ [monsters.js](../dist/monsters.js) ซึ่งสร้างจาก Monster Studio ตัวที่เกิดจริง รางวัล และการเกิดซ้ำอยู่ใน [combat.js](../dist/combat.js)
- มอนหันซ้ายหรือขวาตามทางที่เดิน และหันหาผู้เล่นทุกครั้งที่ตั้งท่าโจมตี เกมกลับด้านภาพตาม `artFacing` ของเรคคอร์ด ซึ่งบอกว่าภาพต้นฉบับหันไปทางไหน (`"right"` หรือ `"left"`) ตอนนี้ Ring Crawler หันซ้าย ตัวอื่นหันขวา ภาพปกติและ Elite ต้องหันทางเดียวกัน ภาพที่วาดหน้าตรงมองกล้องจะดูไม่หันแม้กลับด้าน จึงต้องใช้ภาพเฉียง 3/4
- ภาพ Web Jelly และ Sporecap (ปกติและ Elite) เปลี่ยนเป็นแบบเฉียง 3/4 หันขวา จากแผ่นภาพ ImageGen 4 คอลัมน์ × 3 แถว (เฉียง 20°, 35°, 50°) ที่สร้างจากภาพเดิม โดยเลือกแถวกลาง 35° ตัดเป็นภาพละตัวที่ขอบโปร่ง
- เกมโหลดภาพ `<id>.png` ของทุกเรคคอร์ดจาก [editorial](../dist/sprites/editorial/) ดู [การต่อสู้](combat.md) และ [รายการของดรอป](itemdb_etc.md)

## Monster Studio

[monster-admin.html](../drafts/monster-admin.html) ใช้สร้างและแก้มอนสเตอร์ เปิดผ่าน localhost ด้วย Chrome หรือ Edge ปุ่ม “บันทึกดราฟท์” เก็บงานไว้ใน `localStorage` ของเบราว์เซอร์ ส่วนปุ่ม **นำเข้าเกมจริง** เขียนข้อมูลลงโปรเจกต์ (มอนสเตอร์และไอเท็มพร้อมกัน) ปุ่ม **Monsters / Items** ข้างชื่อสลับไป [Items Studio](items-studio.md) ในหน้าเดียวกัน หน้าจอแบ่งสามคอลัมน์ และรายการซ้ายค้างที่เดิมเมื่อคลิก

- **ซ้าย** รายชื่อมอนแบ่งตามพื้นที่ › แมพ › มอนสเตอร์ เช่น Gadolinium Field › Field 01 พื้นที่ที่มีแมพเดียวชื่อเดียวกับพื้นที่ (Path to the Great) แสดงมอนใต้พื้นที่เลย Elite อยู่ใต้ตัวปกติของสายพันธุ์ รายการพื้นที่อยู่ใน `mapAreas` ของ [world.js](../dist/world.js)
- **กลาง** ภาพมอน ปุ่มอัปโหลด “ภาพหันไปทาง” (`artFacing`) และสรุปค่าหลัก แสดงค้างไว้ทุกแท็บ
- **ขวา** ฟอร์มแบ่งแท็บ

ทุกเมนูเลือกเป็นรายการที่เลื่อนได้ สูงไม่เกิน 212px และเปิดขึ้นด้านบนเมื่อใกล้ขอบล่าง

- **Basic Info** ชื่อไทย อังกฤษ ญี่ปุ่น, Monster ID, ระดับปกติ/Elite, สายพันธุ์ (`family` เฉพาะ Elite), Races, Sizes, Elements, เลเวล และแมพที่อาศัย (`map`) ปุ่ม “สร้าง Elite จากตัวนี้” คัดลอกตัวปกติเป็นเรคคอร์ดใหม่ ID `<id>-elite` ค่าเริ่มต้นตามสูตร Elite เดิม จำนวน 2 ตัวและยังไม่มีรัง
- **Primary Stats** STR, AGI, VIT, INT, DEX, LUK (ทุกเรคคอร์ดรวม Elite)
- **Secondary Stats** HP, DEF, MDEF, Range, Attack, Magic Attack และค่าคำนวณ Required HIT / Required FLEE พร้อมช่องลองใส่ Lv/DEX/AGI ผู้เล่น
- **Abilities & AI** รูปแบบการโจมตี สถานะและโอกาสติด ตารางสกิล 10 แถว (สกิล, Lv, โอกาส %, เงื่อนไข, คูลดาวน์) และ Monster AI: Aggressive, Cast Sensor, Looter, Run-away, Immobile
- **Rewards** Base/Job EXP, Bytes ต่ำสุด–สูงสุด (สุ่มจำนวนเต็มในช่วงนี้) และตารางดรอปเพิ่มได้ไม่จำกัด ดู [ตารางดรอป](#ตารางดรอป)
- **จุดเกิด** จำนวนตัว (`count`) และพิกัดบนผังของแมพที่มอนอาศัย ผังแสดงสิ่งกีดขวาง สันเขา วาร์ปทุกจุด และรังของมอนตัวอื่นในแมพเดียวกัน ถ้าเปลี่ยนแมพแล้วจุดที่วางไว้ใช้ไม่ได้ Studio จะไม่ให้บันทึกจนกว่าจะลบจุดนั้น ตัวที่ไม่ได้ระบุพิกัดจะสุ่มตำแหน่งในช่องว่างของแมพ ปุ่ม “ลองสุ่มจุดเกิด” แสดงตัวอย่างผลสุ่ม

Required HIT / FLEE ใช้สูตรแบบ RO ซึ่งเป็นแต้ม HIT/FLEE ไม่ใช่สเตตัส

- HIT = Lv + DEX และ FLEE = Lv + AGI ทั้งผู้เล่นและมอน
- โอกาสโดนตี = 80% + HIT ฝ่ายตี − FLEE ฝ่ายหลบ ผู้เล่นตีโดน 5–100% และหลบได้ 5–95%
- Required HIT = Lv มอน + AGI มอน + 20 คือ HIT ที่ผู้เล่นตีโดน 100%
- Required FLEE = Lv มอน + DEX มอน + 75 คือ FLEE ที่ผู้เล่นหลบได้ 95%
- ช่องลองเทียบรับ Lv, DEX และ AGI ของผู้เล่น แล้วแสดง HIT/FLEE กับเปอร์เซ็นต์ตีโดนและหลบ

เกมใช้สูตรเดียวกันใน [progression.js](../dist/progression.js) ดู [ระบบต่อสู้](combat.md#hit-และ-flee) ตอนนี้ทุกสายพันธุ์มี `agi: 1` และ `dex: 1` Elite ใช้ AGI/DEX ของเรคคอร์ดตัวเอง

### นำเข้าเกมจริง

1. บันทึกดราฟท์ทุกตัวที่แก้ค้างไว้ก่อน ทั้งมอนสเตอร์และไอเท็ม ปุ่มจะไม่ทำงานถ้ายังมีงานค้าง
2. กดปุ่มแล้วยืนยัน ครั้งแรกเลือกโฟลเดอร์ `dist` ของโปรเจกต์และอนุญาตให้เขียนไฟล์ เบราว์เซอร์จำโฟลเดอร์ไว้ ครั้งต่อไปขอแค่สิทธิ์
3. Studio เขียน [monsters.js](../dist/monsters.js) ใหม่ทั้งไฟล์ (Elite แปลง `family` เป็น ID ของตัวปกติ) พร้อม [items.js](../dist/items.js) และภาพไอเท็ม และเขียนภาพ `sprites/editorial/<id>.png` จากภาพที่อัปโหลด (แปลง WebP เป็น PNG) หรือคัดลอกภาพเดิมเมื่อเปลี่ยน ID ทุกเรคคอร์ดรวม Elite มีภาพ `<id>.png` ของตัวเอง
4. ดราฟท์ในเบราว์เซอร์ถูกล้าง Studio รีโหลดข้อมูลจากไฟล์ใหม่ รีโหลดเกมเพื่อเห็นผล แล้ว commit ไฟล์ที่เปลี่ยนตามปกติ

Studio ไม่ให้บันทึกถ้า ID ซ้ำ Elite ไม่มีสายพันธุ์ ค่าสกิลผิด Bytes สูงสุดน้อยกว่าต่ำสุด ดรอปผิดช่วง จำนวนตัวน้อยกว่ารัง หรือช่องสุ่มไม่พอ ทุกตัวต้องมีภาพ ไอเท็มดรอปไม่บังคับ ไอเท็มที่เลือกได้มาจาก [Item DB](items-studio.md) รวมไอเท็มที่สร้างใน Items Studio ช่องที่อัตรา 0% ไม่ถูกเขียนลงไฟล์

ค่าที่เกมใช้แล้ว

- เลเวล ธาตุ รูปแบบการโจมตี HP, AGI, DEX และชื่อสามภาษา (`names`) ดาเมจใช้ Attack หรือ Magic Attack สำหรับมอนเวท
- สถานะและโอกาสติด, Monster AI 4 แบบ (Aggressive, Looter, Run-away, Immobile), Base/Job EXP และ Bytes สุ่มระหว่างต่ำสุด–สูงสุด
- ไอเท็มดรอปเขียนเป็น `drops: [{"id": "spore-cap", "rate": 0.5, "min": 1, "max": 1}]` (rate เป็นเปอร์เซ็นต์) แต่ละแถวสุ่มแยกกัน ติดแล้วได้จำนวนสุ่มระหว่าง `min`–`max` ในกองเดียว ตกพื้นให้ผู้เล่นเก็บ ของต่ำกว่า 1% มีแสงทองและประกาศเมื่อเก็บได้ ดู [ไอเท็มบนพื้น](combat.md#ไอเท็มบนพื้น)
- `count` ที่เกินจำนวนรังที่วางไว้จะสุ่มลงช่องว่างในแมพทุกครั้งที่โหลดเกม โดยห่างวาร์ปอย่างน้อย 5 ช่อง
- `map` บอกแมพล่าที่มอนเกิด (`field-01` หรือ `great-path`)

ค่าที่เก็บไว้แต่ยังไม่มีผลในเกม คือ Races, Sizes, STR, VIT, INT, LUK, DEF, MDEF, Range, สกิล (`skills`), Cast Sensor (`castSensor`) และออปชันของอุปกรณ์ในดรอป (`options`) มอนใหม่ใช้ท่าเดินแบบ Sporecap จนกว่าจะเพิ่มค่าใน `monsterMotion` ของ [combat.js](../dist/combat.js)

### ตารางดรอป

- กดปุ่มไอเท็มในแถวเพื่อเปิดหน้าต่างเลือก มีช่องค้นหาชื่อหรือ ID ปุ่มหมวด (ทั้งหมด, เบ็ดเตล็ด, ของใช้, อุปกรณ์, อาร์ติแฟกต์, การ์ด) และแถว “ใช้ล่าสุด” แสดงผลสูงสุด 120 รายการ
- แต่ละแถวมีป้ายหมวด อัตรา 0–100% (ทศนิยมได้ ต่ำกว่า 1% ขึ้น ★) จำนวนต่ำสุด–สูงสุด และปุ่มลบ
- อุปกรณ์จาก `equipmentItemCatalog` (1,081 ชิ้น) แสดงในรายการแต่ยังเลือกไม่ได้จนกว่าเกมจะดรอปอุปกรณ์ได้ ช่องออปชันมีให้เลือก “ตามไอเท็ม” (ใช้ชุดออปชันสุ่มที่ Item DB จะกำหนด) หรือ “ไม่มีออปชัน” (`options: "none"`)
- Studio เขียนเฉพาะไอเท็มที่ดรอปได้และอัตรามากกว่า 0 ประเภทของไอเท็มมาจาก Item DB จึงไม่เขียนลงตารางดรอป
- ตั้งว่ามอนตัวไหนดรอปไอเท็มไหนจากฝั่ง Items Studio ได้ด้วย (แท็บ “ดรอปจาก”) เป็นแถวเดียวกับตารางนี้ ดู [Items Studio](items-studio.md#ตารางดรอปเชื่อมกับมอนสเตอร์)

### Monster AI

ตั้งในแท็บ Abilities & AI ของ Studio แยกทุกเรคคอร์ด Elite ไม่ได้ไล่ผู้เล่นเองเสมอ ขึ้นกับว่าติก Aggressive ไหม ตอนนี้ติกไว้เฉพาะ Elite ใน Field 01

| ค่า | ในเกม |
|---|---|
| Aggressive | ไล่ผู้เล่นเองเมื่อเข้าระยะตรวจจับและมีทางโล่ง |
| Cast Sensor | เมื่อผู้เล่นร่ายสกิลใส่ จะวิ่งเข้าหาผู้ร่ายทันที เก็บค่าไว้แล้วแต่ยังไม่มีผลจนกว่าจะมีระบบสกิล |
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
