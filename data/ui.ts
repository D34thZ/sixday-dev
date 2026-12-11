// 📍 data/ui.ts
// ข้อความ UI ที่ใช้ซ้ำหลายหน้า (ต้องมีทั้ง th และ en)

import type { Localized } from '../lib/i18n';

export const caseStudyLabels = {
  breadcrumbLabel: { th: 'เส้นทางนำทาง', en: 'Breadcrumb' },
  home: { th: 'หน้าหลัก', en: 'Home' },
  work: { th: 'ผลงาน', en: 'Work' },
  problem: { th: 'โจทย์/ปัญหา', en: 'The Challenge' },
  role: { th: 'บทบาทของผม', en: 'My Role' },
  whatIDid: { th: 'สิ่งที่ทำ', en: 'What I Did' },
  tech: { th: 'เทคโนโลยี', en: 'Technology' },
  results: { th: 'ผลลัพธ์', en: 'Results' },
  links: { th: 'ลิงก์', en: 'Links' },
  liveSite: { th: 'เยี่ยมชมเว็บไซต์จริง', en: 'Visit the live site' },
  repo: { th: 'ดูโปรเจกต์บน GitHub', en: 'View the project on GitHub' },
  opensNewTab: { th: '(เปิดในแท็บใหม่)', en: '(opens in a new tab)' },
  moreWork: { th: 'ผลงานอื่น', en: 'More work' },
} satisfies Record<string, Localized>;

export const footerLabels = {
  rights: { th: 'สงวนลิขสิทธิ์', en: 'All Rights Reserved.' },
} satisfies Record<string, Localized>;

export const faqLabels = {
  title: { th: 'คำถามที่พบบ่อย', en: 'Frequently Asked Questions' },
} satisfies Record<string, Localized>;

export const cvLabels = {
  label: { th: 'ดาวน์โหลด CV', en: 'Download CV' },
  aria: { th: 'ดาวน์โหลด CV (ไฟล์ PDF)', en: 'Download CV (PDF file)' },
} satisfies Record<string, Localized>;
