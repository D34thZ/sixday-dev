import type { MetadataRoute } from 'next';
import { siteConfig } from '../lib/siteConfig';
import { projects } from '../data/projects';

// ทุกหน้ามี alternates th/en (hreflang) ทั้งสองทิศทาง
function entry(path: string): MetadataRoute.Sitemap {
  const languages: Record<string, string> = {};
  for (const l of siteConfig.locales) languages[l] = `${siteConfig.url}/${l}${path}`;
  return siteConfig.locales.map((l) => ({
    url: `${siteConfig.url}/${l}${path}`,
    lastModified: new Date(),
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [...entry(''), ...projects.flatMap((p) => entry(`/work/${p.slug}`))];
}
