import type { MetadataRoute } from 'next';
import { siteConfig } from '../lib/siteConfig';

export default function sitemap(): MetadataRoute.Sitemap {
  const languages: Record<string, string> = {};
  for (const l of siteConfig.locales) languages[l] = `${siteConfig.url}/${l}`;

  return siteConfig.locales.map((l) => ({
    url: `${siteConfig.url}/${l}`,
    lastModified: new Date(),
    alternates: { languages },
  }));
}
