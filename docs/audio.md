# ระบบเสียง

## เพลงประกอบ

เพลงบรรเลงต้นฉบับของ REO ใช้ทำนอง Signal Frontier ในหน้าแรกและเมือง แล้วเปลี่ยนเป็น Dustbound Caravan เมื่อถึง Field 01

| ฉาก | เพลง | ความยาวรอบ |
|---|---|---:|
| หน้าแรก, Login และหน้าเลือกตัวละคร | [Signal Frontier — Login](../dist/audio/music/signal-frontier-login.mp3) | 1:41 |
| เมือง Gadolinium | [Signal Frontier — Gadolinium](../dist/audio/music/signal-frontier-gadolinium.mp3) | 1:40 |
| Gadolinium Field 01 | [Dustbound Caravan — Field 01](../dist/audio/music/dustbound-caravan-field-01.mp3) | 1:27 |
| Path to The Great | ใช้เพลงเดียวกับ Field 01 ชั่วคราว | 1:27 |

แต่ละเพลงวนเมื่อจบรอบ เพลงจะค่อย ๆ เปลี่ยนเมื่อโหลดฉากใหม่เสร็จหรือกลับหน้าเลือกตัวละคร เมื่อสลับแท็บเพลงจะพักและเล่นต่อจากจุดเดิมเมื่อกลับมาในฉากเดิม เบราว์เซอร์อาจรอให้คลิก แตะ หรือกดปุ่มครั้งแรกก่อนอนุญาตให้เล่นเพลง

ปรับ **ระดับเสียงเพลง** ได้จากหน้า Login หรือ [Settings](settings.md) ค่าเริ่มต้น 40% ค่า 0 คือปิดเพลง เกมจำระดับเสียงเพลงแยกจากเอฟเฟกต์ในเบราว์เซอร์ การเล่นวนและการสลับเพลงอยู่ใน [game-music.js](../dist/game-music.js)

## เอฟเฟกต์เสียง

ปรับระดับเสียงเอฟเฟกต์ใน [Settings](settings.md) ค่าเริ่มต้น 65% และเลื่อนเป็น 0 เพื่อปิดเสียง ตัวปรับระดับนี้ครอบคลุมเสียงเมนู เสียงระหว่างเล่น และเสียงลมในแมพล่า ค่าจะถูกบันทึกในเบราว์เซอร์ เมื่อซ่อนแท็บเสียงจะพัก และเสียงลมเล่นต่อเมื่อกลับมาอยู่ในแมพล่า

| เหตุการณ์ | การเล่นเสียง |
|---|---|
| เดิน วาร์ป และบรรยากาศ | สลับเสียงเท้าตามจังหวะเดิน แยกพื้นในเมืองกับ Field วาร์ปเล่นเมื่อเริ่มเปลี่ยนแมพ ส่วนลมเล่นวนใน Field เท่านั้น |
| ต่อสู้ | โจมตีประชิด ยิง และเวทเล่นเมื่อปล่อยการโจมตี มีเสียงเฉพาะสำหรับฮิตปกติ ผู้เล่นโดนตี ติดสถานะ พลาด Critical, Overload และ Training Dummy |
| มอนสเตอร์และรางวัล | Elite มีเสียงเตือนตอนตรวจเจอผู้เล่น เสียงตอนล้มต่างจากเสียงโจมตี เมื่อชนะจะมีเสียงรับไอเท็มกับ Bytes และมีเสียงแยกสำหรับ Base หรือ Job Level Up ถ้าขึ้นพร้อมกันจะเล่นเสียง Base |
| สกิลและ UI | Scan, Flare, Shield และ Sprint มีเสียงกดใช้แยกกัน ปุ่มเมนูใช้เสียงคลิก การ Lock เป้า ยืนยัน ส่งแชท ใส่หรือถอดอุปกรณ์ และใช้งานไม่สำเร็จมีเสียงตามผลที่เกิดขึ้น |

## แหล่งไฟล์เอฟเฟกต์

เสียงเอฟเฟกต์ในรายการนี้ใช้ [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) ชื่อไฟล์ใน [dist/audio](../dist/audio/) ตั้งตามเหตุการณ์เพื่อให้ค้นหาได้จาก [game-sound.js](../dist/game-sound.js)

| ผู้เผยแพร่และชุดเสียง | ชื่อไฟล์ในเกม |
|---|---|
| Kenney [Impact Sounds](https://kenney.nl/assets/impact-sounds) | `step-town-a`, `step-town-b`, `hit`, `hurt`, `critical`, `dummy`, `defeat-monster` |
| Kenney [RPG Audio](https://kenney.nl/assets/rpg-audio) | `step-field-a`, `step-field-b`, `attack-melee`, `coins`, `equip`, `unequip` |
| Kenney [Interface Sounds](https://kenney.nl/assets/interface-sounds) | `ui`, `confirm`, `deny`, `miss`, `lock`, `status`, `scan` |
| Kenney [Sci-fi Sounds](https://kenney.nl/assets/sci-fi-sounds) | `attack-ranged`, `attack-magic`, `overload`, `warp`, `defeat-player`, `flare`, `shield`, `sprint`, `defeat-jelly` |
| Joth [7 Assorted Sound Effects](https://opengameart.org/content/7-assorted-sound-effects-menu-level-up) | `loot`, `base-level`, `job-level` |
| Ogrebane [Monster Sound Pack, Volume 1](https://opengameart.org/content/monster-sound-pack-volume-1) | `elite-alert` จาก `Monster-8.wav` |
| SketchMan3 [wind whoosh loop](https://opengameart.org/content/wind-whoosh-loop) | `field-wind` |
