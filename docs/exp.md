# Base EXP และ Job EXP

| ตัวละคร | Base Level สูงสุด | Job Level สูงสุด |
|---|---:|---:|
| Beginner | 99 | 10 |
| Fighter, Ranger, Spellcaster, Supporter | 99 | 50 |

Base EXP ใช้ตาราง Normal ของ iRO Renewal ทุกสาย Job EXP ใช้ตาราง Novice สำหรับ Beginner และ First Class สำหรับสี่อาชีพ เมื่อถึงเพดาน แถบใดแถบหนึ่งจะแสดง `MAX` ส่วนอีกแถบยังสะสมได้ [ตาราง Base EXP](https://irowiki.org/wiki/Base_EXP_Chart) · [ตาราง Job EXP](https://irowiki.org/wiki/Job_Experience)

## รางวัล Field 01

มอนปกติให้ Base EXP 300–360 และ Job EXP 80–148 ต่อตัว มอน Elite ให้ Base EXP 900–1,080 และ Job EXP 160–296 ต่อตัว [รางวัลรายตัว](monster.md)

## แต้มสเตตัสและแต้มสกิล

เริ่ม Base Lv. 1 ด้วยแต้มสเตตัส 48 แต้มและ STR, AGI, VIT, INT, DEX, LUK ที่ 1 ทุกค่า จากเลเวล X ไป X+1 ได้ `floor(X / 5) + 3` แต้ม เพิ่มค่าสเตตัสจาก Y ไป Y+1 ใช้ `floor((Y - 1) / 10) + 2` แต้ม และแต่ละค่าอัปได้ถึง 99 หน้า Status ให้ลองจัดแต้มและดูค่าต่อสู้ก่อนยืนยัน เกมคำนวณแต้มของเซฟเดิมจาก Base Level ที่บันทึกไว้ [กติกาสเตตัส iRO](https://irowiki.org/wiki/Stats#Leveling_Up)

การขึ้น Base Level หรือ Job Level ฟื้น HP และ SP เต็มทันที Base Level Up มีเอฟเฟกต์สีทองและแสดงแต้มสเตตัสที่ได้รับ ส่วน Job Level Up ได้ 1 Skill Point ต่อเลเวลและมีเอฟเฟกต์สีฟ้าม่วง ถ้าขึ้นพร้อมกันจะแสดง Base ก่อน Job ใช้แต้ม Beginner ใน [Beginner Skill Tree](skills.md#beginner-skill-tree) ได้ถึง 9 แต้ม แต้มที่เหลือและสกิลที่เรียนเก็บแยกหลังเปลี่ยนอาชีพ แต้มของอาชีพใหม่เริ่มที่ 0 และเพิ่มตาม Job Level

- ตารางและการปรับเลเวลอยู่ที่ [progression.js](../dist/progression.js) การให้รางวัลและแสดงแถบอยู่ใน `awardCombat` และ `paintProgress` ใน [combat.js](../dist/combat.js)
- `readProgress` ใน [profile.js](../dist/profile.js) ทำให้เลเวลเซฟเดิมอยู่ในเพดานของสาย และเทียบสัดส่วน EXP ค้างเมื่ออ่านเซฟรุ่นเก่า
- การจัดและยืนยันแต้มอยู่ใน [status.js](../dist/status.js) เอฟเฟกต์ขึ้นเลเวลอยู่ใน [combat-effects.js](../dist/combat-effects.js)
- ดู [เงื่อนไขเปลี่ยนอาชีพ](archetypes.md) และ [รางวัลจากมอนสเตอร์](monster.md)

## ตัวเลขในหลอด EXP

หลอดทั้งสองอยู่ใต้แถวสกิลในกรอบ Hotkey หลอดซ้ายสีส้มคือ Base EXP หลอดขวาสีม่วงคือ Job EXP ตัวเลขกลางหลอดแสดงเฉพาะเปอร์เซ็นต์สามตำแหน่ง เช่น `22.221%` เมื่อถึงเพดานของหลอดนั้นจะแสดง `100.000%`

ชี้เมาส์ที่หลอดเพื่อดูยอดสะสมและยอดที่ต้องใช้ขึ้นเลเวล เช่น `EXP 22.221% (12,345 / 55,555)` หรือ `Job EXP 100.000% (MAX)` โปรแกรมอ่านหน้าจอได้ข้อความเดียวกัน
