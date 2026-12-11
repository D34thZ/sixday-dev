// 📍 app/[locale]/work/[slug]/opengraph-image.tsx — รูป OG ของแต่ละ case study (แยกภาษา) สร้างตอน build

import { siteConfig } from '../../../../lib/siteConfig';
import { isLocale, pick } from '../../../../lib/i18n';
import { ogContentType, ogSize, renderOg } from '../../../../lib/og';
import { getProject, projects } from '../../../../data/projects';

export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return siteConfig.locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : siteConfig.defaultLocale;
  const project = getProject(slug);
  if (!project) return renderOg({ brand: siteConfig.nameUpper, title: siteConfig.person.display[locale], locale });
  return renderOg({
    brand: siteConfig.nameUpper,
    kind: locale === 'en' ? pick(project.seoKind, locale).toUpperCase() : pick(project.seoKind, locale),
    title: pick(project.title, locale),
    subtitle: pick(project.summary, locale),
    locale,
  });
}
