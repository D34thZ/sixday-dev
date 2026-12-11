// 📍 lib/cv.ts
// ปุ่ม Download CV: ตรวจตอน build (Server Component) ว่ามีไฟล์ PDF หรือไม่ — ถ้าไม่มีให้ซ่อนปุ่ม (ห้ามมีลิงก์ 404)

import fs from 'node:fs';
import path from 'node:path';
import { siteConfig } from './siteConfig';
import { pick } from './i18n';
import { cvLabels } from '../data/ui';

export interface CvLink {
  href: string;
  label: string;
  ariaLabel: string;
}

export function cvLink(locale: string): CvLink | null {
  const exists = fs.existsSync(path.join(process.cwd(), siteConfig.cv.file));
  if (!exists) return null;
  return {
    href: siteConfig.cv.href,
    label: pick(cvLabels.label, locale),
    ariaLabel: pick(cvLabels.aria, locale),
  };
}
