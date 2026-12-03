# ไอเท็มวัสดุ (Etcs)

มอนสเตอร์ปกติดรอปหนึ่งชิ้นและ Elite ดรอปสองชิ้นตามสายพันธุ์ เกมเก็บจำนวนตาม ID ในเซฟและแสดงในแท็บ Etcs

| ID | ดรอปจาก | ภาพ |
|---|---|---|
| `jelly-thread` | Web Jelly | [jelly-thread.png](../dist/sprites/editorial/loot/jelly-thread.png) |
| `spore-cap` | Sporecap | [spore-cap.png](../dist/sprites/editorial/loot/spore-cap.png) |
| `ring-fragment` | Ring Crawler | [ring-fragment.png](../dist/sprites/editorial/loot/ring-fragment.png) |
| `drift-membrane` | Drift Ray | [drift-membrane.png](../dist/sprites/editorial/loot/drift-membrane.png) |

- ค่าดรอปอยู่ใน `species[].loot` ของ [monsters.js](../dist/monsters.js) ซึ่งสร้างจาก Monster Studio การเพิ่มไอเท็มและแสดงจำนวนอยู่ใน [combat.js](../dist/combat.js) ชื่อที่แสดงตามภาษาอยู่ใน [profile.js](../dist/profile.js)
- ดู [มอนสเตอร์](monster.md) และ [ภาพรวมกระเป๋า](inventory.md)
