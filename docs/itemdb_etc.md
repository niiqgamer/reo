# ไอเท็มวัสดุ (Etcs)

มอนสเตอร์สุ่มดรอปตามอัตราของแต่ละสายพันธุ์ แต่ละแถวที่สุ่มติดได้จำนวนตาม `min`–`max` (ตอนนี้ตัวปกติ 1 ชิ้น Elite 2 ชิ้น) มอน Field 01 ดรอปไอเท็มของตัวเอง 100% ส่วนมอน Path to The Great ดรอปสามชิ้นที่ 50%, 25% และ 0.5% เกมเก็บจำนวนตาม ID ในเซฟและแสดงในแท็บ Etcs

| ID | ดรอปจาก | ภาพ |
|---|---|---|
| `jelly-thread` | Web Jelly | [jelly-thread.png](../dist/sprites/editorial/loot/jelly-thread.png) |
| `spore-cap` | Sporecap | [spore-cap.png](../dist/sprites/editorial/loot/spore-cap.png) |
| `ring-fragment` | Ring Crawler | [ring-fragment.png](../dist/sprites/editorial/loot/ring-fragment.png) |
| `drift-membrane` | Drift Ray | [drift-membrane.png](../dist/sprites/editorial/loot/drift-membrane.png) |

## ไอเท็มจาก Path to The Great

ทุกชิ้นมีภาพสองขนาด ภาพเล็ก `<id>.png` ใช้ตอนตกพื้นและในกระเป๋า ภาพใหญ่ `<id>-info.png` แสดงในกล่อง Item Info เมื่อคลิกไอเท็มในกระเป๋า ชิ้นที่ดรอป 0.5% เป็นของหายาก มีแสงตามประเภทและประกาศเมื่อเก็บได้ ([ไอเท็มบนพื้น](combat.md#ไอเท็มบนพื้น)) ไอเท็มเข้าแท็บตาม `category` ใน Item DB: ของใช้ไป Usables อาร์ติแฟกต์ไป Artifacts ที่เหลือไป Etcs ซ้อนได้ช่องละ 10,000 ชิ้น ([กระเป๋า](inventory.md))

| ID | ชื่อ | ดรอปจาก | อัตรา | ประเภท | ภาพ |
|---|---|---|---:|---|---|
| `crag-claw` | กรงเล็บหมีน้ำ · Crag Claw | Crag Tardigrade | 50% | เบ็ดเตล็ด | [เล็ก](../dist/sprites/editorial/loot/crag-claw.png) · [ใหญ่](../dist/sprites/editorial/loot/crag-claw-info.png) |
| `crag-shell` | เกล็ดเปลือกผา · Crag Shell Flake | Crag Tardigrade | 25% | เบ็ดเตล็ด | [เล็ก](../dist/sprites/editorial/loot/crag-shell.png) · [ใหญ่](../dist/sprites/editorial/loot/crag-shell-info.png) |
| `orbit-key` | กุญแจวงโคจร · Orbit Key | Crag Tardigrade | 0.5% | อาร์ติแฟกต์ (`artifact`) | [เล็ก](../dist/sprites/editorial/loot/orbit-key.png) · [ใหญ่](../dist/sprites/editorial/loot/orbit-key-info.png) |
| `pore-frustule` | เปลือกรูพรุน · Porous Frustule | Glass Diatom | 50% | เบ็ดเตล็ด | [เล็ก](../dist/sprites/editorial/loot/pore-frustule.png) · [ใหญ่](../dist/sprites/editorial/loot/pore-frustule-info.png) |
| `glass-sliver` | เสี้ยนแก้วไดอะตอม · Glass Sliver | Glass Diatom | 25% | เบ็ดเตล็ด | [เล็ก](../dist/sprites/editorial/loot/glass-sliver.png) · [ใหญ่](../dist/sprites/editorial/loot/glass-sliver-info.png) |
| `star-cube` | ลูกบาศก์ดารา · Star Cube | Glass Diatom | 0.5% | อาร์ติแฟกต์ (`artifact`) | [เล็ก](../dist/sprites/editorial/loot/star-cube.png) · [ใหญ่](../dist/sprites/editorial/loot/star-cube-info.png) |
| `eyespot-cyst` | จุดตาแดง · Red Eyespot | Grassleaf Euglena | 50% | เบ็ดเตล็ด | [เล็ก](../dist/sprites/editorial/loot/eyespot-cyst.png) · [ใหญ่](../dist/sprites/editorial/loot/eyespot-cyst-info.png) |
| `flagellum-strand` | แส้ยูกลีนา · Flagellum Strand | Grassleaf Euglena | 25% | เบ็ดเตล็ด | [เล็ก](../dist/sprites/editorial/loot/flagellum-strand.png) · [ใหญ่](../dist/sprites/editorial/loot/flagellum-strand-info.png) |
| `galaxy-vial` | ขวดดาราจักร · Galaxy Vial | Grassleaf Euglena | 0.5% | ของใช้ (`usable`) | [เล็ก](../dist/sprites/editorial/loot/galaxy-vial.png) · [ใหญ่](../dist/sprites/editorial/loot/galaxy-vial-info.png) |
| `coil-sprout` | ก้านขดอ่อน · Coil Sprout | Coil Vorticella | 50% | เบ็ดเตล็ด | [เล็ก](../dist/sprites/editorial/loot/coil-sprout.png) · [ใหญ่](../dist/sprites/editorial/loot/coil-sprout-info.png) |
| `cilia-crown` | มงกุฎขนซีเลีย · Cilia Crown | Coil Vorticella | 25% | เบ็ดเตล็ด | [เล็ก](../dist/sprites/editorial/loot/cilia-crown.png) · [ใหญ่](../dist/sprites/editorial/loot/cilia-crown-info.png) |
| `eclipse-amulet` | เครื่องรางสุริยคราส · Eclipse Amulet | Coil Vorticella | 0.5% | อาร์ติแฟกต์ (`artifact`) | [เล็ก](../dist/sprites/editorial/loot/eclipse-amulet.png) · [ใหญ่](../dist/sprites/editorial/loot/eclipse-amulet-info.png) |

- ตารางดรอปอยู่ใน `species[].drops` (`[{id, rate, min, max}]`) ของ [monsters.js](../dist/monsters.js) ซึ่งสร้างจาก Monster Studio ไอเท็มตกพื้นและเก็บเข้ากระเป๋าผ่าน [ground-items.js](../dist/ground-items.js) ช่องกระเป๋าอยู่ใน [inventory.js](../dist/inventory.js) ชื่อสามภาษา ประเภท ราคา และคำอธิบายอยู่ใน [items.js](../dist/items.js) แก้ผ่าน [Items Studio](items-studio.md)
- ดู [มอนสเตอร์](monster.md) และ [ภาพรวมกระเป๋า](inventory.md)
