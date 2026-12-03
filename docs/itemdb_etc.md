# ไอเท็มวัสดุ (Etcs)

มอนสเตอร์สุ่มดรอปตามอัตราของแต่ละสายพันธุ์ ตัวปกติได้หนึ่งชิ้นและ Elite สองชิ้นต่อช่องที่สุ่มติด ตอนนี้ทุกสายพันธุ์ดรอปไอเท็มของตัวเอง 100% เกมเก็บจำนวนตาม ID ในเซฟและแสดงในแท็บ Etcs

| ID | ดรอปจาก | ภาพ |
|---|---|---|
| `jelly-thread` | Web Jelly | [jelly-thread.png](../dist/sprites/editorial/loot/jelly-thread.png) |
| `spore-cap` | Sporecap | [spore-cap.png](../dist/sprites/editorial/loot/spore-cap.png) |
| `ring-fragment` | Ring Crawler | [ring-fragment.png](../dist/sprites/editorial/loot/ring-fragment.png) |
| `drift-membrane` | Drift Ray | [drift-membrane.png](../dist/sprites/editorial/loot/drift-membrane.png) |

- ตารางดรอปอยู่ใน `species[].drops` (`[{id, rate}]`) ของ [monsters.js](../dist/monsters.js) ซึ่งสร้างจาก Monster Studio ไอเท็มตกพื้นและเก็บเข้ากระเป๋าผ่าน [ground-items.js](../dist/ground-items.js) การแสดงจำนวนอยู่ใน [combat.js](../dist/combat.js) ชื่อที่แสดงตามภาษาอยู่ใน [profile.js](../dist/profile.js)
- ดู [มอนสเตอร์](monster.md) และ [ภาพรวมกระเป๋า](inventory.md)
