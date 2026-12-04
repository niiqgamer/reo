# แอตลาสภาพอุปกรณ์

ไฟล์ PNG ดาบและโล่ที่ใช้ติดบนตัวละครให้วางที่ [`dist/sprites/paper-doll/a/`](../dist/sprites/paper-doll/a/) แล้วลงทะเบียนชื่อไฟล์และจุดจับในตัวแสดงผล คู่ Fighter Lv.10 ใช้ไฟล์ในโฟลเดอร์นี้ใน [พรีวิวของ PoseStudio](posestudio.md) ไอคอนช่องอุปกรณ์และแอตลาสยังใช้เส้นทางด้านล่างตามหน้าที่ของภาพ

แผ่นภาพ PNG ใน [`dist/sprites/equipment-basics/`](../dist/sprites/equipment-basics/) เป็นแอตลาสอุปกรณ์ REO สำหรับ Beginner และทั้ง 4 อาชีพ โดยมีต้นฉบับใน [`drafts/equipment-basics/`](../drafts/equipment-basics/) ใช้ภาพวาดมือ 2.5D โทนทองเหลือง ครีม ม่วงหม่น และเขียวเสจตามภาพอาวุธ Paper Doll เดิม แกลเลอรีอยู่ใน **Character → Inventory → Equipments** เลือกอาชีพและระดับเลเวลเพื่อสลับแอตลาส โดยเริ่มจากอาชีพปัจจุบัน

แต่ละแผ่นจัดแบบ 5 คอลัมน์สำหรับรูปแบบอุปกรณ์ห้าขั้นจากเรียบง่ายไปสู่ประณีตขึ้น โดยไม่ใส่ตัวเลขหรือสัญลักษณ์ดาวทับภาพ เพื่อให้ใช้เป็นแนวทางงานภาพได้โดยไม่ผูกกับ UI ระดับ 10, 25 และ 50 มีแผ่นแยกตามอาชีพ ส่วน Beginner มีเฉพาะระดับ 1

| แผ่นภาพ | เนื้อหา |
|---|---|
| [Beginner Lv.1](../drafts/equipment-basics/equipment-beginner-lv01.png) | มีด โล่เริ่มต้น และเครื่องป้องกันพื้นฐาน |
| [Fighter Lv.10](../drafts/equipment-basics/equipment-fighter-lv10.png) · [Lv.25](../drafts/equipment-basics/equipment-fighter-lv25.png) · [Lv.50](../drafts/equipment-basics/equipment-fighter-lv50.png) | ดาบมือเดียวสามแนวทางสำหรับ Lv.10, ดาบใหญ่ ขวานมือเดียว ขวานสองมือ โล่ และเครื่องป้องกัน |
| [Ranger Lv.10](../drafts/equipment-basics/equipment-ranger-lv10.png) · [Lv.25](../drafts/equipment-basics/equipment-ranger-lv25.png) · [Lv.50](../drafts/equipment-basics/equipment-ranger-lv50.png) | ธนู หน้าไม้ ปืน อาวุธปา และเครื่องป้องกัน |
| [Spellcaster Lv.10](../drafts/equipment-basics/equipment-spellcaster-lv10.png) · [Lv.25](../drafts/equipment-basics/equipment-spellcaster-lv25.png) · [Lv.50](../drafts/equipment-basics/equipment-spellcaster-lv50.png) | ออร์บเดี่ยว ออร์บคู่ คทาเล็ก คทาใหญ่ โล่ และเครื่องป้องกัน |
| [Supporter Lv.10](../drafts/equipment-basics/equipment-supporter-lv10.png) · [Lv.25](../drafts/equipment-basics/equipment-supporter-lv25.png) · [Lv.50](../drafts/equipment-basics/equipment-supporter-lv50.png) | ไม้เท้ามือเดียว ไม้เท้าใหญ่ สมุด โคเด็กซ์ โล่ และเครื่องป้องกัน |

ภาพมีพื้นหลังโปร่งใส ไอคอนใช้ภาพเดียวต่อกลุ่ม (ทุก Tier ของแบบเดียวกัน) แล้วบอก Tier ด้วยป้ายขอบสี + ★n กลุ่มที่มีภาพของตัวเองอยู่ที่ `dist/sprites/equipment-icons/<group>.png` และอยู่ในรายการ `equipmentIconGroups` ใน [items.js](../dist/items.js) (อัปโหลดได้ใน Items Studio › อุปกรณ์พื้นฐาน) กลุ่มที่ยังไม่มีใช้ภาพช่อง ★1 ของแอตลาสแทนทุก Tier ชั่วคราว ตัวละครแสดงไอคอนที่ช่องอุปกรณ์และกระเป๋า; ข้อมูลชิ้นที่สวมอยู่และค่าสถานะเชื่อมกับเซฟแล้ว

ชิ้นส่วนที่แอตลาสไม่มีภาพตรงชนิด (เช่น เครื่องประดับบางช่องและชั้นตกแต่ง) ใช้แถวภาพใกล้เคียงเป็นไอคอนชั่วคราวเพื่อให้ระบบช่อง/เซฟ/ค่าสถานะทำงานครบ ภาพชุดเกราะยังไม่ถูกประกอบซ้อนบนชุดตัวละครในฉากเดินหรือต่อสู้ การเพิ่มไอเท็มผ่านตัวเลือกในเกมเป็นเครื่องมือทดสอบ โดยยังไม่มีระบบซื้อหรือดรอป

- สเปกไฟล์อาวุธและจุดจับอยู่ใน [avatar-rendering.md](avatar-rendering.md#paper-doll)
- รายการชนิดไอเท็ม กติกา Tier และสถานะสวมใส่อยู่ใน [itemdb_eq.md](itemdb_eq.md) และ [equipment-items.js](../dist/equipment-items.js)
