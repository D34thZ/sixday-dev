// 📍 ที่อยู่ไฟล์: app/[locale]/layout.tsx

import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '../../lib/siteConfig';
import '../globals.css'; 
import { ClientProviders } from "../ClientProviders";
import { NewNavbar } from "../components/layout/NewNavbar";
import Footer from "../components/layout/Footer";
import { footerLabels } from "../../data/ui";
import { pick } from "../../lib/i18n";
import thMessages from "../../messages/th.json";
import enMessages from "../../messages/en.json";
import { Inter, Noto_Sans_Thai } from 'next/font/google'; 
import { CustomThemeProvider } from '../contexts/ThemeContext';
import { ThemeScript } from '../components/ThemeScript';

export function generateStaticParams() {
  return siteConfig.locales.map((locale) => ({ locale }));
}

// ค่าพื้นฐานของทุกหน้า — title/description/canonical/OG ของแต่ละหน้ากำหนดใน generateMetadata ของหน้านั้น (lib/seo.ts)
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: { default: siteConfig.title.default, template: siteConfig.title.template },
};

// Inter สำหรับตัวอักษรละติน + Noto Sans Thai สำหรับตัวอักษรไทย (ฟอนต์ไทยเดียวกับรูป OG) — swap ไม่บล็อกการแสดงผล
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });
const notoSansThai = Noto_Sans_Thai({ subsets: ['thai', 'latin'], display: 'swap', variable: '--font-noto-sans-thai' });

// 🔥 FIX: เพิ่ม async และ await params
export default async function LocaleLayout({
  children,
  params
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>; // <-- เปลี่ยนเป็น Promise
}) {
  // 🔥 FIX: await params ก่อนใช้งาน
  const { locale } = await params;
  
  const messages = locale === 'th' ? thMessages : enMessages;
  
  return (
    <html 
      lang={locale} 
      suppressHydrationWarning
      className="
        bg-gradient-to-br from-slate-50 via-gray-100 to-slate-200 
        dark:from-slate-900 dark:via-slate-950 dark:to-black 
        scroll-smooth
      " 
    > 
      <head>
        <ThemeScript />
      </head>

      <body className={`
        ${inter.variable} ${notoSansThai.variable} font-body 
        text-slate-900 dark:text-slate-50 transition-colors duration-300
        min-h-screen flex flex-col
      `}> 
        <CustomThemeProvider>
          <ClientProviders messages={messages}>
            <NewNavbar /> 
            <main className="flex-grow">
              {children}
            </main>
            <Footer
              t={{
                name: pick(siteConfig.person.display, locale),
                rights: pick(footerLabels.rights, locale),
              }}
            />
          </ClientProviders>
        </CustomThemeProvider>
      </body>
    </html>
  );
}