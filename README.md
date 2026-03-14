# Shipping Cut-off Time Checker

แอปพลิเคชันตรวจสอบเวลา Cut-off สำหรับการลากตู้เปล่า (Last Pickup Empty Container)

## 🚀 Features

- ✅ ตรวจสอบเวลา Cut-off แบบเรียลไทม์
- ✅ ตรวจสอบความถูกต้องของ Booking Number
- ✅ เชื่อมต่อกับ Google Apps Script API
- ✅ UI/UX ภาษาไทยที่สวยงาม
- ✅ Responsive Design
- ✅ ไม่ต้องติดตั้ง dependencies (Standalone HTML)

## 📦 Tech Stack

- React 18 (UMD)
- Tailwind CSS (CDN)
- Babel Standalone (In-browser JSX compilation)
- Custom SVG Icons

## 🌐 Live Demo

Deploy บน Vercel: [URL จะอัพเดทหลัง deploy]

## 🛠️ Local Development

เปิดไฟล์ `index.html` ในเบราว์เซอร์:

```bash
# Windows
start index.html

# Mac/Linux
open index.html
```

## 📝 การใช้งาน

1. กรอก Booking Number (6 ตัวอักษร + 6 ตัวเลข)
2. กรอกข้อมูลผู้ติดต่อและบริษัท
3. กรอกข้อมูลเรือและเที่ยวเรือ
4. เลือกวันและเวลาที่ต้องการลากตู้เปล่า
5. กดปุ่ม "ตรวจสอบข้อมูล"

## 🔗 API Integration

แอปพลิเคชันเชื่อมต่อกับ Google Apps Script API:
- Endpoint: `https://script.google.com/macros/s/[YOUR_SCRIPT_ID]/exec`
- Method: POST
- Content-Type: text/plain

## 📄 License

MIT License

## 👨‍💻 Author

Created with ❤️ for shipping logistics
