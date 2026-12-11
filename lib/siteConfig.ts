// 📍 ที่อยู่ไฟล์: lib/siteConfig.ts
// แหล่งเดียวของชื่อแบรนด์และโดเมน — ทุกจุดต้องดึงค่าจากที่นี่

export const siteConfig = {
  name: 'Sixnine',
  nameUpper: 'SIXNINE',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://sixnine.dev').replace(/\/+$/, ''),
  title: {
    default: "Sixnine — Kritsada's Portfolio",
    template: '%s | Sixnine',
  },
  description: "Kritsada's Portfolio",
  locales: ['th', 'en'] as const,
  defaultLocale: 'th' as const,
  ogLocales: { th: 'th_TH', en: 'en_US' } as Record<string, string>,
  person: {
    name: 'Kritsada Khunon',
    nameTh: 'กฤษฎา ขุนอ่อน',
    nickname: 'Park',
    nicknameTh: 'ปาร์ค',
    // รูปแบบแสดงผล: "Kritsada Khunon (Park)" / "กฤษฎา ขุนอ่อน (ปาร์ค)"
    display: { en: 'Kritsada Khunon (Park)', th: 'กฤษฎา ขุนอ่อน (ปาร์ค)' },
    // [รอยืนยัน: jobTitle] ค่าชั่วคราวจากหัวข้อไทม์ไลน์แถวแรก รอเจ้าของยืนยัน
    jobTitle: { en: 'Creative Technologist Team Lead', th: 'ครีเอทีฟเทคโนโลจิสต์ หัวหน้าทีม' },
    // [รอยืนยัน: jobTitle] ชื่อตำแหน่งแบบสั้น ใช้ใน <title>/OG ให้ตรงกับ jobTitle ด้านบนเมื่อเจ้าของยืนยัน
    roleShort: { en: 'Creative Technologist', th: 'Creative Technologist' },
    image: '/images/profile-kritsada.webp',
    imageAlt: {
      en: 'Portrait of Kritsada Khunon (Park) wearing round black-framed glasses and a black blazer over a white shirt, one hand raised to the temple',
      th: 'ภาพถ่ายบุคคลของกฤษฎา ขุนอ่อน (ปาร์ค) สวมแว่นกรอบกลมสีดำและสูทสีดำทับเสื้อเชิ้ตสีขาว ยกมือข้างหนึ่งแตะที่ขมับ',
    },
  },
  contact: {
    email: 'kk.papark@gmail.com',
    phoneDisplay: '080-060-6884',
    phoneRaw: '+66800606884',
  },
  social: {
    github: 'https://github.com/D34thZ',
    facebook: 'https://www.facebook.com/k.khunon',
    instagram: 'https://www.instagram.com/krishkhunon',
    tiktok: 'https://www.tiktok.com/@sixnine.dev',
    // LINE และ WhatsApp เป็นบัญชีส่วนตัว: แสดงเป็นไอคอนในหน้า Contact เท่านั้น ห้ามใส่ใน JSON-LD sameAs และ llms.txt
    line: 'https://line.me/ti/p/whgj96JBlW',
    whatsapp: 'https://wa.me/66800606884',
  },
  // ไฟล์ CV: ปุ่มดาวน์โหลดจะแสดงก็ต่อเมื่อมีไฟล์นี้ตอน build (ไม่มีลิงก์ 404)
  cv: { href: '/cv/Kritsada-Khunon-CV.pdf', file: 'public/cv/Kritsada-Khunon-CV.pdf' },
  themeStorageKey: 'sixnine-dev-theme',
  // key เดิมก่อน rebrand ใช้สำหรับย้ายค่า theme ของผู้ใช้เดิมเท่านั้น
  legacyThemeStorageKey: 'sixday-dev-theme',
};

export type SiteLocale = (typeof siteConfig.locales)[number];
