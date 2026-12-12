# Program Portfolio

เว็บ mockup ของระบบวิเคราะห์พอร์ตหลักสูตร มหาวิทยาลัยพะเยา เป็นหน้าเว็บนิ่ง ไม่มีฐานข้อมูลและไม่มี build

- **Dashboard ผู้บริหาร** ภาพรวมพอร์ต กลุ่มหลักสูตร 4 กลุ่ม (LEAD / GROW / SUSTAIN / TRANSFORM) เมทริกซ์ และตารางรายหลักสูตร
- **Program Deep Dive** รายละเอียดทีละหลักสูตร
- **Student Journey** เส้นทางผู้เรียน และแผนที่ภูมิลำเนา ภูมิภาค → จังหวัด → โรงเรียน

## ข้อมูล

ชื่อคณะ หลักสูตร จังหวัด และโรงเรียนเป็นชื่อจริง **ตัวเลขทั้งหมดเป็นข้อมูลตัวอย่าง (Mockup)** สร้างจากค่าสุ่มที่ตรึงไว้ใน `assets/app.js` จึงได้ค่าเดิมทุกครั้งที่เปิด

## เปิดดูในเครื่อง

```bash
python3 -m http.server 5180 --bind 127.0.0.1
```

แล้วเปิด http://127.0.0.1:5180

## ที่มาและสัญญาอนุญาต

- ฟอนต์ Prompt (Cadson Demak) SIL Open Font License 1.1 ดู `vendor/google-fonts/LICENSES.txt`
- ขอบเขตจังหวัด: Natural Earth (public domain) ลดรายละเอียดแล้วใน `assets/map-data.js`
