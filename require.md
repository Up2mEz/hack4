# QuietTrip Thailand MVP Review

เอกสารนี้สรุป 2 อย่าง:

1. โค้ดตอนนี้มีจุดเสี่ยงหรือจุดผิดตรงไหน
2. ถ้าจะทำต่อให้พร้อมโชว์หรือพร้อม deploy ควรเพิ่มอะไรบ้าง

## Current Status

- จุดแข็งตอนนี้คือโครงหน้าเว็บชัด, UX เป็น English-first, และ flow หลักครบสำหรับ demo
- Prototype สามารถตอบได้แล้วว่าเดือนนั้น destination มีแนวโน้ม `Quiet / Moderate / Busy`
- มี alternative destination, activities, itinerary, และ cost estimate ครบพอสำหรับใช้โชว์ concept
- ฝั่ง AI ยังเป็น hybrid คือมี rule-based engine เป็นหลัก และมี free-model summary แบบ optional

## Critical Findings

### 1. Security: มีช่อง XSS จากข้อมูลที่ผู้ใช้กรอกแล้วถูก render กลับด้วย `innerHTML`

- ไฟล์: `app.js` บรรทัด 110-189
- ไฟล์: `api/agent.js` บรรทัด 466-470 และ 619
- ปัญหา: ค่า `origin` ที่ผู้ใช้กรอก ถูกนำไปต่อ string ใน API แล้วส่งกลับมา render ผ่าน `innerHTML` ในส่วน transport card
- ผลกระทบ: ถ้ามีการกรอก HTML/JS แปลกๆ เช่น payload ที่มี event handler อาจถูก inject ลงหน้าเว็บได้
- สิ่งที่ควรทำ: เปลี่ยนจากการประกอบ HTML string ไปเป็น `createElement` + `textContent` สำหรับข้อมูล dynamic ทั้งหมด หรือ sanitize ก่อน render

### 2. Data quality: มีข้อความเพี้ยนใน dataset ที่จะโผล่ต่อหน้า user ทันที

- ไฟล์: `api/agent.js` บรรทัด 172
- ปัญหา: ข้อความ `cafรฉ breaks` เป็น encoding/data corruption
- ผลกระทบ: หน้าเว็บดูไม่ polished และลดความน่าเชื่อถือเวลา demo
- สิ่งที่ควรทำ: แก้ข้อความ dataset และตรวจสะกด/encoding ทุก destination อีกหนึ่งรอบ

### 3. Quick prompt อาจยิง request ก่อน catalog โหลดเสร็จ ทำให้ได้ destination ไม่ตรงที่กด

- ไฟล์: `app.js` บรรทัด 255-262
- ไฟล์: `app.js` บรรทัด 195-206
- ปัญหา: ถ้าผู้ใช้กด prompt chip เร็วมากก่อน `fetchCatalog()` เสร็จ ค่าใน `select` อาจยังไม่พร้อม
- ผลกระทบ: request อาจ fallback ไป destination แรกแทน destination ที่ผู้ใช้กด
- สิ่งที่ควรทำ: disable prompt chips และ submit button จนกว่าจะโหลด catalog สำเร็จ

### 4. Alternative recommendation ยังไม่พิสูจน์ว่า “similar” จริงตามที่ UI สัญญาไว้

- ไฟล์: `app.js` บรรทัด 91-96
- ไฟล์: `api/agent.js` บรรทัด 496-519
- ปัญหา: logic เลือก alternative จากคะแนน crowd ต่ำสุดของ candidate ที่ hard-code ไว้ แต่ไม่ได้คำนวณ similarity จาก region, style, transport difficulty, หรือ traveler intent
- ผลกระทบ: ผู้ใช้เห็นข้อความว่าเป็น “similar feel” แต่ผลลัพธ์บางคู่ยังไม่เนียนพอ
- สิ่งที่ควรทำ: เพิ่ม `similarity tags` เช่น mountain, old town, riverside, beach, food town แล้วเลือก alternative จากทั้ง similarity score และ crowd score

## What To Add Next

## Must Have Before Demo Day

- Safe rendering สำหรับข้อมูลจาก API
- Loading state ตอนเปิดหน้าและตอน submit ให้ชัดขึ้น
- Empty state เมื่อ API fail หรือไม่มี AI token
- Data cleanup ทุกข้อความใน destination catalog
- ปุ่ม `Swap to this quieter city` ในผลลัพธ์ เพื่อให้ flow ไปต่อได้ทันที
- แสดง `Why we recommend this` แบบ explainable มากขึ้น เช่น weather, season, popularity, accessibility
- Footer หรือ info card ว่านี่คือ prototype และ crowd score เป็น estimate

## Must Have Before Real Deployment

- แยก dataset ออกจาก `api/agent.js` ไปเป็นไฟล์ `data/destinations.json`
- เพิ่ม schema validation ของ request body เช่น `destination`, `month`, `style`, `budget`
- เพิ่ม response shape ที่คงที่ เช่น `success`, `error`, `data`
- เพิ่ม analytics อย่างน้อย event `search_submitted`, `prompt_clicked`, `alternative_selected`
- เพิ่ม basic rate limiting หรือ abuse protection สำหรับ API
- เพิ่ม environment setup ที่ชัดเจนกว่านี้ เช่น `.env.example`
- เพิ่ม smoke tests สำหรับ API recommendation flow

## Product Features That Will Improve The MVP

- Language switch `EN / TH / CN`
- Traveler profile เช่น solo traveler, couple, family, digital nomad
- Duration selector เช่น 1 day, 2 days, 3 days
- Map section พร้อมระยะทางจาก Bangkok หรือเมืองต้นทาง
- Real transport hints เช่น bus, flight, car, ferry แยกตาม destination
- Better budget breakdown เช่น stay, transport, food, activity
- “Best month to visit” visualization แบบ mini chart
- Comparison mode เช่น `Nan vs Phrae`

## Data Requirements

- source ของ tourist density หรือ monthly popularity ที่อธิบายได้
- seasonality ต่อจังหวัด
- holiday / long weekend effect
- event / festival flag
- transport metadata ต่อจังหวัด
- curated activities ที่เหมาะกับ foreign travelers จริง
- estimated cost ที่อิงช่วงราคาโรงแรมและการเดินทางมากกว่านี้

## UX/UI Requirements For Foreign Tourists

- ใช้คำอธิบายที่ไม่ local เกินไป เช่นอธิบายคำว่า `night market`, `old town`, `river promenade`
- เพิ่ม visual cue เช่น icon สำหรับ crowd, transport, weather, cost
- ระบุว่าต้องเดินทางจากที่ไหน เพราะ foreign travelers อาจไม่ได้เริ่มจาก Bangkok เสมอ
- ทำ mobile layout ให้เด่น เพราะ user กลุ่มนี้มักเปิดจากมือถือ
- เพิ่ม CTA ที่ชัด เช่น `Try quieter option`, `Plan 2-day route`, `Search another city`
- เพิ่ม trust signal เช่น `Built for first-time Thailand travelers`

## Recommended File/Structure Changes

- สร้าง `data/destinations.json` สำหรับ catalog
- สร้าง `lib/recommendation.js` สำหรับ scoring logic
- สร้าง `lib/ai.js` สำหรับ Hugging Face integration
- สร้าง `lib/validation.js` สำหรับ sanitize และ validate input
- ถ้าจะโตต่อ แนะนำย้ายเป็น `Next.js` เพื่อจัด route, API, และ deployment ให้ง่ายขึ้น

## Suggested Priority Order

1. ปิดช่อง XSS และเลิก render dynamic content ด้วย `innerHTML`
2. แก้ dataset typo/encoding และตรวจ copy ทั้งหมด
3. กัน quick prompt race condition ตอนโหลด catalog
4. แยก data กับ logic ออกจากกัน
5. เพิ่ม explainability และ better alternative matching
6. เพิ่ม analytics และ test
7. ค่อยขยับไปเรื่อง map, localization, และ compare mode

## Definition Of “Good Enough” For Next Demo

- Hero section บอก value proposition ชัดภายใน 5 วินาทีสำหรับผู้ใช้ต่างชาติ
- ฟอร์มใช้งานได้บนมือถือโดยไม่ต้อง zoom หรือเลื่อนข้าง
- หน้าเว็บแสดง loading, ready, และ error state ชัดเจน
- ผู้ใช้เลือก `destination + month + style` แล้วได้ผลลัพธ์ครบใน flow เดียว
- ผลลัพธ์ต้องมี `crowd level + why + alternative + transport + activities + itinerary + cost`
- ข้อความทั้งหมดเป็นภาษาอังกฤษที่อ่านง่ายและไม่มี encoding error
- เมืองทางเลือกต้องอธิบายได้ว่าคล้ายกันตรงไหน ไม่ใช่เลือกเพราะคนบางอย่างเดียว
- ต้องไม่มี reflective XSS จาก input ของผู้ใช้ในหน้า result
- Quick prompts ต้องไม่ยิง request ผิดเมืองเพราะ catalog ยังโหลดไม่เสร็จ
- Layout ต้อง responsive ทั้ง desktop และ mobile
- โปรเจกต์ต้อง deploy ขึ้น Vercel ได้โดยไม่ต้องแก้โครงสร้างใหม่
- ถ้าไม่มี `HF_API_TOKEN` ระบบยังต้องทำงานได้ด้วย fallback summary
