# Login และเซฟเกม

เปิด [เกม](../dist/index.html) แล้วสมัครบัญชีทดลอง เข้าด้วยบัญชีเดิม หรือเลือก Guest Login บัญชีทดลองใช้ชื่อบัญชีแยกรายชื่อตัวละครและใช้ช่องรหัสผ่านทดสอบฟอร์ม ส่วน Guest มีรายชื่อแยกในเบราว์เซอร์ ปุ่ม Remember ID จำชื่อบัญชี

เกมเซฟใน `localStorage` แยกรูปลักษณ์ในรายชื่อตัวละครออกจากความคืบหน้ารายตัว ซึ่งเก็บตำแหน่ง แผนที่ เลเวล EXP ค่า HP และ SP ปัจจุบัน อาชีพ อาวุธ ไอเท็ม เงิน และช่องสกิล เซฟเก่าที่ไม่มีค่า SP จะเริ่มด้วย SP เต็มตาม INT สถานะบัญชี/แขกและตัวละครที่กำลังเล่นเก็บใน `sessionStorage` ของแท็บ เพื่อให้รีเฟรชแล้วกลับเข้าเกมเดิมโดยไม่เก็บรหัสผ่าน หากรีเฟรชหลังอัปเดตครั้งแรกและยังไม่มีสถานะเซสชัน ระบบกู้คืนให้เมื่อพบตัวละครที่บันทึกไว้เพียงตัวเดียว เมื่อปิดแท็บ สถานะเซสชันจะสิ้นสุด ปุ่ม **ลบเซฟเกม** ล้างตัวละครและความคืบหน้าในเบราว์เซอร์ที่เปิดเกม โดยบัญชีทดลองและภาษาที่เลือกยังใช้ได้

โหมดเต็มหรือ Mini ของ Character Card ตัวเลือกสั่นกล้อง ระดับเสียงเอฟเฟกต์ และระดับเสียงเพลงเป็นค่าที่ใช้ร่วมกันในเบราว์เซอร์เดียวกัน การลบเซฟตัวละครจะเก็บค่าเหล่านี้ไว้ [Character Card](status.md#character-card) · [Settings](settings.md)

[หน้า Login](../dist/index.html) ใช้ภาพเมือง Gadolinium โทนครีมพีช ดินเผา และเขียวเสจ โลโก้ `REO:// Rare Earth Online` พิมพ์ตัวอักษรทีละตัวแบบ Terminal และมี Glitch สั้น ๆ เบราว์เซอร์ที่ตั้งค่าลดการเคลื่อนไหวจะใช้ภาพนิ่ง

หน้าแรกถึงหน้าเลือกตัวละครใช้เพลง Signal Frontier — Login ตัวปรับระดับเสียงอยู่ใต้ฟอร์ม Login [เพลงประกอบ](audio.md#เพลงประกอบ)

- ฟอร์มเข้าเกมและรีเซ็ตเซฟอยู่ใน [index.html](../dist/index.html) ส่วนบัญชี รายชื่อตัวละคร และข้อมูลเซฟอยู่ใน [profile.js](../dist/profile.js)
- ภาพที่ใช้จริงอยู่ใน [ฉาก Login](../dist/sprites/editorial/launcher-city.png) และ [โฟลเดอร์ UI](../dist/sprites/ui/) ส่วนภาพทดลองอยู่ใน [ดราฟท์โลโก้ Login](../drafts/reo-logo-login/) และ [ดราฟท์คอนเซปต์โลโก้](../drafts/reo-logo-concepts/)
- ขั้นตอนถัดไปอยู่ที่ [สร้างและเลือกตัวละคร](build-character.md)

## พรอมป์โลโก้รุ่นเดิม

ภาพโลโก้ตัวเหลี่ยมสีทองเหลืองจากดราฟท์ 06 ใช้เป็นข้อมูลอ้างอิงงานออกแบบ [reo-logo.png](../dist/sprites/gadolinium-06/reo-logo.png)

<details>
<summary>logo</summary>

```text
Use case: precise-object-edit. Input image is the exact original approved user-owned REO logo; transform this sole artwork into a perfectly sharp large transparent PNG isolated logo. Preserve the typography and structure EXACTLY: big industrial angular CUT-CORNER block letters R E O followed by an angular colon with square gold dots, strong forward-raked angular sans-serif letters with cut corners, no book-like serif, brass with understated surface wear. The thin gold orbital circle curving behind and around the gold letters as in the input, no crystal symbol, no star in the middle. Smaller bold simple sans-serif subtitle literally "Rare Earth Online" with exact case, retain the narrow slash-marked brass industrial strip. The output should visually match the input Option 1 logo. Do not redesign, remove only the dark original scene background so all spaces inside O, R, all small spaces around the gold ring, and all outer margins are genuinely transparent. Reconstruct sharp edges and engraved details crisply. No additional text, symbols or decoration. Wide logo, substantial margins, true alpha.
```

</details>
