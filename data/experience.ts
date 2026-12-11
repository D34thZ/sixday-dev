// 📍 data/experience.ts
// ไทม์ไลน์ (เรียงจากใหม่ไปเก่า) — แหล่งข้อมูลเดียวของหน้าเว็บ, JSON-LD (worksFor) และ llms.txt
// ปีของแถวเก่า (2015–2019) เป็นปีโดยประมาณ แสดงเฉพาะปี ไม่ใส่เดือน

import type { Locale, Localized } from '../lib/i18n';

type YearMonth = { y: number; m?: number };
type Period = { start: YearMonth; end: YearMonth | 'present' };

export interface Place {
  id: string;
  org: Localized;
  role?: Localized;
  period?: Period;
  domain?: string; // ตรวจแล้วว่าเข้าถึงได้และตรงกับบริษัท
  location?: Localized; // ใส่เฉพาะที่ตรวจแล้วเท่านั้น
  description?: Localized;
  note?: Localized;
  logo?: string; // ไม่มี = แสดง fallback ตัวอักษรย่อ
}

export interface TimelineEntry {
  id: string;
  title: Localized;
  period: Period;
  places: Place[];
}

export const timeline: TimelineEntry[] = [
  {
    id: 'creative-technologist',
    title: { en: 'Creative Technologist Team Lead', th: 'ครีเอทีฟเทคโนโลจิสต์ หัวหน้าทีม' },
    period: { start: { y: 2023 }, end: 'present' },
    places: [
      {
        id: 'tb-infinity',
        org: {
          en: 'TB Infinity Thailand Co., Ltd. (ZEAL PROTECH)',
          th: 'บริษัท ทีบี อินฟินนิตี้ จำกัด (ZEAL PROTECH)',
        },
        role: { en: 'Senior Full-Stack Developer', th: 'นักพัฒนา Full-Stack อาวุโส' },
        period: { start: { y: 2023 }, end: 'present' },
        domain: 'zealprotech.com',
        logo: '/images/logos/logo-tbi.webp',
      },
      {
        id: 'ud-auto-glass',
        org: { en: 'UD Auto Glass', th: 'บริษัท อุดรกระจกรถยนต์ จำกัด' },
        role: { en: 'Digital Marketing', th: 'การตลาดดิจิทัล' },
        period: { start: { y: 2023, m: 5 }, end: 'present' },
        domain: 'udautoglass.com',
        logo: '/images/logos/logo-udg.webp',
      },
      {
        id: 'uda',
        org: {
          en: 'Ultimate Desire Auto Glass Co., Ltd. (UDA)',
          th: 'บริษัท อัลทิเมท ดีไซร์ ออโต้กลาส จำกัด (UDA)',
        },
        role: { en: 'Digital Marketing', th: 'การตลาดดิจิทัล' },
        period: { start: { y: 2023, m: 5 }, end: 'present' },
        domain: 'uda.co.th',
        logo: '/images/logos/logo-uda.webp',
      },
      {
        id: 'elix',
        org: {
          en: 'Elix Corp Co., Ltd. (ELIX Thailand)',
          th: 'บริษัท อิลิกซ์ คอร์ป จำกัด (ELIX Thailand)',
        },
        role: { en: 'Digital Marketing Manager', th: 'ผู้จัดการการตลาดดิจิทัล' },
        period: { start: { y: 2026, m: 1 }, end: 'present' },
        domain: 'elixthailand.com',
      },
    ],
  },
  {
    id: 'freelance',
    title: {
      en: 'Freelance: Digital Marketing, Motion Graphic & Video Editing',
      th: 'ฟรีแลนซ์: การตลาดดิจิทัล, Motion Graphic และตัดต่อวิดีโอ',
    },
    period: { start: { y: 2021 }, end: { y: 2023 } },
    places: [
      {
        id: 'tiaras',
        org: { en: 'Tiaras Thailand', th: 'Tiaras Thailand' },
        role: { en: 'Digital Marketing', th: 'การตลาดดิจิทัล' },
        period: { start: { y: 2021, m: 5 }, end: { y: 2022, m: 12 } },
      },
      {
        id: 'b-vana',
        org: { en: 'B-vana Thailand', th: 'B-vana Thailand' },
        role: { en: 'Motion Graphic Designer', th: 'นักออกแบบ Motion Graphic' },
        period: { start: { y: 2021, m: 5 }, end: { y: 2022, m: 12 } },
      },
      {
        id: 't-auto-shop',
        org: { en: 'T auto shop (Chiang Mai)', th: 'T auto shop (เชียงใหม่)' },
        role: { en: 'Video Editor', th: 'ตัดต่อวิดีโอ' },
        period: { start: { y: 2022, m: 8 }, end: { y: 2023, m: 12 } },
      },
    ],
  },
  {
    id: 'clinics',
    title: { en: 'Graphic Designer / Production', th: 'นักออกแบบกราฟิก / โปรดักชัน' },
    period: { start: { y: 2019 }, end: { y: 2022 } },
    places: [
      {
        id: 'tita-clinic',
        // [รอยืนยัน: ชื่ออังกฤษ] ใช้ชื่อไทยในหน้า /en ไปก่อน
        org: { en: 'ทิตาคลินิก เวชกรรม', th: 'ทิตาคลินิก เวชกรรม' },
        period: { start: { y: 2019, m: 6 }, end: { y: 2022, m: 12 } },
        description: {
          en: 'Graphic design, content production, ad campaigns and WordPress website maintenance.',
          th: 'ออกแบบกราฟิก ผลิตคอนเทนต์ ยิงโฆษณา และดูแลเว็บไซต์ WordPress',
        },
      },
      {
        id: 'roma-clinic',
        // [รอยืนยัน: ชื่ออังกฤษ] ใช้ชื่อไทยในหน้า /en ไปก่อน
        org: { en: 'โรมาคลินิก เวชกรรม', th: 'โรมาคลินิก เวชกรรม' },
        period: { start: { y: 2019, m: 6 }, end: { y: 2022, m: 12 } },
        description: {
          en: 'Graphic design, content production, ad campaigns and WordPress website maintenance.',
          th: 'ออกแบบกราฟิก ผลิตคอนเทนต์ ยิงโฆษณา และดูแลเว็บไซต์ WordPress',
        },
        domain: 'romaclinic.co',
        location: { en: 'Udon Thani, Thailand', th: 'อุดรธานี, ประเทศไทย' },
        logo: '/images/logos/logo-roma.webp',
      },
    ],
  },
  {
    id: 'jood3jood',
    title: { en: 'Graphic Designer', th: 'นักออกแบบกราฟิก' },
    period: { start: { y: 2016 }, end: { y: 2019 } },
    places: [
      {
        id: 'jood3jood',
        // [รอยืนยัน: ชื่ออังกฤษ] ใช้ชื่อไทยในหน้า /en ไปก่อน
        org: { en: 'จุด3จุด', th: 'จุด3จุด' },
        logo: '/images/logos/logo-jood3jood.webp',
      },
    ],
  },
  {
    id: 'nat-group',
    title: { en: 'Graphic Designer', th: 'นักออกแบบกราฟิก' },
    period: { start: { y: 2015 }, end: { y: 2016 } },
    places: [
      {
        id: 'nat-group',
        org: { en: 'Nat Group', th: 'ณัฐกรุ๊ป' },
        note: {
          en: 'Honda BigWing, Nat Bavarian BMW Motorrad',
          th: 'Honda BigWing, Nat Bavarian BMW Motorrad',
        },
        // ไม่มีโลโก้ที่ตรง (logo-nat.jpg เป็นโลโก้ BMW ของ Nat Bavarian Motor) → ใช้ fallback
      },
    ],
  },
];

// ---------- การแปลงเป็นข้อมูลพร้อมแสดงผล (serializable ส่งเข้า client component ได้) ----------

const MONTHS: Localized<string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  th: ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'],
};
const PRESENT: Localized = { en: 'Present', th: 'ปัจจุบัน' };

export interface TimePart {
  text: string;
  /** ISO dateTime (YYYY-MM) — มีเฉพาะที่ระบุเดือนชัดเจน */
  iso?: string;
}
export interface ResolvedPeriod {
  start: TimePart;
  end: TimePart;
}

function part(ym: YearMonth, locale: Locale): TimePart {
  if (ym.m) {
    return {
      text: `${MONTHS[locale][ym.m - 1]} ${ym.y}`,
      iso: `${ym.y}-${String(ym.m).padStart(2, '0')}`,
    };
  }
  return { text: String(ym.y) };
}

export function resolvePeriod(period: Period, locale: Locale): ResolvedPeriod {
  return {
    start: part(period.start, locale),
    end: period.end === 'present' ? { text: PRESENT[locale] } : part(period.end, locale),
  };
}

export interface ResolvedPlace {
  id: string;
  org: string;
  role?: string;
  period?: ResolvedPeriod;
  domain?: string;
  location?: string;
  description?: string;
  note?: string;
  logo?: string;
}
export interface ResolvedEntry {
  id: string;
  title: string;
  period: ResolvedPeriod;
  places: ResolvedPlace[];
}

export function resolveTimeline(locale: Locale): ResolvedEntry[] {
  return timeline.map((e) => ({
    id: e.id,
    title: e.title[locale],
    period: resolvePeriod(e.period, locale),
    places: e.places.map((p) => ({
      id: p.id,
      org: p.org[locale],
      role: p.role?.[locale],
      period: p.period && resolvePeriod(p.period, locale),
      domain: p.domain,
      location: p.location?.[locale],
      description: p.description?.[locale],
      note: p.note?.[locale],
      logo: p.logo,
    })),
  }));
}

/** บริษัทที่ทำอยู่ปัจจุบัน (แถวที่ 1) — ใช้ใน JSON-LD worksFor */
export const currentOrganizations = timeline[0].places;
