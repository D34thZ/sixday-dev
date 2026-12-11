// 📍 app/[locale]/opengraph-image.tsx — รูป OG ของหน้าแรก (แยกตามภาษา) สร้างตอน build

import { siteConfig } from '../../lib/siteConfig';
import { isLocale, pick } from '../../lib/i18n';
import { ogContentType, ogSize, renderOg } from '../../lib/og';

export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return siteConfig.locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : siteConfig.defaultLocale;
  const p = siteConfig.person;
  return renderOg({
    brand: siteConfig.nameUpper,
    title: pick(p.display, locale),
    subtitle: pick(p.jobTitle, locale),
    locale,
  });
}
