import type { NextConfig } from 'next';

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  // TAG: [Fix-1.3.6] เราได้ "รื้อ" 'withNextIntl' plugin ทิ้งทั้งหมด
  // เพราะเราได้เปลี่ยนไปใช้วิธี Manual Load ใน 'layout.tsx' แล้ว (ใน Fix 1.5.6)
  // นี่คือ Config "สะอาด" ของ Next.js 15
  // มันจะใช้ Webpack โดยอัตโนมัติ (ตามที่เราต้องการ)
  experimental: {
    // ว่างไว้
  },
  images: {
    // ลดการใช้โควตา Image Optimization ของ Vercel (แผน Hobby): ใช้ WebP อย่างเดียว, จำกัดจำนวนความกว้าง,
    // แคชนาน 1 ปี (ชื่อไฟล์ภาพคงที่) และใช้ unoptimized กับโลโก้เล็กที่ย่อไว้แล้ว
    formats: ['image/webp'],
    deviceSizes: [480, 768, 1080, 1440],
    imageSizes: [128, 256],
    minimumCacheTTL: 31536000,
  },
};

// TAG: [Fix-1.3.6] ส่งออก 'nextConfig' แบบ "สะอาด"
// โดย "ไม่มี" การห่อหุ้มด้วย 'intlPlugin(nextConfig)' อีกต่อไป
export default nextConfig;