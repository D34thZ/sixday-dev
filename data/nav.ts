// 📍 data/nav.ts
// เมนูหลัก: ข้อความที่เห็นเป็นคำอังกฤษแบบโค้ด (</home>) ทั้งสองภาษา
// หน้า /th: aria-label = "<คำที่เห็น> (<คำไทย>)" เพื่อให้ accessible name ครอบคลุมข้อความที่เห็น (WCAG 2.5.3)
// หน้า /en: ไม่ใส่ aria-label ใช้ข้อความที่เห็น

import type { Localized } from '../lib/i18n';

export type NavId = 'home' | 'expertise' | 'work' | 'journey' | 'contact';

export interface NavItem {
  id: NavId; // ตรงกับ id ของ section บนหน้าแรก
  label: string; // ข้อความที่เห็น (เหมือนกันทั้งสองภาษา)
  thGloss: string; // คำไทยสำหรับ aria-label บนหน้า /th
}

export const navItems: NavItem[] = [
  { id: 'home', label: 'home', thGloss: 'หน้าหลัก' },
  { id: 'expertise', label: 'expertise', thGloss: 'ความเชี่ยวชาญ' },
  { id: 'work', label: 'work', thGloss: 'ผลงาน' },
  { id: 'journey', label: 'journey', thGloss: 'เส้นทาง' },
  { id: 'contact', label: 'contact', thGloss: 'ติดต่อ' },
];

export const navLabels = {
  mainNav: { th: 'เมนูหลัก', en: 'Main menu' },
  menuToggle: { th: 'เปิด/ปิดเมนู', en: 'Toggle menu' },
  themeToggle: { th: 'สลับธีมสว่าง/มืด', en: 'Toggle light/dark theme' },
  languageNav: { th: 'เลือกภาษา', en: 'Language' },
  langTh: { th: 'ภาษาไทย', en: 'Thai' },
  langEn: { th: 'ภาษาอังกฤษ', en: 'English' },
} satisfies Record<string, Localized>;
