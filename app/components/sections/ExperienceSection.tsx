"use client";

// 📍 ที่อยู่ไฟล์: app/components/sections/ExperienceSection.tsx

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Globe, Plus, Minus } from "lucide-react";
import type { ResolvedEntry, ResolvedPeriod, ResolvedPlace } from "../../../data/experience";

// --------------------------------------------------------------------------------
// TAG: Animation Variants
// --------------------------------------------------------------------------------
const contentVariants = {
  // สถานะ "พับเก็บ" (collapsed)
  collapsed: {
    height: 0,
    opacity: 0,
    marginTop: 0,
    transition: { duration: 0.3, ease: "easeInOut" } as const,
    transitionEnd: { visibility: "hidden" as const },
  },
  // สถานะ "ขยาย" (open)
  open: {
    height: "auto", // ขยายตามความสูงเนื้อหา
    opacity: 1,
    marginTop: "1rem", // เว้นระยะห่างจากแถบ Header
    visibility: "visible" as const,
    transition: { duration: 0.3, ease: "easeInOut" } as const,
  },
};

// --------------------------------------------------------------------------------
// TAG: Types Definition
// --------------------------------------------------------------------------------
interface ExperienceSectionProps {
  t: {
    title: string;
    entries: ResolvedEntry[];
  };
}

// ช่วงเวลา: ใส่ <time dateTime> เฉพาะส่วนที่ระบุเดือนชัดเจน (ส่วนที่มีแต่ปีแสดงเป็นข้อความธรรมดา)
const Time: React.FC<{ part: { text: string; iso?: string } }> = ({ part }) =>
  part.iso ? <time dateTime={part.iso}>{part.text}</time> : <>{part.text}</>;

const Period: React.FC<{ period: ResolvedPeriod }> = ({ period }) => (
  <>
    <Time part={period.start} /> – <Time part={period.end} />
  </>
);

// โลโก้ fallback: ตัวอักษรย่อจากชื่อภาษาอังกฤษของบริษัทเสมอ (ทั้ง /th และ /en) เมื่อยังไม่มีโลโก้ที่ตรง
const initials = (org: string) => {
  // ถ้ามีชื่อแบรนด์ภาษาอังกฤษในวงเล็บ ใช้ตัวย่อจากชื่อนั้น (เช่น "ELIX Thailand" → ET)
  const brand = org.match(/\(([A-Za-z][^)]*)\)/)?.[1];
  const clean = (brand ?? org.replace(/^บริษัท\s*/, "").replace(/\(.*?\)/g, "")).trim();
  const words = clean.split(/\s+/).filter(Boolean);
  const letters = words.length > 1 ? words[0][0] + words[1][0] : clean.slice(0, 2);
  return letters.toUpperCase();
};

const PlaceItem: React.FC<{ place: ResolvedPlace }> = ({ place }) => (
  <li className="flex items-start gap-4">
    {place.logo ? (
      // โลโก้เป็นของตกแต่ง (ชื่อบริษัทอยู่ในข้อความข้างๆ) จึงใช้ alt ว่าง
      <Image
        src={place.logo}
        alt=""
        width={64}
        height={64}
        unoptimized
        className="h-16 w-16 flex-shrink-0 object-contain rounded-lg bg-white p-2 shadow-md dark:bg-slate-700"
      />
    ) : (
      <span
        aria-hidden="true"
        className="h-16 w-16 flex-shrink-0 flex items-center justify-center rounded-lg bg-blue-100 text-blue-800 text-lg font-bold shadow-md dark:bg-blue-900/50 dark:text-blue-200"
      >
        {initials(place.orgEn)}
      </span>
    )}
    <div className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
      <p className="text-base font-semibold text-slate-900 dark:text-white">{place.org}</p>
      {(place.role || place.period) && (
        <p>
          {place.role}
          {place.role && place.period ? " · " : ""}
          {place.period && <Period period={place.period} />}
        </p>
      )}
      {place.description && <p className="text-slate-700 dark:text-slate-200">{place.description}</p>}
      {place.note && <p>{place.note}</p>}
      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-4 gap-y-1">
        {place.location && (
          <span className="flex items-center gap-2">
            <MapPin size={16} className="text-blue-500" aria-hidden="true" />
            {place.location}
          </span>
        )}
        {place.domain && (
          <span className="flex items-center gap-2">
            <Globe size={16} className="text-blue-500" aria-hidden="true" />
            <a
              href={`https://${place.domain}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {place.domain}
            </a>
          </span>
        )}
      </div>
    </div>
  </li>
);

// --------------------------------------------------------------------------------
// TAG: ExperienceSection Component
// --------------------------------------------------------------------------------
const ExperienceSection: React.FC<ExperienceSectionProps> = ({ t }) => {
  // State สำหรับเก็บ Index ของแถบที่กำลังเปิดอยู่ (null = ปิดทั้งหมด)
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="journey" aria-labelledby="journey-title" className="mb-32 scroll-mt-24">
      <h2 id="journey-title" className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-12 text-center">
        {t.title}
      </h2>

      {/* ไทม์ไลน์เรียงจากใหม่ไปเก่า */}
      <ol className="max-w-4xl mx-auto space-y-4">
        {t.entries.map((entry, index) => {
          const isOpen = openIndex === index;
          const panelId = `journey-panel-${entry.id}`;

          return (
            <li key={entry.id} className="overflow-hidden">
              <h3>
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className={`
                    w-full flex justify-between items-center gap-4 p-6 text-left
                    bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm
                    border border-gray-200 dark:border-slate-700 shadow-lg
                    cursor-pointer transition-all duration-300
                    focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600
                    ${isOpen ? "rounded-t-2xl" : "rounded-2xl hover:shadow-xl"}
                  `}
                >
                  <span className="text-lg md:text-xl font-semibold text-slate-900 dark:text-white">
                    {entry.title}
                  </span>
                  <span className="sr-only"> – </span>
                  <span className="flex flex-shrink-0 items-center gap-4">
                    <span className="text-sm md:text-base font-medium text-blue-600 dark:text-blue-400">
                      <Period period={entry.period} />
                    </span>
                    {isOpen ? (
                      <Minus className="h-5 w-5 text-slate-600 dark:text-slate-300" aria-hidden="true" />
                    ) : (
                      <Plus className="h-5 w-5 text-slate-600 dark:text-slate-300" aria-hidden="true" />
                    )}
                  </span>
                </button>
              </h3>

              {/* เนื้อหาอยู่ใน DOM เสมอ (ให้ crawler/AI อ่านได้) แต่ซ่อนและ inert เมื่อพับ */}
              <motion.div
                id={panelId}
                inert={!isOpen}
                initial={false}
                animate={isOpen ? "open" : "collapsed"}
                variants={contentVariants}
                className="
                  overflow-hidden
                  bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm
                  border-x border-b border-gray-200 dark:border-slate-700
                  rounded-b-2xl shadow-inner
                "
              >
                <ul className="p-6 space-y-6">
                  {entry.places.map((place) => (
                    <PlaceItem key={place.id} place={place} />
                  ))}
                </ul>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export default ExperienceSection;
