// 📍 lib/i18n.ts
// ทุกข้อความที่แสดงให้ผู้ใช้เห็นต้องมีทั้งไทยและอังกฤษ — ใช้ type นี้เพื่อให้ TypeScript (build) fail ถ้าขาดภาษาใดภาษาหนึ่ง

export type Locale = 'th' | 'en';

export type Localized<T = string> = { th: T; en: T };

export function isLocale(value: string): value is Locale {
  return value === 'th' || value === 'en';
}

// ภาษาที่ไม่รู้จักใช้ค่าเริ่มต้นเดิมของเว็บ (en) เหมือนพฤติกรรมเดิมของ layout/page
export function pick<T>(value: Localized<T>, locale: string): T {
  return locale === 'th' ? value.th : value.en;
}
