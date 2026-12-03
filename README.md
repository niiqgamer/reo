# REO: Rare Earth Online

เปิด [เกม REO](dist/index.html) ในเบราว์เซอร์ แล้วเลือก Guest Login หรือสมัครบัญชีทดลองเพื่อสร้างตัวละคร

## เอกสารตามระบบ

| ระบบ | เอกสาร |
|---|---|
| เริ่มเล่น | [Login และเซฟเกม](docs/login.md) · [สร้างและเลือกตัวละคร](docs/build-character.md) · [Loading และแถบโหลด](docs/loading.md) |
| เลเวลและอาชีพ | [EXP](docs/exp.md) · [Status](docs/status.md) · [Archetypes](docs/archetypes.md) · [Fighter](docs/fighter.md) · [Ranger](docs/ranger.md) · [Spellcaster](docs/spellcaster.md) · [Supporter](docs/supporter.md) |
| โลกและการต่อสู้ | [Gadolinium](docs/gadolinium.md) · [Gadolinium Field 01](docs/gadolinium-field.md) · [Path to The Great](docs/great-path.md) · [มอนสเตอร์](docs/monster.md) · [การต่อสู้](docs/combat.md) · [Auto](docs/auto.md) |
| กระเป๋าและไอเท็ม | [Inventory](docs/inventory.md) · [Usables](docs/itemdb_usable.md) · [Equipments](docs/itemdb_eq.md) · [แอตลาสภาพอุปกรณ์](docs/equipment-art.md) · [Etcs](docs/itemdb_etc.md) · [Item DB และ Items Studio](docs/items-studio.md) |
| หน้าจอระหว่างเล่น | [HUD, ขนาด UI, แผนที่ย่อ และคลิกขวาที่ตัวเอง](docs/ui.md) · [Character Card แบบเต็มและ Mini](docs/status.md#character-card) · [Hotkey, TABS และ Auto](docs/skills.md) · [หลอด EXP และ Job EXP](docs/exp.md) · [แชท](docs/chat.md) · [แผงเลือดมอนและ Lock เป้า](docs/monster-panel.md) |
| ภาพ เสียง และการควบคุม | [ระบบแสดงผลตัวละคร](docs/avatar-rendering.md) · [เพลงประกอบและเอฟเฟกต์เสียง](docs/audio.md) · [Settings](docs/settings.md) |
| เครื่องมือจัดท่า | [เปิด PoseStudio](tools/posestudio/index.html) · [คู่มือจัดท่าและส่งออกภาพ](docs/posestudio.md) |

หน้าของแต่ละระบบระบุพฤติกรรมที่มีในเกมและลิงก์ไปยังโค้ด ข้อมูล หรือภาพที่ใช้ เมื่อแก้ระบบให้อัปเดตหน้าของระบบนั้นด้วย ขั้นตอนทำงานอยู่ใน [AGENTS.md](AGENTS.md)

## โลกและทิศทางของเกม

หลายร้อยปีหลังโลกที่มนุษย์เคยรู้จักล่มสลาย การแย่งชิงทรัพยากรลุกลามสู่อวกาศ หน่วยสำรวจออกเก็บธาตุหายากบนดาวที่เต็มไปด้วยมอนสเตอร์ โดยเริ่มต้นที่เมือง Gadolinium

REO เป็นเกมเบราว์เซอร์ MMORPG ที่มีระบบ Auto มุมกล้องไอโซเมตริก 2.5D ใช้ Ragnarok Online เป็นข้อมูลอ้างอิงด้านมุมมองและการเดิน ภาพใช้ Textured Flat Illustration ผสม Editorial Illustration โทนครีมพีช เขียวเสจ และม่วงหม่น

เกมปัจจุบันใช้ Field 01 สำหรับลูปปราบมอนสเตอร์ รับ EXP ไอเท็มและ Byte แล้วเพิ่มเลเวล แผนถัดไปของ Core Loop ได้แก่ เพิ่ม CP ด้วยอุปกรณ์ ทำเควสต์ ลง Instance Boss และ Daily Dungeons และเก็บวัตถุดิบด้วย Auto Pilot Farming
