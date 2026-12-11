// 📍 data/faq.ts
// FAQ (แสดงบนหน้าแรก + FAQPage JSON-LD) — ข้อความที่แสดงกับใน JSON-LD ต้องเป็นข้อความเดียวกันทุกคำ
// คำตอบที่ยังเป็น placeholder ([รอยืนยัน: …]) จะไม่ถูกใส่ใน JSON-LD จนกว่าเจ้าของจะเติมข้อมูล

import type { Locale, Localized } from '../lib/i18n';
import { siteConfig } from '../lib/siteConfig';
import { currentOrganizations, timeline } from './experience';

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
      th: '[รอยืนยัน: รับงานแบบ remote ได้หรือไม่ และเงื่อนไข]',
      en: '[รอยืนยัน: whether remote work is possible, and under what conditions]',
    },
  },
  {
    id: 'timeline-price',
    q: { th: 'ใช้เวลาและราคาเท่าไร', en: 'How long does a project take and what does it cost?' },
    a: {
      th: '[รอยืนยัน: ระยะเวลาและช่วงราคาโดยประมาณ]',
      en: '[รอยืนยัน: typical timeline and price range]',
    },
  },
];

export const hasPlaceholder = (text: string) => text.includes('[รอยืนยัน');

export function resolveFaq(locale: Locale) {
  return faqItems.map((f) => ({ id: f.id, q: f.q[locale], a: f.a[locale] }));
}

/** รายการที่ใส่ใน FAQPage JSON-LD ได้ (ตัดคำตอบที่ยังเป็น placeholder) */
export function faqForSchema(locale: Locale) {
  return resolveFaq(locale).filter((f) => !hasPlaceholder(f.a));
}
