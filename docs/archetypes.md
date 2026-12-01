# Archetypes

ตัวละครเริ่มเป็น Beginner พอถึง Job Lv. 10 ให้คุยกับ **Iona** ใน [เมือง Gadolinium](gadolinium.md) แล้วเลือกอาชีพ เมื่อยืนยันจะสวมชุดตามสาย เริ่ม Job Lv. 1 และ Job EXP 0 โดยใช้ Base Level เดิม เกมเก็บอาชีพไว้ในเซฟ ตัวละครจากเซฟ Explorer ที่ยังไม่มีอาชีพที่รู้จักจะเข้าเป็น Beginner

| อาชีพ | เอกลักษณ์ชุด A ของตัวละคร Editorial |
|---|---|
| [Fighter](fighter.md) | เกราะเหล็กซ้อน สนับแขน และสนับเข่า |
| [Ranger](ranger.md) | เสื้อกั๊กเข้ารูป แผงคลุมไหล่ สายสะพายเฉียง และบูตสูง |
| [Spellcaster](spellcaster.md) | ปกตั้ง เข็มกลัดคริสตัล และเสื้อคลุมแยกชาย |
| [Supporter](supporter.md) | โค้ตแพทย์สนามสีงาช้าง แขนพับ และกระเป๋าข้างสะโพก |

อาวุธเลือกได้ในเมนูตัวละครตามข้อจำกัดของอาชีพ อาชีพและชุดใช้ข้อมูลเดียวกันในฉากและภาพตัวละครในเมนู ดู [อุปกรณ์](itemdb_eq.md) และ [ระบบแสดงผลตัวละคร](avatar-rendering.md)

- `canChooseArchetype` และ `chooseArchetype` อยู่ใน [progression.js](../dist/progression.js) ส่วนบทสนทนา Iona และการเซฟหลังยืนยันอยู่ใน [game.js](../dist/game.js)
- หลังเลือกอาชีพ การ์ดแบบเต็มแสดงป้าย C1 และชื่ออาชีพใหม่ ภาพผู้เล่นหันซ้ายหรือขวาตามตำแหน่งเป้าหมาย [Character Card](status.md#character-card) · [การต่อสู้](combat.md)
