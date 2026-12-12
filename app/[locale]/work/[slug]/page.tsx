// 📍 ที่อยู่ไฟล์: app/[locale]/work/[slug]/page.tsx
// หน้า case study ของแต่ละผลงาน (สร้างล่วงหน้าตอน build ทั้ง th/en × 9 ผลงาน)

import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { siteConfig } from '../../../../lib/siteConfig';
import { isLocale, pick, type Locale } from '../../../../lib/i18n';
import { getProject, otherProjects, projects } from '../../../../data/projects';
import { caseStudyLabels as L } from '../../../../data/ui';
import { isPlaceholder, withoutPlaceholders } from '../../../../lib/placeholder';
import { buildMetadata, projectMeta } from '../../../../lib/seo';
import { JsonLd, projectGraph } from '../../../../lib/jsonld';

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  return siteConfig.locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project || !isLocale(locale)) return {};
  return buildMetadata(projectMeta(project, locale));
}

const sectionTitle = 'text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-4';
const bodyText = 'text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed';
const linkButton =
  'inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600';

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { locale: rawLocale, slug } = await params;
  const project = getProject(slug);
  if (!project || !isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const t = <T,>(v: { th: T; en: T }) => pick(v, locale);
  const others = otherProjects(slug, 3);

  // ซ่อนทั้งหัวข้อเมื่อข้อมูลยังเป็น placeholder (ห้ามแสดง [รอยืนยัน…] บนหน้าเว็บ)
  const problem = t(project.problem);
  const role = t(project.role);
  const did = withoutPlaceholders(project.whatIDid.map((i) => t(i)));
  const techList = withoutPlaceholders(project.tech);
  const results = withoutPlaceholders(project.results.map((i) => t(i)));

  return (
    <article className="max-w-4xl mx-auto px-6 pt-32 pb-24">
      <JsonLd data={projectGraph(project, locale)} />
      <nav aria-label={t(L.breadcrumbLabel)} className="text-sm text-slate-600 dark:text-slate-400 mb-8">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href={`/${locale}`} className="hover:underline">
              {t(L.home)}
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li>
            <Link href={`/${locale}#work`} className="hover:underline">
              {t(L.work)}
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li aria-current="page" className="text-slate-900 dark:text-slate-100">
            {project.name}
          </li>
        </ol>
      </nav>

      <header className="mb-10">
        <h1 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
          {t(project.title)
            .split('Hi-End')
            .flatMap((part, i) => (i === 0 ? [part] : [<span key={i} className="whitespace-nowrap">Hi-End</span>, part]))}
        </h1>
        <p className={bodyText}>{t(project.summary)}</p>
      </header>

      <Image
        src={project.image}
        alt={t(project.imageAlt)}
        width={project.imageSize.width}
        height={project.imageSize.height}
        sizes="(min-width: 896px) 848px, 100vw"
        preload
        className="w-full h-auto rounded-2xl shadow-xl mb-12"
      />

      <div className="space-y-12">
        {!isPlaceholder(problem) && (
          <section aria-labelledby="cs-problem">
            <h2 id="cs-problem" className={sectionTitle}>
              {t(L.problem)}
            </h2>
            <p className={bodyText}>{problem}</p>
          </section>
        )}

        {!isPlaceholder(role) && (
          <section aria-labelledby="cs-role">
            <h2 id="cs-role" className={sectionTitle}>
              {t(L.role)}
            </h2>
            <p className={bodyText}>{role}</p>
          </section>
        )}

        {did.length > 0 && (
          <section aria-labelledby="cs-did">
            <h2 id="cs-did" className={sectionTitle}>
              {t(L.whatIDid)}
            </h2>
            <ul className={`${bodyText} list-disc pl-6 space-y-2`}>
              {did.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {techList.length > 0 && (
          <section aria-labelledby="cs-tech">
            <h2 id="cs-tech" className={sectionTitle}>
              {t(L.tech)}
            </h2>
            <ul className="flex flex-wrap gap-2">
              {techList.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full px-4 py-1.5 text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>
        )}

        {results.length > 0 && (
          <section aria-labelledby="cs-results">
            <h2 id="cs-results" className={sectionTitle}>
              {t(L.results)}
            </h2>
            <ul className={`${bodyText} list-disc pl-6 space-y-2`}>
              {results.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {(project.liveUrl || project.repoUrl) && (
          <section aria-labelledby="cs-links">
            <h2 id="cs-links" className={sectionTitle}>
              {t(L.links)}
            </h2>
            <ul className="flex flex-wrap gap-4">
              {project.liveUrl && (
                <li>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkButton} bg-blue-600 text-white hover:bg-blue-700`}
                  >
                    {t(L.liveSite)}
                    <span className="sr-only"> {t(L.opensNewTab)}</span>
                  </a>
                </li>
              )}
              {project.repoUrl && (
                <li>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkButton} bg-slate-200 text-slate-900 hover:bg-slate-300 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600`}
                  >
                    {t(L.repo)}
                    <span className="sr-only"> {t(L.opensNewTab)}</span>
                  </a>
                </li>
              )}
            </ul>
          </section>
        )}

        <section aria-labelledby="cs-more">
          <h2 id="cs-more" className={sectionTitle}>
            {t(L.moreWork)}
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {others.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/${locale}/work/${p.slug}`}
                  className="block h-full rounded-2xl border border-gray-200 bg-white/80 p-5 shadow-lg transition-shadow hover:shadow-xl dark:border-slate-700 dark:bg-slate-800/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <span className="block text-lg font-semibold text-slate-900 dark:text-white">{p.name}</span>
                  <span className="mt-1 block text-sm text-slate-600 dark:text-slate-300">{t(p.summary)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
