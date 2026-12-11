// 📍 app/components/sections/FaqSection.tsx
// FAQ ใช้ <details>/<summary> (เข้าถึงได้ด้วยคีย์บอร์ดโดยกำเนิด) — Server Component

import { isLocale, pick } from '../../../lib/i18n';
import { resolveFaq } from '../../../data/faq';
import { faqLabels } from '../../../data/ui';

export default function FaqSection({ locale }: { locale: string }) {
  const loc = isLocale(locale) ? locale : 'en';
  const items = resolveFaq(loc);
  if (items.length === 0) return null;

  return (
    <section id="faq" aria-labelledby="faq-title" className="mb-32 scroll-mt-24">
      <h2 id="faq-title" className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-12 text-center">
        {pick(faqLabels.title, loc)}
      </h2>
      <div className="max-w-4xl mx-auto space-y-4">
        {items.map((item) => (
          <details
            key={item.id}
            className="group rounded-2xl border border-gray-200 bg-white/80 shadow-lg backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/80"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-6 text-lg font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-white [&::-webkit-details-marker]:hidden">
              <span>{item.q}</span>
              <span aria-hidden="true" className="text-xl text-slate-500 group-open:rotate-45 transition-transform">
                +
              </span>
            </summary>
            <p className="px-6 pb-6 text-base text-slate-700 dark:text-slate-300">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
