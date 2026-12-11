// 📍 lib/seo.ts
// ตัวสร้าง metadata กลาง: title/description บรรยายจริง, canonical แบบ absolute (ผ่าน metadataBase),
// hreflang th/en/x-default ทั้งสองทิศทาง, Open Graph และ Twitter card (summary_large_image, ไม่ใส่ twitter:site)

import type { Metadata } from 'next';
import { siteConfig } from './siteConfig';
import { pick, type Locale } from './i18n';
import { getProject, type Project } from '../data/projects';

export const absoluteUrl = (path: string) => `${siteConfig.url}${path}`;

interface PageMeta {
  locale: Locale;
  /** path ของหน้านี้โดยไม่มี locale เช่น '' (หน้าแรก) หรือ '/work/elix-warranty' */
  path: string;
  title: string;
  description: string;
}

export function buildMetadata({ locale, path, title, description }: PageMeta): Metadata {
  const languages: Record<string, string> = {};
  for (const l of siteConfig.locales) languages[l] = `/${l}${path}`;
  languages['x-default'] = `/${siteConfig.defaultLocale}${path}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/${locale}${path}`, languages },
    openGraph: {
      type: path ? 'article' : 'website',
      siteName: siteConfig.name,
      title,
      description,
      url: `/${locale}${path}`,
      locale: siteConfig.ogLocales[locale],
      alternateLocale: siteConfig.locales.filter((l) => l !== locale).map((l) => siteConfig.ogLocales[l]),
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

// ---------- หน้าแรก ----------
export function homeMeta(locale: Locale): PageMeta {
  const p = siteConfig.person;
  return {
    locale,
    path: '',
    title: `${pick(p.display, locale)} – ${pick(p.roleShort, locale)} | ${siteConfig.name}`,
    description: {
      th: `ผลงานของ${p.display.th} ${p.roleShort.th}: พัฒนาเว็บและ Full-Stack ออกแบบ UI/UX และกราฟิก ด้วย Next.js, React และ Firebase`,
      en: `Portfolio of ${p.display.en}, ${p.roleShort.en}: web and full-stack development, UI/UX and graphic design with Next.js, React and Firebase.`,
    }[locale],
  };
}

// ---------- หน้า case study ----------
export function projectMeta(project: Project, locale: Locale): PageMeta {
  const full = `${project.name} – ${pick(project.seoKind, locale)} | ${siteConfig.name}`;
  return {
    locale,
    path: `/work/${project.slug}`,
    title: full,
    description: pick(project.summary, locale),
  };
}

export function projectMetaBySlug(slug: string, locale: Locale): PageMeta | null {
  const p = getProject(slug);
  return p ? projectMeta(p, locale) : null;
}
