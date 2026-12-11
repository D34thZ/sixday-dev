// 📍 data/expertise.ts
// แหล่งข้อมูลเดียวของส่วน Expertise และตัวเลขปีประสบการณ์ — ห้ามพิมพ์ตัวเลขปีซ้ำในข้อความอื่น
// ค่าในตัวแปร years เป็น placeholder จนกว่าเจ้าของจะยืนยัน (ใส่ทั้งตัวเลขและหน่วย เช่น th: '10+ ปี', en: '10+ years')
// ถ้ายังเป็น placeholder จะซ่อนเฉพาะตัวเลข และข้อความรอบ ๆ ยังอ่านเป็นประโยคได้ (ไม่แสดง "[รอยืนยัน…]" บนหน้าเว็บ)

import type { Localized } from '../lib/i18n';
import { isPlaceholder } from '../lib/placeholder';

export const years = {
  webFullStack: {
    th: '[รอยืนยัน: จำนวนปี Web & Full-stack Development]',
    en: '[รอยืนยัน: จำนวนปี Web & Full-stack Development]',
  },
  uiuxDesign: {
    th: '[รอยืนยัน: จำนวนปี UI/UX & Graphic Design]',
    en: '[รอยืนยัน: จำนวนปี UI/UX & Graphic Design]',
  },
  digitalData: {
    th: '[รอยืนยัน: จำนวนปี Digital Strategy & Data]',
    en: '[รอยืนยัน: จำนวนปี Digital Strategy & Data]',
  },
} satisfies Record<string, Localized>;

// ค่าปีที่ใช้ได้จริง (ว่าง = ยังไม่ยืนยัน)
const y = (v: Localized): Localized<string> => ({
  th: isPlaceholder(v.th) ? '' : v.th,
  en: isPlaceholder(v.en) ? '' : v.en,
});
const web = y(years.webFullStack);
const design = y(years.uiuxDesign);
const digital = y(years.digitalData);

export type ExpertiseIconKey = 'code' | 'design' | 'strategy';

export interface ExpertiseCard {
  iconKey: ExpertiseIconKey;
  title: Localized;
  sub: Localized;
  desc: Localized;
}

export const expertise: { title: Localized; subtitle: Localized; cards: ExpertiseCard[] } = {
  title: { th: 'ความเชี่ยวชาญของผม', en: 'My Expertise' },
  subtitle: {
    th: 'ความสามารถของผมไม่ได้จำกัดอยู่แค่การเขียนโค้ด แต่คือการผสมผสานการพัฒนาเชิงกลยุทธ์เข้ากับประสบการณ์ด้านการออกแบบกว่าทศวรรษ เพื่อสร้างโซลูชันที่ไม่เพียงแค่ทำงานได้ แต่ยังสวยงามและตอบโจทย์ทางธุรกิจอีกด้วย',
    en: "My capabilities aren't just limited to code. I combine strategic development with over a decade of design experience to build solutions that are not only functional, but also beautiful and business-driven.",
  },
  cards: [
    {
      iconKey: 'code',
      title: { th: 'การพัฒนาเว็บและ Full-Stack', en: 'Web & Full-Stack Development' },
      sub: {
        th: web.th ? `ประสบการณ์ ${web.th} · WordPress → React / Next.js` : 'WordPress → React / Next.js',
        en: web.en ? `${web.en} of experience · WordPress → React / Next.js` : 'WordPress → React / Next.js',
      },
      desc: {
        th: 'สร้างเว็บแอปพลิเคชันสมัยใหม่ประสิทธิภาพสูง ตั้งแต่เว็บไซต์ WordPress ไปจนถึง React และ Next.js มีประสบการณ์ลึกซึ้งกับ JavaScript, TypeScript, React, Next.js และการเชื่อมต่อบริการ Backend อย่าง Firebase, Supabase และ PostgreSQL',
        en: 'Building modern, high-performance web applications, from WordPress sites to React and Next.js. Deep experience with JavaScript, TypeScript, React, Next.js, and integrating backend services like Firebase, Supabase, and PostgreSQL.',
      },
    },
    {
      iconKey: 'design',
      title: { th: 'การออกแบบ UI/UX และกราฟิก', en: 'UI/UX & Graphic Design' },
      sub: {
        th: design.th ? `ประสบการณ์ ${design.th}` : 'แบรนด์ อัตลักษณ์ และอินเทอร์เฟซ',
        en: design.en ? `${design.en} of Experience` : 'Branding, visual identity & interfaces',
      },
      desc: {
        th: 'มองปัญหาด้วยสายตาของดีไซเนอร์ แก้ปัญหาด้วยสมองของนักพัฒนา ประสบการณ์กว่าทศวรรษในการสร้างแบรนด์, อัตลักษณ์องค์กร (Branding) และการออกแบบ User Interface (UI/UX) ที่สวยงามและใช้งานง่าย',
        en: "A designer's eye with a developer's mind. Over a decade of professional experience in branding, visual identity, and creating intuitive, beautiful user interfaces (UI/UX).",
      },
    },
    {
      iconKey: 'strategy',
      title: { th: 'กลยุทธ์ดิจิทัล & ข้อมูล', en: 'Digital Strategy & Data' },
      sub: { th: 'โซลูชันที่ขับเคลื่อนด้วยธุรกิจ', en: 'Business-Driven Solutions' },
      desc: {
        th: `การสร้างซอฟต์แวร์ไม่ใช่แค่การเขียนโค้ด แต่คือการแก้ปัญหาทางธุรกิจในโลกแห่งความเป็นจริง ประสบการณ์${digital.th ? ' ' + digital.th : ''}ด้านการตลาดดิจิทัล, การวิเคราะห์ข้อมูล และการพัฒนาโซลูชันที่สร้างผลลัพธ์ที่วัดผลได้จริง`,
        en: `Building software is not just about code; it's about solving real-world business problems. ${digital.en ? digital.en + ' of experience' : 'Experience'} in digital marketing, data analysis, and developing solutions that deliver measurable results.`,
      },
    },
  ],
};

// ย่อหน้าแนะนำส่วน Work — ตัวเลขปีดึงจาก years ด้านบน ถ้ายังไม่ยืนยันจะใช้ประโยคกลางที่ไม่มีตัวเลข
const workExperienceTh = design.th && web.th ? `ด้านดีไซน์ ${design.th} และวิศวกรรม Full-Stack ${web.th}` : 'ด้านดีไซน์และวิศวกรรม Full-Stack';
const workExperienceEn = design.en && web.en ? `${design.en} in design and ${web.en} in full-stack engineering` : 'experience in design and full-stack engineering';

export const workDescription: Localized = {
  th: `ในขณะที่คนอื่นสร้าง 'แอป', ผมสร้าง 'ประสบการณ์' ในขณะที่พวกเขาสนใจ 'ฟีเจอร์', ผมสนใจ 'ผลลัพธ์' ในฐานะ Creative Technologist ที่มีประสบการณ์${workExperienceTh} ผมบริหารจัดการกระบวนการทั้งหมดตั้งแต่เม็ดพิกเซลไปจนถึงการใช้งานจริง เพื่อให้มั่นใจว่าทุกโซลูชันไม่ใช่แค่สำเร็จในเชิงเทคนิค แต่ยังสำเร็จในเชิงกลยุทธ์ด้วย`,
  en: `While others build apps, I build experiences. Where they focus on features, I focus on results. As a Creative Technologist with ${workExperienceEn}, I manage the entire process from pixel to production—ensuring every solution is not only a technical success but a strategic one.`,
};

// หัวข้อความเชี่ยวชาญสำหรับ JSON-LD (knowsAbout) — ทุกคำต้องปรากฏในหน้าเว็บของภาษานั้น
export const knowsAbout: Localized<string[]> = {
  en: [
    'Web development',
    'Full-stack development',
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Firebase',
    'Supabase',
    'PostgreSQL',
    'WordPress',
    'UI/UX design',
    'Branding',
    'Digital marketing',
    'Data analysis',
  ],
  th: [
    'การพัฒนาเว็บ',
    'Full-Stack',
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Firebase',
    'Supabase',
    'PostgreSQL',
    'WordPress',
    'UI/UX',
    'การสร้างแบรนด์',
    'การตลาดดิจิทัล',
    'การวิเคราะห์ข้อมูล',
  ],
};
