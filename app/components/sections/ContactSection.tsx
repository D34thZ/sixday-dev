"use client";

// TAG: [Component] ContactSection
// นี่คือ Component สุดท้ายสำหรับส่วน "Contact"
// เราใช้ "use client" สำหรับ Framer Motion

import Image from "next/image";
import type { CvLink } from "../../../lib/cv";
import { motion } from "framer-motion";
// TAG: [FIX] Import ไอคอนมาตรฐานจาก Lucide (ลบ Github ออก)
import { Mail, Phone, ArrowUpRight } from "lucide-react";

// TAG: [FIX] (ตามคำขอ) Import ไอคอนแบรนด์จาก 'react-icons'
import { 
  FaGithub, 
  FaFacebook, 
  FaInstagram, 
  FaTiktok, 
  FaWhatsapp 
} from "react-icons/fa"; // ดึงจาก Font Awesome
import { SiLine } from "react-icons/si"; // LINE อยู่ใน 'si' (Simple Icons)

// --------------------------------------------------------------------------------
// TAG: [FIX] เราลบ 'const FacebookIcon = ...' ทั้งหมดทิ้ง
// --------------------------------------------------------------------------------

const MotionImage = motion.create(Image);

// --------------------------------------------------------------------------------
// TAG: Animation Variants (คงเดิม)
// --------------------------------------------------------------------------------
const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
      when: "beforeChildren",
      staggerChildren: 0.1,
    },
  },
};

// TAG: [THE-FIX] (1/2) 📍📍📍 นี่คือจุดที่แก้ไข 📍📍📍
// เราเพิ่ม 'as const' เพื่อบอก TypeScript ว่า "spring" คือค่าคงที่
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100 } as const, // <-- 📍 เพิ่มตรงนี้
  },
};

// TAG: [THE-FIX] (2/2) 📍📍📍 นี่คือจุดที่แก้ไข (จุดที่ 2) 📍📍📍
// เราเพิ่ม 'as const' ที่นี่ด้วย เพื่อป้องกัน Error ถัดไป
const iconHover = {
  scale: 1.2,
  rotate: -5,
  transition: { type: "spring", stiffness: 300 } as const, // <-- 📍 เพิ่มตรงนี้
};

// --------------------------------------------------------------------------------
// TAG: ContactSection Component
// --------------------------------------------------------------------------------

// TAG: (Type ที่เราแก้ไปแล้ว - คงเดิม)
interface ContactTranslations {
  name: string;
  emailLabel: string;
  phoneLabel: string;
  followOn: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  body: string;
  connectTitle: string;
  email: string;
  phoneDisplay: string;
  phoneRaw: string;
  socialTitle: string;
  links: {
    github: string;
    facebook: string;
    instagram: string;
    tiktok: string;
    line: string;
    whatsapp: string;
  };
}

interface ContactSectionProps {
  t: ContactTranslations;
  cv: CvLink | null;
}

const ContactSection: React.FC<ContactSectionProps> = ({ t, cv }) => {
  // TAG: (Socials array - คงเดิม)
  const socials = [
    { name: "GitHub", icon: FaGithub, link: t.links.github },
    { name: "Facebook", icon: FaFacebook, link: t.links.facebook },
    { name: "Instagram", icon: FaInstagram, link: t.links.instagram },
    { name: "TikTok", icon: FaTiktok, link: t.links.tiktok },
    { name: "LINE", icon: SiLine, link: t.links.line },
    { name: "WhatsApp", icon: FaWhatsapp, link: t.links.whatsapp },
  ];

  return (
    // TAG: Section Wrapper (คงเดิม)
    <motion.section
      id="contact"
      aria-labelledby="contact-title"
      className="mb-32 scroll-mt-24"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible" // Animation จะทำงานเมื่อ Scroll มาถึง
      viewport={{ once: true, amount: 0.3 }} // ทำงานครั้งเดียว
    >
      {/* นี่คือ Card หลัก (สไตล์ Apple) */}
      <motion.div 
        className="
          bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm 
          rounded-3xl border border-gray-200 dark:border-slate-700 
          shadow-xl overflow-hidden
        "
        variants={itemVariants} // <-- (บรรทัด 111) ตอนนี้ถูกต้องแล้ว
      >
        {/* นี่คือ Grid Layout (2 คอลัมน์) */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* ----------------------------------- */}
          {/* TAG: Column 1 (Visual/Identity)     */}
          {/* ----------------------------------- */}
          <div className="p-8 md:p-12 lg:p-16 flex flex-col items-center md:items-start text-center md:text-left">
            {/* TAG: [Placeholder] รูปภาพโปรไฟล์ (250x250) */}
            <MotionImage
              src={t.imageSrc}
              alt={t.imageAlt}
              width={250}
              height={250}
              sizes="(min-width: 768px) 250px, 180px"
              className="rounded-full w-[180px] h-[180px] md:w-[250px] md:h-[250px] object-cover shadow-2xl mb-6"
              variants={itemVariants}
            />
            {/* TAG: [Placeholder] ชื่อ */}
            <motion.p variants={itemVariants} className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">
              {t.name}
            </motion.p>
            
            {/* TAG: [Placeholder] Title (EN/TH) */}
            <motion.p variants={itemVariants} className="text-lg lg:text-xl font-semibold text-blue-600 dark:text-blue-400 mt-4">
              {t.title}
            </motion.p>

            {/* TAG: [Placeholder] Body (EN/TH) */}
            <motion.p variants={itemVariants} className="text-base lg:text-lg text-slate-600 dark:text-slate-300 mt-3 max-w-md">
              {t.body}
            </motion.p>

            {/* ปุ่ม Download CV: แสดงเมื่อมีไฟล์ PDF ตอน build */}
            {cv && (
              <motion.a
                variants={itemVariants}
                href={cv.href}
                download
                aria-label={cv.ariaLabel}
                className="mt-6 inline-flex items-center rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                {cv.label}
              </motion.a>
            )}
          </div>

          {/* ----------------------------------- */}
          {/* TAG: Column 2 (Action/Links)        */}
          {/* ----------------------------------- */}
          <div className="p-8 md:p-12 lg:p-16 bg-gray-50 dark:bg-slate-900/50 border-t md:border-t-0 md:border-l border-gray-200 dark:border-slate-700">
            
            <motion.h2 id="contact-title" variants={itemVariants} className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
              {t.connectTitle}
            </motion.h2>

            {/* --- Links (Email & Phone) --- */}
            <motion.div className="space-y-6" variants={itemVariants}>
              {/* TAG: Email Link */}
              <a 
                href={`mailto:${t.email}`}
                className="
                  flex items-center gap-4 group p-4 rounded-xl 
                  hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors
                "
              >
                <Mail className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                <div>
                  <span className="text-sm text-slate-500 dark:text-slate-400">{t.emailLabel}</span>
                  {/* TAG: [Placeholder] Email */}
                  <p className="text-base font-semibold text-slate-800 dark:text-white group-hover:underline">
                    {t.email}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-slate-400 dark:text-slate-500 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              
              {/* TAG: Phone Link */}
              <a 
                href={`tel:${t.phoneRaw}`}
                className="
                  flex items-center gap-4 group p-4 rounded-xl 
                  hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors
                "
              >
                <Phone className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                <div>
                  <span className="text-sm text-slate-500 dark:text-slate-400">{t.phoneLabel}</span>
                  {/* TAG: [Placeholder] Phone */}
                  <p className="text-base font-semibold text-slate-800 dark:text-white group-hover:underline">
                    {t.phoneDisplay}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-slate-400 dark:text-slate-500 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </motion.div>

            {/* --- Divider --- */}
            <motion.hr variants={itemVariants} className="my-8 border-slate-200 dark:border-slate-700" />

            {/* --- Socials --- */}
            <motion.h3 variants={itemVariants} className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              {t.socialTitle}
            </motion.h3> 

            <motion.ul
              className="flex flex-wrap gap-5"
              variants={itemVariants}
            >
              {socials.map((social) => (
                <motion.li key={social.name} variants={itemVariants}>
                  <motion.a
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.followOn} ${social.name}`}
                    whileHover={iconHover}
                    className="block text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded"
                  >
                    <social.icon className="h-7 w-7" aria-hidden="true" />
                  </motion.a>
                </motion.li>
              ))}
            </motion.ul>

          </div>

        </div>
      </motion.div>
    </motion.section>
  );
};

export default ContactSection;