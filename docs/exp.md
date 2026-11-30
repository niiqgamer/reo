# Base EXP และ Job EXP

| ตัวละคร | Base Level สูงสุด | Job Level สูงสุด |
|---|---:|---:|
| Beginner | 99 | 10 |
| Fighter, Ranger, Spellcaster, Supporter | 99 | 50 |

Base EXP ใช้ตาราง Normal ของ iRO Renewal ทุกสาย Job EXP ใช้ตาราง Novice สำหรับ Beginner และ First Class สำหรับสี่อาชีพ เมื่อถึงเพดาน แถบใดแถบหนึ่งจะแสดง `MAX` ส่วนอีกแถบยังสะสมได้ แถบ EXP และ JOB EXP อยู่ใต้แถบสกิล [ตาราง Base EXP](https://irowiki.org/wiki/Base_EXP_Chart) · [ตาราง Job EXP](https://irowiki.org/wiki/Job_Experience)

## รางวัล Field 01

มอนปกติให้ Base EXP 150–180 และ Job EXP 40–74 ต่อตัว มอน Elite ให้ Base EXP 3 เท่าและ Job EXP 2 เท่าของสายพันธุ์เดียวกัน [รางวัลรายตัว](monster.md)

## แต้มสเตตัสและแต้มสกิล

เริ่ม Base Lv. 1 ด้วยแต้มสเตตัส 48 แต้มและ STR, AGI, VIT, INT, DEX, LUK ที่ 1 ทุกค่า จากเลเวล X ไป X+1 ได้ `floor(X / 5) + 3` แต้ม เพิ่มค่าสเตตัสจาก Y ไป Y+1 ใช้ `floor((Y - 1) / 10) + 2` แต้ม และแต่ละค่าอัปได้ถึง 99 หน้า Status ให้ลองจัดแต้มและดูค่าต่อสู้ก่อนยืนยัน เกมคำนวณแต้มของเซฟเดิมจาก Base Level ที่บันทึกไว้ [กติกาสเตตัส iRO](https://irowiki.org/wiki/Stats#Leveling_Up)

การขึ้น Base Level หรือ Job Level ฟื้น HP และ SP เต็มทันที Base Level Up มีเอฟเฟกต์สีทองและแสดงแต้มสเตตัสที่ได้รับ ส่วน Job Level Up ได้ 1 Skill Point ต่อเลเวลและมีเอฟเฟกต์สีฟ้าม่วง ถ้าขึ้นพร้อมกันจะแสดง Base ก่อน Job แต้ม Beginner เก็บแยกหลังเปลี่ยนอาชีพ แต้มของอาชีพใหม่เริ่มที่ 0 และเพิ่มตาม Job Level ระบบเรียนสกิลยังเป็นงานถัดไป

- ตารางและการปรับเลเวลอยู่ที่ [progression.js](../dist/progression.js) การให้รางวัลและแสดงแถบอยู่ใน `awardCombat` และ `paintProgress` ใน [combat.js](../dist/combat.js)
- `readProgress` ใน [profile.js](../dist/profile.js) ทำให้เลเวลเซฟเดิมอยู่ในเพดานของสาย และเทียบสัดส่วน EXP ค้างเมื่ออ่านเซฟรุ่นเก่า
- การจัดและยืนยันแต้มอยู่ใน [status.js](../dist/status.js) เอฟเฟกต์ขึ้นเลเวลอยู่ใน [combat-effects.js](../dist/combat-effects.js)
- ดู [เงื่อนไขเปลี่ยนอาชีพ](archetypes.md) และ [รางวัลจากมอนสเตอร์](monster.md)

แถบ Base EXP และ Job EXP แสดงเปอร์เซ็นต์ทศนิยมสามตำแหน่ง พร้อม EXP ที่สะสมและค่าที่ต้องใช้ขึ้นเลเวล เช่น `22.221% (12,345 / 55,555 EXP)` เมื่อถึงเพดานจะแสดง `100.000% (MAX EXP)` หรือ `100.000% (MAX Job EXP)`
ตัวเลขเปอร์เซ็นต์และยอด EXP อยู่กลางหลอดทั้งสองในกรอบเดียวกับ Hotkey
