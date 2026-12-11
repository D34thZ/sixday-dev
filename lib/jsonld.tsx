// 📍 lib/jsonld.tsx
// JSON-LD แบบ @graph ก้อนเดียวต่อหน้า เชื่อมกันด้วย @id — ใส่เฉพาะข้อมูลที่ปรากฏบนหน้าเว็บจริง
// (ไม่ใส่เบอร์โทร, ไม่ใส่ LINE/WhatsApp ใน sameAs ตามที่ตกลง)

import { siteConfig } from './siteConfig';
import { pick, type Locale } from './i18n';
import { absoluteUrl, homeMeta, projectMeta } from './seo';
import { currentOrganizations } from '../data/experience';
import { knowsAbout } from '../data/expertise';
import { faqForSchema } from '../data/faq';
import { withoutPlaceholders } from './placeholder';
import type { Project } from '../data/projects';

type Node = Record<string, unknown>;

const personId = `${siteConfig.url}/#person`;
const websiteId = `${siteConfig.url}/#website`;

function personNode(locale: Locale): Node {
  const p = siteConfig.person;
  const s = siteConfig.social;
  return {
    '@type': 'Person',
    '@id': personId,
    name: locale === 'th' ? p.nameTh : p.name,
    alternateName: locale === 'th' ? p.nicknameTh : p.nickname,
    jobTitle: pick(p.jobTitle, locale),
    url: absoluteUrl(`/${locale}`),
    image: absoluteUrl(p.image),
    email: siteConfig.contact.email,
    sameAs: [s.github, s.facebook, s.instagram, s.tiktok],
    knowsAbout: pick(knowsAbout, locale),
    worksFor: currentOrganizations.map((o) => {
      const org: Node = { '@type': 'Organization', name: pick(o.org, locale) };
      if (o.domain) org.url = `https://${o.domain}`;
      return org;
    }),
  };
}

export function homeGraph(locale: Locale): Node {
  const meta = homeMeta(locale);
  const pageUrl = absoluteUrl(`/${locale}`);
  const graph: Node[] = [
    personNode(locale),
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: siteConfig.url,
      name: siteConfig.name,
      inLanguage: [...siteConfig.locales],
      publisher: { '@id': personId },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${pageUrl}#profilepage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: locale,
      isPartOf: { '@id': websiteId },
      mainEntity: { '@id': personId },
    },
  ];

  const faq = faqForSchema(locale);
  if (faq.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      url: pageUrl,
      inLanguage: locale,
      isPartOf: { '@id': websiteId },
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export function projectGraph(project: Project, locale: Locale): Node {
  const meta = projectMeta(project, locale);
  const pageUrl = absoluteUrl(`/${locale}/work/${project.slug}`);
  const workId = `${pageUrl}#work`;
  const tech = withoutPlaceholders(project.tech);

  const work: Node = {
    '@type': project.isApp ? 'SoftwareApplication' : 'CreativeWork',
    '@id': workId,
    name: pick(project.title, locale),
    description: pick(project.summary, locale),
    inLanguage: locale,
    image: absoluteUrl(project.image),
    creator: { '@id': personId },
    mainEntityOfPage: pageUrl,
    isPartOf: { '@id': websiteId },
  };
  if (tech.length) work.keywords = tech.join(', ');
  if (project.liveUrl) work.url = project.liveUrl;
  if (project.isApp) {
    work.applicationCategory = 'WebApplication';
    work.operatingSystem = 'Web';
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      personNode(locale),
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: siteConfig.url,
        name: siteConfig.name,
        inLanguage: [...siteConfig.locales],
        publisher: { '@id': personId },
      },
      work,
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: locale === 'th' ? 'หน้าหลัก' : 'Home', item: absoluteUrl(`/${locale}`) },
          { '@type': 'ListItem', position: 2, name: locale === 'th' ? 'ผลงาน' : 'Work', item: absoluteUrl(`/${locale}#work`) },
          { '@type': 'ListItem', position: 3, name: project.name, item: pageUrl },
        ],
      },
      { '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: meta.title, description: meta.description, inLanguage: locale, isPartOf: { '@id': websiteId }, mainEntity: { '@id': workId }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` } },
    ],
  };
}

export function JsonLd({ data }: { data: Node }) {
  // escape "<" กัน </script> ใน string
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
