"use client";

// 📍 ที่อยู่ไฟล์: app/components/work/ProjectCard.tsx

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { CardProject } from "../../../data/projects";

const MotionLink = motion.create(Link);

// (Animation Variants คงเดิม)
// --------------------------------------------------------------------------------
const categoryTextVariants = {
  initial: { y: 0, opacity: 1 },
  hover: { y: "-100%", opacity: 0 },
};
const showProjectTextVariants = {
  initial: { y: "100%", opacity: 0 },
  hover: { y: 0, opacity: 1 },
};
// --------------------------------------------------------------------------------

// Type สำหรับคำแปล
type CardTranslations = {
  showProject: string;
  categories: {
    fullStack: string;
    uiUx: string;
    data: string;
  };
};

interface ProjectCardProps {
  project: CardProject;
  href: string;
  tCard: CardTranslations;
}

// ลายการ์ดผูกกับตัวผลงาน (ไม่ใช่ลำดับหลังกรอง): ผลงานเด่นกว้าง 2 คอลัมน์ (16:9) ที่เหลือ 4:3
const cardStyleFor = (project: CardProject) =>
  project.featured ? "col-span-1 md:col-span-2 aspect-video" : "col-span-1 aspect-[4/3]";

const ProjectCard: React.FC<ProjectCardProps> = ({ project, href, tCard }) => {
  const transition = { duration: 0.3, ease: "easeInOut" } as const;

  return (
    <MotionLink
      href={href}
      className={`${cardStyleFor(project)} relative overflow-hidden rounded-2xl group cursor-pointer shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`}
      initial="initial"
      whileHover="hover"
      layout
    >
      {/* TAG: Background Image */}
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        sizes={project.featured ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
        className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
      />

      {/* TAG: Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      {/* TAG: Text Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 text-white">
        <h3 className="text-xl md:text-2xl font-bold mb-1 line-clamp-2">{project.name}</h3>
        <p className="text-sm text-slate-200 line-clamp-2">{project.summary}</p>

        {/* TAG: Animated Text Container (The "Stage") */}
        <div className="relative h-6 overflow-hidden mt-2">
          {/* Text 1: Category (ที่แสดงผลตอนแรก) */}
          <motion.div className="absolute inset-0" variants={categoryTextVariants} transition={transition}>
            <p className="text-sm md:text-base text-slate-200">{tCard.categories[project.categoryKey]}</p>
          </motion.div>

          {/* Text 2: View case study (ที่แสดงตอน Hover) */}
          <motion.div
            className="absolute inset-0 flex items-center gap-2"
            variants={showProjectTextVariants}
            transition={transition}
          >
            <p className="text-sm md:text-base font-semibold">{tCard.showProject}</p>
            <ArrowRight size={18} aria-hidden="true" />
          </motion.div>
        </div>
      </div>
    </MotionLink>
  );
};

export default ProjectCard;
