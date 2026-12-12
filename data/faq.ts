// 📍 data/faq.ts
// FAQ (แสดงบนหน้าแรก + FAQPage JSON-LD) — ข้อความที่แสดงกับใน JSON-LD ต้องเป็นข้อความเดียวกันทุกคำ
// คำตอบที่ยังเป็น placeholder ([รอยืนยัน: …]) จะถูกซ่อนทั้งบนหน้าเว็บและใน JSON-LD จนกว่าเจ้าของจะเติมข้อมูล

import type { Locale, Localized } from '../lib/i18n';
import { siteConfig } from '../lib/siteConfig';
import { currentOrganizations, timeline } from './experience';
import { isPlaceholder } from '../lib/placeholder';

const currentOrgs = (locale: Locale) => currentOrganizations.map((p) => p.org[locale]).join(', ');

export interface FaqItem {
  id: string;
  q: Localized;
  a: Localized;
}

export const faqItems: FaqItem[] = [
  {
    id: 'services',
    q: { th: 'รับงานแบบไหนบ้าง', en: 'What kind of work do you take on?' },
    a: {
      th: 'การพัฒนาเว็บและ Full-Stack (ตั้งแต่เว็บไซต์ WordPress ไปจนถึงแอปพลิเคชัน React และ Next.js) การออกแบบ UI/UX และกราฟิก รวมถึงงานกลยุทธ์ดิจิทัลและข้อมูล',
      en: 'Web and full-stack development (from WordPress sites to React and Next.js applications), UI/UX and graphic design, and digital strategy and data work.',
    },
  },
  {
    id: 'tech',
    q: { th: 'ใช้เทคโนโลยีอะไรบ้าง', en: 'Which technologies do you use?' },
    a: {
      th: 'JavaScript, TypeScript, React และ Next.js ฝั่งหน้าเว็บ ร่วมกับบริการ Backend อย่าง Firebase, Supabase และ PostgreSQL ใช้ Vercel ในการ deploy และใช้ WordPress สำหรับเว็บไซต์เนื้อหา',
      en: 'JavaScript, TypeScript, React and Next.js on the front end, with backend services such as Firebase, Supabase and PostgreSQL, deployed on Vercel, plus WordPress for content websites.',
    },
  },
  {
    id: 'now',
    q: { th: 'ตอนนี้ทำงานอะไรอยู่', en: 'What are you working on now?' },
    a: {
      th: `ดำรงตำแหน่ง ${timeline[0].title.th} ร่วมงานกับ ${currentOrgs('th')}`,
      en: `I am ${timeline[0].title.en}, working with ${currentOrgs('en')}.`,
    },
  },
  {
    id: 'contact',
    q: { th: 'ติดต่ออย่างไร', en: 'How can I get in touch?' },
    a: {
      th: `ส่งอีเมลที่ ${siteConfig.contact.email} หรือใช้ช่องทางโซเชียลในส่วนติดต่อด้านล่าง`,
      en: `Email ${siteConfig.contact.email} or use the social links in the contact section below.`,
    },
  },
  {
    id: 'remote',
    q: { th: 'ทำงานแบบ remote ได้ไหม', en: 'Can you work remotely?' },
    a: {
      // source: owner, 2026-12-12
      th: 'รับงานแบบ remote ได้ ประชุม สรุปงาน และอัปเดตความคืบหน้าทางออนไลน์ตลอดโปรเจกต์',
      en: 'Yes, I work remotely, with meetings, briefs and progress updates handled online throughout the project.',
    },
  },
  {
    id: 'timeline-price',
    q: { th: 'ใช้เวลาและราคาเท่าไร', en: 'How long does a project take and what does it cost?' },
    a: {
      // source: owner, 2026-12-12 — บรรทัดที่ขึ้นต้นด้วย "• " แสดงเป็นรายการ (FaqSection) ข้อความใน JSON-LD เป็นข้อความเดียวกัน
      th: 'ขึ้นอยู่กับขอบเขตงาน ตัวอย่างโดยประมาณ:\n• Landing page 15,000–40,000 บาท (1–2 สัปดาห์)\n• เว็บไซต์องค์กรหรือแบรนด์ 40,000–120,000 บาท (3–6 สัปดาห์)\n• เว็บแอปหรือระบบเฉพาะ เช่น ระบบรับประกันหรือระบบจองคิว เริ่มต้น 100,000 บาท (6–12 สัปดาห์)\nราคายังไม่รวมค่าโดเมนและโฮสติ้ง ประเมินราคาจริงให้หลังคุยรายละเอียดงาน',
      en: "It depends on scope. Rough guide:\n• Landing page THB 15,000–40,000 (1–2 weeks)\n• Company or brand website THB 40,000–120,000 (3–6 weeks)\n• Web app or custom system such as a warranty or booking system from THB 100,000 (6–12 weeks)\nDomain and hosting are not included. I'll give a firm quote after we discuss the details.",
    },
  },
];

/** รายการ FAQ ที่มีคำตอบจริง (ซ่อนข้อที่ยังเป็น placeholder) — ใช้ทั้งหน้าเว็บและ FAQPage JSON-LD */
export function resolveFaq(locale: Locale) {
  return faqItems
    .map((f) => ({ id: f.id, q: f.q[locale], a: f.a[locale] }))
    .filter((f) => !isPlaceholder(f.a));
}

export const faqForSchema = resolveFaq;
