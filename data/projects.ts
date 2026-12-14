// 📍 data/projects.ts
// แหล่งข้อมูลเดียวของผลงาน — ใช้ทั้งการ์ดหน้าแรก, หน้า case study, JSON-LD, sitemap และ llms.txt
// ข้อความทุกช่องต้องมีทั้ง th และ en (Localized) — เนื้อหาเขียนจากข้อมูลที่ได้รับและสิ่งที่เห็นจริงบนเว็บ/ภาพเท่านั้น
// ส่วนที่ไม่ทราบใช้ tbc() เป็น placeholder ห้ามเดา

import type { Locale, Localized } from '../lib/i18n';

export type CategoryKey = 'fullStack' | 'uiUx' | 'data';

/** placeholder รูปแบบ [รอยืนยัน: …] — ค้นหาได้ด้วย grep (หน้าเว็บ/JSON-LD/OG/llms.txt จะซ่อนหัวข้อที่ยังเป็น placeholder: lib/placeholder.ts) */
const tbc = (th: string, en: string): Localized => ({ th: `[รอยืนยัน: ${th}]`, en: `[รอยืนยัน: ${en}]` });
const num = (th: string, en: string): Localized => ({ th: `[ตัวเลข: ${th}]`, en: `[ตัวเลข: ${en}]` });

export interface Project {
  slug: string;
  featured: boolean;
  order: number;
  /** ชื่อสั้น (ชื่อแบรนด์/โปรเจกต์) ใช้บนการ์ด */
  name: string;
  /** ชนิดผลงานแบบสั้น ใช้ใน <title> */
  seoKind: Localized;
  /** true = ระบบ/แอป (SoftwareApplication) false = เว็บไซต์/งานออกแบบ (CreativeWork) */
  isApp: boolean;
  title: Localized;
  summary: Localized;
  problem: Localized;
  role: Localized;
  whatIDid: Localized[];
  tech: string[];
  results: Localized[];
  liveUrl?: string;
  repoUrl?: string; // ลิงก์ github.com/sixday-dev/... ของผลงานเดิม — ห้ามแก้ (งานค้างรอเปลี่ยนชื่อ org)
  image: string;
  /** ขนาดจริงของไฟล์ภาพ (กัน CLS ใน next/image) */
  imageSize: { width: number; height: number };
  imageAlt: Localized;
  categoryKey: CategoryKey;
  year?: string;
}

export const projects: Project[] = [
  // ---------------- ผลงานเด่น (featured): ELIX Warranty, ZEAL Warranty, ELIX Thailand ----------------
  {
    slug: 'elix-warranty',
    featured: true,
    order: 1,
    name: 'ELIX Warranty',
    seoKind: { th: 'ระบบประกันฟิล์ม', en: 'Film Warranty System' },
    isApp: true,
    title: {
      th: 'ELIX Warranty – ระบบลงทะเบียนและตรวจสอบประกันฟิล์มออนไลน์',
      en: 'ELIX Warranty – Online Warranty Registration & Verification for Window Film',
    },
    // source: owner, 2026-12-12
    summary: {
      th: 'ระบบรับประกันฟิล์มออนไลน์ของแบรนด์ ELIX ตรวจสอบได้ด้วย QR Code หรือเข้าสู่ระบบด้วย LINE ต่อยอดจากบทเรียนของ ZEAL Warranty',
      en: "ELIX's online film-warranty system, checkable by QR code or LINE login, built on lessons from ZEAL Warranty.",
    },
    // summary: จากเจ้าของ (source: owner, 2026-12-12) · problem / role / results: จากเจ้าของ (source: owner, 2026-12-11)
    // whatIDid / imageAlt: เขียนจากเว็บจริงและภาพที่แคป (D2) และตรวจกับหน้า /check จริงเมื่อ 2026-12-11
    // source: owner, 2026-12-11
    problem: {
      th: 'ELIX เป็นแบรนด์ใหม่ที่ต้องมีระบบรับประกันออนไลน์พร้อมใช้ตั้งแต่วันแรก จึงนำปัญหาและจุดอ่อนที่พบระหว่างใช้งาน ZEAL Warranty มาแก้ตั้งแต่ขั้นออกแบบ',
      en: 'As a new brand, ELIX needed an online warranty system from day one. The design built in the problems and weak points found while running ZEAL Warranty.',
    },
    // source: owner, 2026-12-11
    role: {
      th: 'ทำคนเดียวทั้งหมด ต่อยอดจากประสบการณ์พัฒนา ZEAL Warranty จึงพัฒนาได้เร็วกว่าเดิม',
      en: 'Solo project. Building on the ZEAL Warranty experience made delivery faster.',
    },
    whatIDid: [
      {
        th: 'หน้าตรวจสอบประกันที่เลือกวิธีตรวจสอบได้ 2 แบบ: QR Code และ LINE',
        en: 'A warranty check page with two verification options: QR code and LINE.',
      },
      {
        th: 'สแกน QR จากสติกเกอร์ที่ติดกระจกหน้ารถ โดยเปิดกล้องจากหน้าเว็บได้โดยตรง',
        en: "Scan the QR sticker on the car's front windshield, opening the camera right from the page.",
      },
      {
        th: 'หรือกรอกรหัสประกันเอง (รูปแบบ ELIX-DM-2605-XXXXXX) แล้วกดตรวจสอบ',
        en: 'Or type the warranty code manually (format ELIX-DM-2605-XXXXXX) and press verify.',
      },
      {
        th: 'ดีไซน์โทนมืดสอดคล้องกับแบรนด์ ELIX Luxury Hi-End Film',
        en: 'A dark visual design consistent with the ELIX Luxury Hi-End Film brand.',
      },
    ],
    tech: ['Next.js', 'Firebase', 'Vercel'],
    // source: owner, 2026-12-11
    results: [
      { th: 'มี Dashboard ภาพรวม ระบบเคลม และหน้าวิเคราะห์ข้อมูลสำหรับทีมงาน', en: 'Overview dashboard, claims management and analytics for the team' },
      { th: 'ใบรับประกันในระบบกว่า 1,200 ใบ (ข้อมูล ธ.ค. 2026)', en: '1,200+ warranties in the system (as of Dec 2026)' },
    ],
    liveUrl: 'https://warranty.elixthailand.com/check',
    image: '/images/work/elix-warranty-desktop.webp',
    imageSize: { width: 1440, height: 900 },
    imageAlt: {
      th: 'หน้าตรวจสอบประกัน ELIX Warranty โทนสีดำ มีข้อความ Verify Your Warranty แท็บสลับ QR Code กับ LINE รูป QR Code ปุ่มเปิดกล้องสแกน และช่องกรอกรหัสประกัน',
      en: 'The dark ELIX Warranty page titled “Verify Your Warranty”, with QR Code and LINE tabs, a QR code, a button to open the camera for scanning, and a field to enter a warranty code.',
    },
    categoryKey: 'fullStack',
  },
  {
    slug: 'zeal-warranty',
    featured: true,
    order: 2,
    name: 'ZEAL Warranty',
    seoKind: { th: 'ระบบประกันและข้อมูล', en: 'Warranty & Data System' },
    isApp: true,
    title: {
      th: 'ZEAL Warranty – ระบบรับประกันและวิเคราะห์ข้อมูล',
      en: 'ZEAL Warranty – Warranty & Data Analytics System',
    },
    // source: owner, 2026-12-12
    summary: {
      th: 'ระบบรับประกันออนไลน์ที่แทนใบรับประกันกระดาษแบบ 3 ส่วน พร้อม Dashboard รวมทุกสาขาและ export Excel ให้ทีม Data',
      en: 'An online warranty system replacing three-part paper forms, with an all-branch dashboard and Excel export for the data team.',
    },
    // summary: จากเจ้าของ (source: owner, 2026-12-12) · problem / role / results: จากเจ้าของ (source: owner, 2026-12-11)
    // whatIDid / imageAlt: เขียนจากเว็บจริงและภาพที่แคป (D2) ไม่ใช่บทบาทที่เจ้าของระบุ — ตรวจว่าตรงกับงานจริง
    // source: owner, 2026-12-11
    problem: {
      th: 'เดิมใช้ใบรับประกันกระดาษแบบฉีก 3 ส่วน ให้บริษัท ลูกค้า และสาขาเก็บคนละส่วน ลูกค้ามักทำหาย สาขาลืมส่งส่วนของบริษัทกลับมา ส่วนข้อมูลที่จดด้วยมือหรือเก็บในระบบปิดก็ดึงออกมาติดตามหรือวิเคราะห์ได้ยาก',
      en: 'Warranties were issued on three-part paper forms, with one copy each for the company, the customer and the branch. Customers often lost theirs, branches forgot to send the company copy back, and handwritten or closed-system records were hard to retrieve for follow-up or analysis.',
    },
    // source: owner, 2026-12-11
    role: {
      th: 'ทำคนเดียวทั้งหมด ตั้งแต่ออกแบบ พัฒนา ทดสอบ จนถึงนำไปใช้งานจริง ใช้เวลาพัฒนา 1 เดือน ทดสอบ 1 เดือน และเริ่มใช้งานจริงที่บางสาขาในเดือนที่ 3',
      en: 'Solo project covering design, development, testing and rollout: one month to build, one month of testing, and a live pilot at selected branches in month three.',
    },
    whatIDid: [
      {
        th: 'แดชบอร์ดที่มีเมนูหน้าหลัก ลงทะเบียนใหม่ และดูข้อมูลลูกค้า',
        en: 'A dashboard with Home, New registration and Customer data menus.',
      },
      {
        th: 'ตัวกรองค้นหาด้วยเบอร์โทรศัพท์ ทะเบียนรถ Warranty ID วันที่ติดตั้ง และสถานะการพิมพ์สติกเกอร์',
        en: 'Search filters for phone number, license plate, Warranty ID, installation date and sticker print status.',
      },
      {
        th: 'พิมพ์สติกเกอร์ QR Code ขนาด 5 × 7.5 ซม. พร้อมหน้ายืนยันข้อมูลก่อนพิมพ์ และดาวน์โหลดไฟล์ .zip',
        en: 'Printing a 5 × 7.5 cm QR code sticker with a confirmation step before printing, and a .zip download.',
      },
      {
        th: 'ติดตามสถานะ “ยังไม่ได้พิมพ์ / พิมพ์แล้ว” ของแต่ละรายการ',
        en: 'Tracking each record’s “not printed / printed” status.',
      },
    ],
    tech: ['Next.js', 'Firebase', 'Vercel'],
    // source: owner, 2026-12-11
    results: [
      { th: 'เปลี่ยนใบรับประกันกระดาษเป็นระบบออนไลน์ ไม่มีปัญหาใบหายหรือเอกสารตกหล่นระหว่างสาขากับบริษัทอีก', en: 'Replaced paper forms with an online system, so warranties are no longer lost between customers, branches and head office' },
      { th: 'ตัดขั้นตอนจดมือ ฉีกแยกเอกสาร และส่งไปบริษัทแม่ ประหยัดทั้งเวลาและต้นทุน', en: 'Removed handwriting, form splitting and shipping to head office, saving time and cost' },
      { th: 'มี Dashboard สรุปข้อมูลรวมทุกสาขาสำหรับผู้บริหาร และ export เป็น Excel ให้ทีม Data วิเคราะห์ต่อ', en: 'Executive dashboard consolidating all branches, plus Excel export for the data team' },
      { th: 'งานรับประกันในระบบกว่า 19,000 รายการ (ข้อมูล ธ.ค. 2026)', en: '19,000+ warranty jobs in the system (as of Dec 2026)' },
    ],
    repoUrl: 'https://github.com/sixday-dev/zeal-warranty-system',
    image: '/images/work/zeal-warranty-desktop.webp',
    imageSize: { width: 1440, height: 672 },
    imageAlt: {
      th: 'ZEAL PROTECH Dashboard มีเมนูด้านซ้ายสีดำ และกล่องยืนยันการพิมพ์สติกเกอร์ QR Code แสดงตัวอย่างสติกเกอร์ 5 × 7.5 ซม. ข้อมูลการพิมพ์ และปุ่มยืนยันและดาวน์โหลด (.zip) ข้อมูลส่วนบุคคลถูกปิดทึบ',
      en: 'The ZEAL PROTECH Dashboard with a dark sidebar and a dialog confirming QR code sticker printing, showing a 5 × 7.5 cm sample sticker, the print details and a confirm-and-download (.zip) button; personal details are blacked out.',
    },
    categoryKey: 'data',
  },
  {
    slug: 'elix-thailand',
    featured: true,
    order: 3,
    name: 'ELIX Thailand',
    seoKind: { th: 'เว็บไซต์แบรนด์', en: 'Brand Website' },
    isApp: false,
    title: {
      th: 'ELIX Thailand – เว็บแบรนด์ฟิล์ม Hi-End',
      en: 'ELIX Thailand – Hi-End Window Film Brand Website',
    },
    // source: owner, 2026-12-12
    summary: {
      th: 'เว็บไซต์เปิดตัวแบรนด์ฟิล์มกรองแสง ELIX ให้ลูกค้าดูรุ่นฟิล์ม รีวิว ราคาโดยประมาณ และรายชื่อตัวแทนจำหน่าย',
      en: 'Launch website for the ELIX window-film brand: film series, reviews, rough pricing and a dealer list.',
    },
    // summary / problem / role: จากเจ้าของ (source: owner, 2026-12-12) · results: ยังรอเจ้าของ (ซ่อนบนเว็บ)
    // whatIDid / imageAlt: เขียนจากเว็บจริงและภาพที่แคป (D2) เพิ่มรายการจากการเปิดดู elixthailand.com เมื่อ 2026-12-12
    // source: owner, 2026-12-12
    problem: {
      th: 'ELIX เป็นแบรนด์ฟิล์มกรองแสงใหม่ ต้องมีเว็บไซต์สำหรับเปิดตัวแบรนด์ ให้ลูกค้าดูรุ่นฟิล์ม รีวิวผลงานติดตั้ง และราคาโดยประมาณ หาตัวแทนจำหน่ายได้สะดวก และใช้เป็นฐานการตลาดด้าน SEO, AEO และ GEO',
      en: 'ELIX was a new window-film brand that needed a launch website where customers could browse film series, see installation reviews and rough pricing, find dealers easily, and that would anchor SEO, AEO and GEO marketing.',
    },
    // source: owner, 2026-12-12
    role: {
      th: 'ทำคนเดียวทั้งหมด ตั้งแต่วางแผน ออกแบบ ผลิตภาพนิ่งและวิดีโอประกอบเว็บ จนถึงพัฒนาเว็บไซต์ ใช้เวลาราว 1 เดือน',
      en: 'Solo project covering planning, design, photo and video production, and development, delivered in about a month.',
    },
    whatIDid: [
      {
        th: 'หน้าแรกพร้อมเมนูผลิตภัณฑ์ นวัตกรรม ราคา ผลงานติดตั้ง และติดต่อเรา',
        en: 'A home page with Products, Innovation, Price, Installations and Contact menus.',
      },
      {
        th: 'รองรับ 2 ภาษา (ไทย/อังกฤษ) พร้อมปุ่มสลับภาษา',
        en: 'Bilingual (Thai/English) with a language switch.',
      },
      {
        th: 'ธีมมืดและภาพเคลื่อนไหวเพื่อสื่อภาพลักษณ์พรีเมียมของแบรนด์',
        en: 'A dark theme and motion to convey the brand’s premium image.',
      },
      // เพิ่มจากการเปิดดูเว็บจริง https://elixthailand.com เมื่อ 2026-12-12 (เฉพาะฟีเจอร์ที่เห็นบนหน้าเว็บ)
      {
        th: 'หน้าผลิตภัณฑ์แยกตามซีรีส์ Diamond, Platinum และ Gold พร้อมค่าสเปกของแต่ละรุ่น เช่น แสงผ่าน การปิดกั้นอินฟราเรดและ UV',
        en: 'Product pages for the Diamond, Platinum and Gold series, with each model’s specs such as light transmission and infrared and UV blocking.',
      },
      {
        th: 'หน้าผลงานติดตั้ง แสดงรถ รุ่นฟิล์ม และวันที่ติดตั้ง แบ่งเป็นฟิล์มมาตรฐานและฟิล์มนวัตกรรม พร้อมปุ่มดูรีวิวในแต่ละงาน',
        en: 'An installations gallery showing the car, film model and install date, split into standard and innovation films, with a review button on each job.',
      },
      {
        th: 'หน้าราคาติดตั้ง แยกตามซีรีส์และประเภทรถ พร้อมหมายเหตุว่าราคาอาจแตกต่างตามรุ่นและขนาดรถ',
        en: 'A pricing page by series and vehicle type, noting that prices vary by model and size.',
      },
      {
        th: 'หน้านวัตกรรมสำหรับฟิล์มพรีออเดอร์ (AURORA, MIRAGE, PEARL, EMERALD, AEGIS)',
        en: 'An innovation page for pre-order films (AURORA, MIRAGE, PEARL, EMERALD, AEGIS).',
      },
      {
        th: 'หน้าติดต่อที่มีรายชื่อตัวแทนจัดจำหน่าย แสดงชื่อ เบอร์โทร เวลาทำการ และลิงก์แผนที่ พร้อมปุ่มนัดหมายผ่าน LINE',
        en: 'A contact page listing dealers with name, phone, opening hours and a map link, plus a LINE appointment button.',
      },
    ],
    tech: ['Next.js'],
    // results: Google PageSpeed Insights, mobile, 2026-12-14; ตัวเลขจำนวนซีรีส์/รุ่น/งาน ตรวจจาก elixthailand.com เมื่อ 2026-12-14
    results: [
      {
        th: 'ได้คะแนน 100 ด้าน Performance, Best Practices และ SEO ใน Google PageSpeed Insights บนมือถือ (ธ.ค. 2026)',
        en: 'Scores 100 for Performance, Best Practices and SEO in Google PageSpeed Insights on mobile (Dec 2026)',
      },
      {
        th: 'Largest Contentful Paint 1.7 วินาที และ Accessibility 94 บนมือถือ',
        en: '1.7 s Largest Contentful Paint and 94 for Accessibility on mobile',
      },
      {
        th: 'นำเสนอฟิล์ม 3 ซีรีส์ ฟิล์มนวัตกรรม 5 รุ่น และผลงานติดตั้ง 12 งาน พร้อมรายชื่อตัวแทนจำหน่าย',
        en: 'Showcases 3 film series, 5 innovation films and 12 installations, with a dealer list',
      },
    ],
    liveUrl: 'https://elixthailand.com',
    image: '/images/work/elixthailand-desktop.webp',
    imageSize: { width: 1440, height: 900 },
    imageAlt: {
      th: 'หน้าแรก ELIX Thailand โทนมืด มีโลโก้ ELIX เมนูผลิตภัณฑ์ นวัตกรรม ราคา ผลงานติดตั้ง ติดต่อเรา หัวข้อฟิล์มกรองแสงรถยนต์ระดับ Hi-End และปุ่มสำรวจผลิตภัณฑ์กับดูราคา',
      en: 'The dark ELIX Thailand home page with the ELIX logo, a menu (Products, Innovation, Price, Installations, Contact), a headline about Hi-End car window film, and buttons to explore products and see prices.',
    },
    categoryKey: 'fullStack',
  },
  // ---------------- ผลงานอื่น ----------------
  {
    slug: 'ud-auto-glass',
    featured: false,
    order: 4,
    name: 'UD Auto Glass',
    seoKind: { th: 'เว็บศูนย์กระจกรถยนต์', en: 'Car Glass Website' },
    isApp: false,
    title: {
      th: 'UD Auto Glass – เว็บศูนย์กระจกรถยนต์',
      en: 'UD Auto Glass – Car Glass Service Center Website',
    },
    summary: {
      th: 'เว็บไซต์ศูนย์ซ่อม-เปลี่ยนกระจกรถยนต์และติดฟิล์มกรองแสง มาตรฐาน ISO 9001:2015 พร้อมทีม Mobile Service',
      en: 'A website for a car glass repair-and-replacement and window film center — ISO 9001:2015 with a Mobile Service team.',
    },
    // แหล่งข้อมูล: summary / whatIDid / imageAlt เขียนจากเว็บจริงและภาพที่แคป (D2) ไม่ใช่บทบาทที่เจ้าของระบุ — ตรวจว่าตรงกับงานจริง
    // problem / role / results ยังรอเจ้าของ: เป็น placeholder ของผลงานนี้โดยเฉพาะ (ซ่อนบนเว็บจนกว่าจะเติมข้อมูลจริง)
    problem: tbc('โจทย์/ปัญหาของลูกค้า — UD Auto Glass', "the client's brief / problem — UD Auto Glass"),
    role: tbc('บทบาทของผมใน UD Auto Glass', 'my role on UD Auto Glass'),
    whatIDid: [
      {
        th: 'หน้าแรกแนะนำศูนย์บริการ พร้อมเมนูหน้าหลัก เกี่ยวกับเรา สินค้าและบริการ ติดต่อเรา และสาขา',
        en: 'A home page introducing the service center, with menus for Home, About, Products & Services, Contact and Branches.',
      },
      {
        th: 'ไอคอนติดต่อด่วนและช่องทางโซเชียลที่แถบด้านบน (โทรศัพท์ TikTok Facebook YouTube)',
        en: 'Quick contact and social icons in the top bar (phone, TikTok, Facebook, YouTube).',
      },
      {
        th: 'รองรับ 2 ภาษา (ไทย/อังกฤษ)',
        en: 'Bilingual (Thai/English).',
      },
    ],
    tech: ['Next.js'],
    results: [num('ผลลัพธ์ที่วัดได้ — UD Auto Glass', 'measurable result — UD Auto Glass')],
    liveUrl: 'https://udautoglass.com',
    image: '/images/work/udautoglass-desktop.webp',
    imageSize: { width: 1440, height: 900 },
    imageAlt: {
      th: 'หน้าแรก UD Auto Glass มีโลโก้ UD auto glass หัวข้อศูนย์บริการซ่อมและเปลี่ยนกระจกรถยนต์ แถบสีแดงด้านบน และแถบเมนูสีม่วงพร้อมไอคอนช่องทางติดต่อ',
      en: 'The UD Auto Glass home page with the UD auto glass logo, a headline for the car glass repair and replacement center, a red top bar and a purple menu bar with contact icons.',
    },
    categoryKey: 'fullStack',
  },
  {
    slug: '27speed',
    featured: false,
    order: 5,
    name: '27Speed',
    seoKind: { th: 'เว็บศูนย์บริการรถยนต์', en: 'Car Service Website' },
    isApp: false,
    title: {
      th: '27Speed – เว็บศูนย์บริการรถยนต์',
      en: '27Speed – Car Service Center Website',
    },
    summary: {
      th: 'เว็บไซต์ศูนย์บริการรถยนต์ครบวงจรที่บางนา-ตราด ซอย 38 ดูแลฟิล์ม 3 แบรนด์ เคลือบแก้ว กระจก และคาร์แคร์',
      en: 'A website for a full-service car center on Bang Na–Trat Soi 38 — three film brands, glass coating, glass and car care.',
    },
    // แหล่งข้อมูล: summary / whatIDid / imageAlt เขียนจากเว็บจริงและภาพที่แคป (D2) ไม่ใช่บทบาทที่เจ้าของระบุ — ตรวจว่าตรงกับงานจริง
    // problem / role / results ยังรอเจ้าของ: เป็น placeholder ของผลงานนี้โดยเฉพาะ (ซ่อนบนเว็บจนกว่าจะเติมข้อมูลจริง)
    problem: tbc('โจทย์/ปัญหาของลูกค้า — 27Speed', "the client's brief / problem — 27Speed"),
    role: tbc('บทบาทของผมใน 27Speed', 'my role on 27Speed'),
    whatIDid: [
      {
        th: 'ตัวเลื่อนจำลองความเข้มของฟิล์ม (แสดงเปอร์เซ็นต์แสงส่องผ่าน) บนหน้าแรก',
        en: 'A slider on the home page simulating film darkness (showing the percentage of light transmission).',
      },
      {
        th: 'ปุ่มทัก LINE เพื่อนัดหมายและปุ่มเทียบฟิล์มทุกแบรนด์',
        en: 'A LINE button for appointments and a button to compare every film brand.',
      },
      {
        th: 'รองรับ 2 ภาษา (ไทย/อังกฤษ) พร้อมบล็อก',
        en: 'Bilingual (Thai/English) with a blog.',
      },
    ],
    tech: ['Next.js'],
    results: [num('ผลลัพธ์ที่วัดได้ — 27Speed', 'measurable result — 27Speed')],
    liveUrl: 'https://27speed.com',
    image: '/images/work/27speed-desktop.webp',
    imageSize: { width: 1440, height: 900 },
    imageAlt: {
      th: 'หน้าแรก 27Speed โทนส้มดำ แถบด้านบนบอกเวลาเปิดบริการ หัวข้อศูนย์บริการดูแลรถครบวงจรที่บางนา-ตราด 38 ภาพปืนพ่นสี และตัวเลื่อนดูความเข้มของฟิล์ม',
      en: 'The orange-and-black 27Speed home page with an opening-hours bar, a headline for the full-service car care center at Bang Na–Trat 38, a photo of a paint spray gun, and a film-darkness slider.',
    },
    categoryKey: 'fullStack',
  },
  {
    slug: 'uda-website',
    featured: false,
    order: 6,
    name: 'UDA Website',
    seoKind: { th: 'ยกเครื่อง UI/UX', en: 'UI/UX Overhaul' },
    isApp: false,
    title: {
      th: 'UDA Website – ยกเครื่อง UI/UX',
      en: 'UDA Website – UI/UX Overhaul',
    },
    summary: {
      th: 'ยกเครื่อง UI/UX เว็บไซต์ UDA Auto Glass ผู้เชี่ยวชาญกระจกรถยนต์ ADAS และฟิล์มกรองแสง',
      en: 'A UI/UX overhaul of the UDA Auto Glass website — specialists in car glass, ADAS and window film.',
    },
    // แหล่งข้อมูล: summary / whatIDid / imageAlt เขียนจากเว็บจริงและภาพที่แคป (D2) ไม่ใช่บทบาทที่เจ้าของระบุ — ตรวจว่าตรงกับงานจริง
    // problem / role / results ยังรอเจ้าของ: เป็น placeholder ของผลงานนี้โดยเฉพาะ (ซ่อนบนเว็บจนกว่าจะเติมข้อมูลจริง)
    problem: tbc('โจทย์/ปัญหาของลูกค้า — UDA Website', "the client's brief / problem — UDA Website"),
    role: tbc('บทบาทของผมใน UDA Website', 'my role on UDA Website'),
    whatIDid: [
      {
        th: 'หน้าเกี่ยวกับเรามีไทม์ไลน์ประวัติและเกียรติประวัติแบบสไลด์',
        en: 'An About page with a slideshow timeline of the company’s history and milestones.',
      },
      {
        th: 'แถบด้านบนรวมช่องทางติดต่อ (TikTok, LINE, โทรศัพท์) และปุ่มจองคิวเข้ารับบริการ',
        en: 'A top bar with contact channels (TikTok, LINE, phone) and a button to book a service.',
      },
    ],
    tech: ['React'],
    results: [num('ผลลัพธ์ที่วัดได้ — UDA Website', 'measurable result — UDA Website')],
    repoUrl: 'https://github.com/sixday-dev/uda-website-showcase',
    image: '/images/work/uda-website-desktop.webp',
    imageSize: { width: 1440, height: 953 },
    imageAlt: {
      th: 'หน้าเกี่ยวกับเราของ UDA Auto Glass มีแถบสีเหลืองด้านบน แถบเมนูสีม่วงพร้อมโลโก้และปุ่มติดต่อ หัวข้อผู้เชี่ยวชาญกระจกรถยนต์ ADAS และฟิล์มกรองแสง และสไลด์โปสเตอร์ความร่วมมือกับ AGE',
      en: 'The UDA Auto Glass About page with a yellow top bar, a purple menu bar with logo and contact buttons, a headline about ADAS car-glass and window film specialists, and a slideshow poster about the partnership with AGE.',
    },
    categoryKey: 'uiUx',
  },
  {
    slug: 'zeal-protech',
    featured: false,
    order: 7,
    name: 'ZEAL PROTECH',
    seoKind: { th: 'ปรับปรุงเว็บไซต์', en: 'Website Renewal' },
    isApp: false,
    title: {
      th: 'ZEAL PROTECH – Website Renewal',
      en: 'ZEAL PROTECH – Website Renewal',
    },
    summary: {
      th: 'ปรับปรุงเว็บไซต์ ZEAL PROTECH FILM ใหม่ พร้อมเมนูผลิตภัณฑ์ ราคา และปุ่มตรวจสถานะประกัน',
      en: 'A renewal of the ZEAL PROTECH FILM website, with product and price menus and a warranty-status button.',
    },
    // แหล่งข้อมูล: summary / whatIDid / imageAlt เขียนจากเว็บจริงและภาพที่แคป (D2) ไม่ใช่บทบาทที่เจ้าของระบุ — ตรวจว่าตรงกับงานจริง
    // problem / role / results ยังรอเจ้าของ: เป็น placeholder ของผลงานนี้โดยเฉพาะ (ซ่อนบนเว็บจนกว่าจะเติมข้อมูลจริง)
    problem: tbc('โจทย์/ปัญหาของลูกค้า — ZEAL PROTECH', "the client's brief / problem — ZEAL PROTECH"),
    role: tbc('บทบาทของผมใน ZEAL PROTECH', 'my role on ZEAL PROTECH'),
    whatIDid: [
      {
        th: 'หน้าแรกภาพเต็มจอพร้อมข้อความหลักและปุ่มดูผลิตภัณฑ์',
        en: 'A full-width hero with the main message and a button to view products.',
      },
      {
        th: 'เมนู Products, Price List, About, Contact Us และปุ่ม Dealer',
        en: 'Products, Price List, About, Contact Us menus and a Dealer button.',
      },
      {
        th: 'ปุ่ม Check Status Warranty และลิงก์ช่องทางโซเชียลที่แถบด้านบน',
        en: 'A Check Status Warranty button and social links in the top bar.',
      },
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    results: [num('ผลลัพธ์ที่วัดได้ — ZEAL PROTECH', 'measurable result — ZEAL PROTECH')],
    repoUrl: 'https://github.com/sixday-dev/zeal-website-showcase',
    image: '/images/work/zeal-protech-desktop.webp',
    imageSize: { width: 1440, height: 767 },
    imageAlt: {
      th: 'หน้าแรก ZEAL PROTECH FILM ภาพเต็มจอชายคนหนึ่งก้าวลงจากรถ หัวข้อ ZEAL PROTECH FILM ปุ่มดูผลิตภัณฑ์ของเรา และเมนู Products, Price List, About, Contact Us, Dealer',
      en: 'The ZEAL PROTECH FILM home page with a full-width photo of a man stepping out of a car, the heading ZEAL PROTECH FILM, a button to view products, and a menu (Products, Price List, About, Contact Us, Dealer).',
    },
    categoryKey: 'uiUx',
  },
  {
    slug: 'jobesan',
    featured: false,
    order: 8,
    name: 'JOBESAN',
    seoKind: { th: 'เว็บแอปหางาน', en: 'Job-Search Web App' },
    isApp: true,
    title: {
      th: 'JOBESAN – เว็บแอปหางาน',
      en: 'JOBESAN – Job-Search Web App',
    },
    summary: {
      th: 'เว็บแอปหางานและหาคน มีหน้ารายละเอียดงาน อัตราค่าสมาชิก และแจ้งชำระเงิน',
      en: 'A web app for finding jobs and candidates, with job detail pages, membership rates and payment notification.',
    },
    // แหล่งข้อมูล: summary / whatIDid / imageAlt เขียนจากเว็บจริงและภาพที่แคป (D2) ไม่ใช่บทบาทที่เจ้าของระบุ — ตรวจว่าตรงกับงานจริง
    // problem / role / results ยังรอเจ้าของ: เป็น placeholder ของผลงานนี้โดยเฉพาะ (ซ่อนบนเว็บจนกว่าจะเติมข้อมูลจริง)
    problem: tbc('โจทย์/ปัญหาของลูกค้า — JOBESAN', "the client's brief / problem — JOBESAN"),
    role: tbc('บทบาทของผมใน JOBESAN', 'my role on JOBESAN'),
    whatIDid: [
      {
        th: 'หน้ารายละเอียดงาน: รายละเอียดงาน คุณสมบัติผู้สมัคร ลักษณะงาน สวัสดิการ และช่องทางการสมัคร',
        en: 'A job detail page: job details, applicant qualifications, job type, benefits and how to apply.',
      },
      {
        th: 'ปุ่มสมัครทันที บันทึกงาน และพิมพ์ตำแหน่งงาน',
        en: 'Apply-now, save-job and print-job buttons.',
      },
      {
        th: 'เมนูหางาน หาคน อัตราค่าสมาชิก แจ้งชำระเงิน ติดต่อเรา และบัญชีของฉัน',
        en: 'Menus for finding jobs, finding people, membership rates, payment notification, contact and My account.',
      },
    ],
    tech: ['React', 'Supabase'],
    results: [num('ผลลัพธ์ที่วัดได้ — JOBESAN', 'measurable result — JOBESAN')],
    repoUrl: 'https://github.com/sixday-dev/jobesan-app-showcase',
    image: '/images/work/jobesan-desktop.webp',
    imageSize: { width: 1117, height: 907 },
    imageAlt: {
      th: 'หน้ารายละเอียดงานของ JOBESAN ตำแหน่งหัวหน้าควบคุมการติดตั้งกระจกรถยนต์ มีหัวเว็บสีน้ำเงิน รายละเอียดงาน คุณสมบัติ สวัสดิการ ปุ่มสมัครทันที และโลโก้บริษัท',
      en: 'A JOBESAN job detail page for a car glass installation supervisor, with a blue header, job details, qualifications, benefits, an apply-now button and the company logo.',
    },
    categoryKey: 'fullStack',
  },
  {
    slug: 'ud-auto-glass-booking',
    featured: false,
    order: 9,
    name: 'UD Auto Glass Booking',
    seoKind: { th: 'ระบบจองคิว (ต้นแบบ)', en: 'Booking System (Prototype)' },
    // ต้นแบบที่ไม่ได้เปิดใช้งานจริง → CreativeWork (ไม่ระบุ operatingSystem/applicationCategory ใน JSON-LD)
    isApp: false,
    title: {
      // source: owner, 2026-12-11
      th: 'UD Auto Glass Booking - ระบบจองคิวบริการถึงบ้าน (ต้นแบบ)',
      en: 'UD Auto Glass Booking - At-home Service Booking (Prototype)',
    },
    summary: {
      th: 'ต้นแบบระบบจองคิวแบบ 3 ขั้นตอน เลือกบริการ กรอกรายละเอียด และยืนยัน พร้อม Dashboard',
      en: 'A prototype 3-step booking flow — choose a service, enter details, confirm — with a dashboard.',
    },
    // แหล่งข้อมูล: summary / whatIDid / imageAlt เขียนจากเว็บจริงและภาพที่แคป (D2) ไม่ใช่บทบาทที่เจ้าของระบุ — ตรวจว่าตรงกับงานจริง
    // problem / results / tech: ได้จากเจ้าของแล้ว (ดู source ด้านล่าง); role ยังรอเจ้าของ (ซ่อนบนเว็บ)
    // source: owner, 2026-12-11
    problem: {
      th: 'ผู้บริหารต้องการเปิดบริการถึงบ้านลูกค้า แต่บริษัทยังไม่มีระบบรองรับการจองคิวและจัดการงาน',
      en: 'Management wanted to launch an at-home service, but the company had no system for booking and managing jobs.',
    },
    role: tbc('บทบาทของผมใน UD Auto Glass Booking', 'my role on UD Auto Glass Booking'),
    whatIDid: [
      {
        th: 'ขั้นตอนจองคิว 3 ขั้น: เลือกบริการ → รายละเอียด → ยืนยัน',
        en: 'A 3-step flow: Select service → Details → Confirm.',
      },
      {
        th: 'ฟอร์มข้อมูลรถ (ยี่ห้อ รุ่น เลขทะเบียน) และอัปโหลดรูปความเสียหาย (บังคับ)',
        en: 'A car details form (make, model, license plate) with a required damage-photo upload.',
      },
      {
        th: 'เลือกสถานที่รับบริการได้ทั้งเข้ารับบริการที่สาขาและบริการนอกสถานที่ พร้อมเลือกสาขา',
        en: 'Choose between in-branch service and on-site service, with a branch selector.',
      },
      {
        th: 'เลือกวันและเวลานัดหมาย',
        en: 'Pick the appointment date and time.',
      },
    ],
    // source: owner, 2026-12-12
    tech: ['Next.js', 'Firebase'],
    // source: owner, 2026-12-11
    results: [
      { th: 'พัฒนาระบบจองคิวและ Dashboard จนใช้งานได้ครบในรูปแบบต้นแบบ', en: 'Delivered a working booking system and dashboard as a functional prototype' },
      { th: 'ไม่ได้เปิดใช้งานจริง หลังประเมินร่วมกับผู้บริหารแล้วพบว่าความต้องการของลูกค้ายังไม่มากพอ', en: 'Not launched: after review with management, customer demand was too low to justify it' },
    ],
    repoUrl: 'https://github.com/sixday-dev/showcase-ud-auto-glass-UDG',
    image: '/images/work/ud-auto-glass-booking-desktop.webp',
    imageSize: { width: 1209, height: 906 },
    imageAlt: {
      th: 'ภาพหน้าจอต้นแบบ: ฟอร์มจองคิว UD Auto Glass ขั้นที่ 2 จาก 3 มีช่องข้อมูลรถ ช่องอัปโหลดรูปความเสียหาย ตัวเลือกเข้ารับบริการที่สาขาหรือนอกสถานที่ และช่องเลือกวันที่',
      en: 'Prototype screenshot: the UD Auto Glass booking form at step 2 of 3, with car detail fields, a damage-photo upload, a choice of branch or on-site service, and a date picker.',
    },
    categoryKey: 'fullStack',
  },
];

// ---------------- helpers ----------------

export const sortedProjects: Project[] = [...projects].sort((a, b) => a.order - b.order);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** ผลงานอื่น (สำหรับลิงก์ภายในท้ายหน้า case study): ผลงานเด่นก่อน แล้วตาม order */
export function otherProjects(slug: string, limit = 3): Project[] {
  return sortedProjects.filter((p) => p.slug !== slug).slice(0, limit);
}

/** ข้อมูลระดับการ์ด (serializable) สำหรับ client component */
export interface CardProject {
  slug: string;
  name: string;
  summary: string;
  title: string;
  image: string;
  imageAlt: string;
  categoryKey: CategoryKey;
  featured: boolean;
}

export function toCard(p: Project, locale: Locale): CardProject {
  return {
    slug: p.slug,
    name: p.name,
    summary: p.summary[locale],
    title: p.title[locale],
    image: p.image,
    imageAlt: p.imageAlt[locale],
    categoryKey: p.categoryKey,
    featured: p.featured,
  };
}

export function cardProjects(locale: Locale): CardProject[] {
  return sortedProjects.map((p) => toCard(p, locale));
}
