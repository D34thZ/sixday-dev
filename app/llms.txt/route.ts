// 📍 app/llms.txt/route.ts
// /llms.txt ตามรูปแบบ llmstxt.org — สร้างจาก data file เดียวกับหน้าเว็บ (ไม่มี LINE/โทรศัพท์ตามที่ตกลง)

import { siteConfig } from '../../lib/siteConfig';
import { absoluteUrl } from '../../lib/seo';
import { expertise } from '../../data/expertise';
import { containsPlaceholder, isPlaceholder } from '../../lib/placeholder';
import { resolveTimeline } from '../../data/experience';
import { sortedProjects } from '../../data/projects';

export const dynamic = 'force-static';

function buildLlmsTxt(): string {
  const p = siteConfig.person;
  const s = siteConfig.social;
  const lines: string[] = [];

  lines.push(`# ${p.display.en}`, '');
  lines.push(
    `> ${p.jobTitle.en}. Portfolio of ${p.display.en} (brand: ${siteConfig.name}) — web and full-stack development, UI/UX and graphic design, digital strategy and data.`,
    ''
  );

  lines.push('## Services', '');
  for (const c of expertise.cards) {
    const detail = containsPlaceholder(c.desc.en) ? c.sub.en : c.desc.en;
    lines.push(`- ${c.title.en}: ${detail}`);
  }
  lines.push('');

  lines.push('## Selected Work', '');
  for (const proj of sortedProjects) {
    const summary = isPlaceholder(proj.summary.en) ? '' : `: ${proj.summary.en}`;
    lines.push(`- [${proj.name}](${absoluteUrl(`/en/work/${proj.slug}`)})${summary}`);
  }
  lines.push('');

  lines.push('## Experience', '');
  for (const e of resolveTimeline('en')) {
    const orgs = e.places.map((pl) => pl.org).join('; ');
    lines.push(`- ${e.title} (${e.period.start.text} – ${e.period.end.text}): ${orgs}`);
  }
  lines.push('');

  lines.push('## Contact', '');
  lines.push(`- Email: ${siteConfig.contact.email}`);
  lines.push(`- Website: ${absoluteUrl('/en')}`);
  lines.push(`- GitHub: ${s.github}`);
  lines.push(`- Facebook: ${s.facebook}`);
  lines.push(`- Instagram: ${s.instagram}`);
  lines.push(`- TikTok: ${s.tiktok}`);
  lines.push('');

  lines.push('## ภาษาไทย', '');
  lines.push(
    `> ${p.display.th} ${p.jobTitle.th} — ผลงานด้านการพัฒนาเว็บและ Full-Stack การออกแบบ UI/UX และกราฟิก`,
    ''
  );
  lines.push(`- เว็บไซต์ภาษาไทย: ${absoluteUrl('/th')}`);
  lines.push(`- อีเมล: ${siteConfig.contact.email}`);
  lines.push('');

  return lines.join('\n');
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
