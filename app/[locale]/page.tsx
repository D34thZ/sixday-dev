// 📍 ที่อยู่ไฟล์: app/[locale]/page.tsx
// (Server Component — ส่วนที่ต้อง interactive อยู่ใน client component ของแต่ละ section)

// TAG: [Import] Import 5 Section ของเรา + Footer
import HeroHeader from "../components/sections/HeroHeader";
import WorkSection from '../components/sections/WorkSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import ContactSection from '../components/sections/ContactSection'; 
import FaqSection from '../components/sections/FaqSection';
import { siteConfig } from '../../lib/siteConfig';
import { expertise, workDescription, type ExpertiseIconKey } from '../../data/expertise';
import { resolveTimeline } from '../../data/experience';
import { cardProjects } from '../../data/projects';
import { isLocale } from '../../lib/i18n';
import { cvLink } from '../../lib/cv';
import type { Metadata } from 'next';
import { buildMetadata, homeMeta } from '../../lib/seo';
import { JsonLd, homeGraph } from '../../lib/jsonld';

// (Icons ทั้งหมดคงเดิม)
const IconReact = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 -10.23174 23 20.46348" fill="currentColor" {...props}>
    <title>React Logo</title>
    <circle cx="0" cy="0" r="2.05" fill="currentColor"></circle>
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2"></ellipse>
      <ellipse rx="11" ry="4.2" transform="rotate(60)"></ellipse>
      <ellipse rx="11" ry="4.2" transform="rotate(120)"></ellipse>
    </g>
  </svg>
);
const IconDesign = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
  </svg>
);
const IconStrategy = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625C9.75 8.004 10.254 7.5 10.875 7.5h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25A1.125 1.125 0 0 1 9.75 19.875V8.625ZM16.5 4.125C16.5 3.504 17.004 3 17.625 3h2.25c.621 0 1.125.504 1.125 1.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25A1.125 1.125 0 0 1 16.5 19.875V4.125Z" />
  </svg>
);

const expertiseIcons: Record<ExpertiseIconKey, typeof IconReact> = {
  code: IconReact,
  design: IconDesign,
  strategy: IconStrategy,
};

// --------------------------------------------------------------------------------
// TAG: [Content] English Content
// (ย่อไว้)
// --------------------------------------------------------------------------------
const enContent = {
  hero: {
    name: siteConfig.person.display.en,
    jobTitle: siteConfig.person.jobTitle.en,
    description: "Building solutions that are functional, beautiful, and business-driven.",
    buttons: {
      projects: "View Projects",
      contact: "Contact Me"
    }
  },
  navbar: {
    home: "home",
    expertise: "expertise",
    work: "work",
    experience: "experience",
    contact: "contact"
  },
  expertise: {
    title: expertise.title.en,
    subtitle: expertise.subtitle.en,
    cards: expertise.cards.map((c) => ({
      icon: expertiseIcons[c.iconKey],
      title: c.title.en,
      sub: c.sub.en,
      desc: c.desc.en
    }))
  },
  work: {
    title: 'My Work',
    description: workDescription.en,
    loading3d: "Loading 3D model…",
    filters: {
      all: "All",
      fullStack: "Full-Stack Applications",
      uiUx: "UI/UX & Branding",
      data: "Data-Driven Solutions"
    },
    card: {
      showProject: "View case study",
      categories: {
        fullStack: "Full-Stack Application",
        uiUx: "UI/UX & Branding",
        data: "Data-Driven Solution"
      }
    }
  },
  experience: {
    title: "My Journey",
    entries: resolveTimeline('en')
  },
  contact: {
    name: siteConfig.person.display.en,
    imageSrc: siteConfig.person.image,
    imageAlt: siteConfig.person.imageAlt.en,
    title: "My focus is on the next challenge.",
    body: "Have a complex problem that needs a creative and strategic solution? Let's start the conversation.",
    connectTitle: "Let's Connect",
    emailLabel: "Email",
    email: siteConfig.contact.email,
    phoneLabel: "Phone",
    phoneDisplay: siteConfig.contact.phoneDisplay,
    phoneRaw: siteConfig.contact.phoneRaw,
    socialTitle: "Find me online",
    followOn: "Follow on",
    links: {
      github: siteConfig.social.github, 
      facebook: siteConfig.social.facebook,
      instagram: siteConfig.social.instagram,
      tiktok: siteConfig.social.tiktok,
      line: siteConfig.social.line,
      whatsapp: siteConfig.social.whatsapp
    }
  }
};

// ทั้งสองภาษาต้องมีโครงสร้างเดียวกัน — ขาด key ใดตัวหนึ่ง tsc/build จะ fail
type Content = typeof enContent;

// --------------------------------------------------------------------------------
// TAG: [Content] Thai Content
// (ย่อไว้)
// --------------------------------------------------------------------------------
const thContent: Content = {
  hero: {
    name: siteConfig.person.display.th,
    jobTitle: siteConfig.person.jobTitle.th,
    description: "สร้างสรรค์โซลูชันที่ทำงานได้จริง สวยงาม และตอบโจทย์ธุรกิจ",
    buttons: {
      projects: "ชมผลงาน",
      contact: "ติดต่อ"
    }
  },
  navbar: {
    home: "หน้าหลัก",
    expertise: "ตัวตน",
    work: "ผลงาน",
    experience: "เส้นทาง",
    contact: "ติดต่อ"
  },
  expertise: {
    title: expertise.title.th,
    subtitle: expertise.subtitle.th,
    cards: expertise.cards.map((c) => ({
      icon: expertiseIcons[c.iconKey],
      title: c.title.th,
      sub: c.sub.th,
      desc: c.desc.th
    }))
  },
  work: {
    title: 'ผลงานของฉัน',
    description: workDescription.th,
    loading3d: "กำลังโหลดโมเดล 3 มิติ…",
    filters: {
      all: "ทั้งหมด",
      fullStack: "เว็บแอปพลิเคชัน",
      uiUx: "ดีไซน์และแบรนด์",
      data: "โซลูชันเชิงข้อมูล"
    },
    card: {
      showProject: "ดูรายละเอียดผลงาน",
      categories: {
        fullStack: "เว็บแอปพลิเคชัน",
        uiUx: "ดีไซน์และแบรนด์",
        data: "โซลูชันเชิงข้อมูล"
      }
    }
  },
  experience: {
    title: "เส้นทางของผม",
    entries: resolveTimeline('th')
  },
  contact: {
    name: siteConfig.person.display.th,
    imageSrc: siteConfig.person.image,
    imageAlt: siteConfig.person.imageAlt.th,
    title: "ผมโฟกัสที่ \"ความท้าทาย\" ครั้งต่อไป",
    body: "มีปัญหาที่ซับซ้อนที่ต้องการโซลูชันที่ \"สร้างสรรค์\" และ \"มีกลยุทธ์\" ไหมครับ? มาเริ่มต้นบทสนทนากัน",
    connectTitle: "ติดต่อ",
    emailLabel: "อีเมล",
    email: siteConfig.contact.email,
    phoneLabel: "โทรศัพท์",
    phoneDisplay: siteConfig.contact.phoneDisplay,
    phoneRaw: siteConfig.contact.phoneRaw,
    socialTitle: "ช่องทางติดตาม",
    followOn: "ติดตามทาง",
    links: {
      github: siteConfig.social.github, 
      facebook: siteConfig.social.facebook,
      instagram: siteConfig.social.instagram,
      tiktok: siteConfig.social.tiktok,
      line: siteConfig.social.line,
      whatsapp: siteConfig.social.whatsapp
    }
  }
};

// --------------------------------------------------------------------------------

export function generateStaticParams() {
  return siteConfig.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(homeMeta(isLocale(locale) ? locale : siteConfig.defaultLocale));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = locale === 'th' ? thContent : enContent;
  
  return (
    // TAG: [FIX] ปรับ min-h-screen และโครงสร้าง
    <div className="
      min-h-screen flex flex-col 
      bg-gradient-to-br from-slate-50 via-gray-100 to-slate-200 
      dark:from-slate-900 dark:via-slate-950 dark:to-black 
      transition-colors duration-300
    ">
      
      <JsonLd data={homeGraph(isLocale(locale) ? locale : siteConfig.defaultLocale)} />

      <HeroHeader t={t.hero} cv={cvLink(locale)} />

      {/* TAG: [FIX] ใช้ main tag เพื่อห่อหุ้ม Section ต่างๆ */}
      <div className="flex-grow pt-32 px-6">
        <div className="max-w-7xl mx-auto">
          
          <section id="expertise" aria-labelledby="expertise-title" className="relative pb-56 scroll-mt-24 pt-32 md:pt-24 lg:pt-32">
            
            {/* ภาพโค้ดพื้นหลัง (SVG) — ใช้ภาพเดียวกันทั้งสองธีมเหมือนเดิม (code-bg-dark.svg เก็บไว้ใช้ภายหลัง) */}
            <div
              className="absolute inset-0 z-0 opacity-20 dark:opacity-10"
              style={{
                backgroundImage: "url('/images/code-bg-light.svg')",
                backgroundPosition: 'bottom center',
                backgroundRepeat: 'no-repeat',
                backgroundSize: '600px auto'
              }}
            />
            <div className="relative z-10 space-y-12">
              <div className="text-center max-w-3xl mx-auto">
                <h2 id="expertise-title" className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
                  {t.expertise.title}
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-300">
                  {t.expertise.subtitle}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {t.expertise.cards.map((card, index) => (
                  <div 
                    key={card.title}
                    className={`${index === 2 ? 'md:col-span-2 lg:col-span-1 ' : ''}bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-200 dark:border-slate-700 shadow-xl flex flex-col space-y-4 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300`}
                  >
                    <card.icon className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                    <h3 className="text-2xl font-semibold text-slate-900 dark:text-white pt-2">
                      {card.title}
                    </h3>
                    <span className="block text-blue-600 dark:text-blue-400 font-medium">
                      {card.sub}
                    </span>
                    <p className="text-slate-600 dark:text-slate-300 flex-1">
                      {card.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* TAG: [THE-FIX] ลบ locale={locale} (ที่ไม่ได้ใช้) ออก */}
          <WorkSection t={t.work} projects={cardProjects(isLocale(locale) ? locale : 'en')} locale={locale} />
          
          {/* TAG: [THE-FIX] ลบ locale={locale} (ที่ไม่ได้ใช้) ออก */}
          <ExperienceSection t={t.experience} />

          <FaqSection locale={locale} />

          <ContactSection t={t.contact} cv={cvLink(locale)} />

        </div>
      </div>

    </div>
  );
}