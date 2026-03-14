# 🚀 คู่มือ Deploy ไป Vercel

## ขั้นตอนที่ 1: เตรียม GitHub Repository

### 1.1 สร้าง Git Repository (ถ้ายังไม่มี)

```bash
cd "C:\Users\chaiyapa.innarong\.gemini\antigravity\scratch\Last pickup empty container"
git init
git add .
git commit -m "Initial commit: Shipping Cut-off Checker"
```

### 1.2 สร้าง Repository บน GitHub

1. ไปที่ https://github.com/new
2. ตั้งชื่อ repository: `shipping-cutoff-checker` (หรือชื่ออื่นที่ต้องการ)
3. เลือก Public หรือ Private
4. **อย่า** เลือก "Initialize with README" (เพราะเรามีแล้ว)
5. คลิก "Create repository"

### 1.3 Push โค้ดขึ้น GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/shipping-cutoff-checker.git
git branch -M main
git push -u origin main
```

## ขั้นตอนที่ 2: Deploy ไป Vercel

### วิธีที่ 1: ผ่าน Vercel Dashboard (แนะนำ)

1. ไปที่ https://vercel.com
2. คลิก "Sign Up" หรือ "Login" (ใช้ GitHub account)
3. คลิก "Add New Project"
4. เลือก repository `shipping-cutoff-checker`
5. คลิก "Import"
6. **ไม่ต้องแก้ไขอะไร** (Vercel จะตรวจจับว่าเป็น Static HTML)
7. คลิก "Deploy"
8. รอ 1-2 นาที ✅ เสร็จแล้ว!

### วิธีที่ 2: ผ่าน Vercel CLI

```bash
# ติดตั้ง Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy เป็น Production
vercel --prod
```

## ขั้นตอนที่ 3: ตั้งค่า Custom Domain (ถ้าต้องการ)

1. ไปที่ Vercel Dashboard
2. เลือก Project ของคุณ
3. ไปที่ Settings → Domains
4. เพิ่ม domain ที่ต้องการ
5. ตั้งค่า DNS ตามที่ Vercel แนะนำ

## 📁 โครงสร้างไฟล์ที่พร้อม Deploy

```
Last pickup empty container/
├── index.html              # ไฟล์หลัก (standalone)
├── vercel.json            # Vercel configuration
├── package.json           # Project metadata
├── README.md              # Documentation
├── .gitignore            # Git ignore rules
└── app-standalone.html    # Backup file
```

## ✅ ตรวจสอบก่อน Deploy

- [x] ไฟล์ `index.html` ทำงานได้ในเครื่อง
- [x] ไฟล์ `vercel.json` มีอยู่
- [x] ไฟล์ `.gitignore` มีอยู่
- [x] API URL ถูกต้อง
- [x] ทดสอบแอปพลิเคชันแล้ว

## 🔧 Troubleshooting

### ปัญหา: Deploy แล้วหน้าว่าง
**วิธีแก้**: ตรวจสอบว่า `index.html` อยู่ใน root directory

### ปัญหา: API ไม่ทำงาน
**วิธีแก้**: ตรวจสอบ CORS settings ใน Google Apps Script

### ปัญหา: Icons ไม่แสดง
**วิธีแก้**: ไฟล์ standalone ใช้ inline SVG ควรทำงานได้ทุกที่

## 📞 Support

หากมีปัญหา:
1. ตรวจสอบ Vercel deployment logs
2. ตรวจสอบ Browser console (F12)
3. ทดสอบ API endpoint ด้วย Postman

## 🎉 เสร็จแล้ว!

หลัง deploy สำเร็จ คุณจะได้ URL แบบนี้:
```
https://shipping-cutoff-checker.vercel.app
```

หรือ custom domain ที่คุณตั้งค่า!
