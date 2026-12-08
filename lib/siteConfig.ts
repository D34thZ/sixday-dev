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
  themeStorageKey: 'sixnine-dev-theme',
  // key เดิมก่อน rebrand ใช้สำหรับย้ายค่า theme ของผู้ใช้เดิมเท่านั้น
  legacyThemeStorageKey: 'sixday-dev-theme',
};

export type SiteLocale = (typeof siteConfig.locales)[number];
