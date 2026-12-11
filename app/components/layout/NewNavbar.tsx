// 📍 ที่อยู่ไฟล์: app/components/layout/NewNavbar.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle';
import { navItems, navLabels, type NavId } from '../../../data/nav';
import { pick } from '../../../lib/i18n';

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded';

// ข้อความเมนูแบบโค้ด: </ และ > ซ่อนจาก screen reader (accessible name คือคำอ่านได้เท่านั้น)
const CodeLabel = ({ label }: { label: string }) => (
  <>
    <span aria-hidden="true">&lt;/</span>
    {label}
    <span aria-hidden="true">&gt;</span>
  </>
);

// ตามที่ตกลง: /th ใช้ aria-label "home (หน้าหลัก)" ส่วน /en ใช้ข้อความที่เห็น (ไม่ใส่ aria-label)
const ariaLabelFor = (locale: string, item: (typeof navItems)[number]) =>
  locale === 'th' ? `${item.label} (${item.thGloss})` : undefined;

const HamburgerButton = ({
  isOpen,
  toggle,
  color,
  label,
}: {
  isOpen: boolean;
  toggle: () => void;
  color: string;
  label: string;
}) => (
  <motion.button
    type="button"
    onClick={toggle}
    className={`relative z-50 h-8 w-8 ${color} transition-colors ${focusRing}`}
    animate={isOpen ? 'open' : 'closed'}
    aria-label={label}
    aria-expanded={isOpen}
    aria-controls="mobile-menu"
  >
    <motion.span style={{ left: '50%', top: '35%', x: '-50%', y: '-50%' }} className="absolute h-0.5 w-6 bg-current" variants={{ open: { rotate: 45, top: '50%' }, closed: { rotate: 0, top: '35%' } }} transition={{ duration: 0.3, ease: 'easeInOut' }} />
    <motion.span style={{ left: '50%', top: '50%', x: '-50%', y: '-50%' }} className="absolute h-0.5 w-6 bg-current" variants={{ open: { opacity: 0 }, closed: { opacity: 1 } }} transition={{ duration: 0.1 }} />
    <motion.span style={{ left: '50%', top: '65%', x: '-50%', y: '-50%' }} className="absolute h-0.5 w-6 bg-current" variants={{ open: { rotate: -45, top: '50%' }, closed: { rotate: 0, top: '65%' } }} transition={{ duration: 0.3, ease: 'easeInOut' }} />
  </motion.button>
);

interface MenuProps {
  locale: string;
  hrefFor: (id: NavId) => string;
  activeId: NavId | null;
}

const MobileMenuOverlay = ({ locale, hrefFor, activeId, onClose }: MenuProps & { onClose: () => void }) => (
  <motion.nav
    id="mobile-menu"
    aria-label={pick(navLabels.mainNav, locale)}
    className="fixed inset-0 z-40 flex flex-col items-center justify-center space-y-8
               bg-white dark:bg-slate-950"
    initial={{ x: '-100%' }}
    animate={{ x: 0 }}
    exit={{ x: '-100%' }}
    transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
  >
    {navItems.map((item, index) => (
      <motion.div
        key={item.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.2 + index * 0.1 }}
      >
        <Link
          href={hrefFor(item.id)}
          onClick={onClose}
          aria-label={ariaLabelFor(locale, item)}
          aria-current={activeId === item.id ? 'location' : undefined}
          className={`font-mono text-3xl text-slate-900 transition-colors hover:text-blue-600 font-bold
                     dark:text-slate-50 dark:hover:text-blue-400 ${focusRing}`}
        >
          <CodeLabel label={item.label} />
        </Link>
      </motion.div>
    ))}
  </motion.nav>
);

const LanguageToggle = () => {
  const params = useParams();
  const pathname = usePathname();
  const currentLocale = params.locale as string;

  const getNewPath = (targetLocale: 'th' | 'en') => pathname.replace(`/${currentLocale}`, `/${targetLocale}`);

  const spring = { type: 'spring', stiffness: 700, damping: 30 } as const;

  const linkClasses = `relative z-10 w-10 text-center rounded-full px-3 py-1 transition-colors duration-200 ${focusRing}`;
  const activeText = 'text-slate-900 dark:text-slate-100';
  // slate-600 บน slate-200 ให้ contrast ≥ 4.5:1 (เดิม slate-500 = 3.86:1)
  const inactiveText = 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100';

  return (
    <div
      role="group"
      aria-label={pick(navLabels.languageNav, currentLocale)}
      className="flex items-center gap-1 font-mono font-bold text-sm
                  bg-slate-200 dark:bg-slate-800 rounded-full p-1 relative"
    >
      <motion.div
        className="absolute z-0 top-1 w-10 h-[calc(100%-8px)] bg-white dark:bg-slate-700 rounded-full shadow-sm"
        layout
        transition={spring}
        style={{ left: currentLocale === 'th' ? '4px' : '48px' }}
      />
      <Link
        href={getNewPath('th')}
        lang="th"
        hrefLang="th"
        aria-label={`TH, ${navLabels.langTh.th}`}
        aria-current={currentLocale === 'th' ? 'true' : undefined}
        className={`${linkClasses} ${currentLocale === 'th' ? activeText : inactiveText}`}
      >
        TH
      </Link>
      <Link
        href={getNewPath('en')}
        lang="en"
        hrefLang="en"
        aria-label={`EN, ${navLabels.langEn.en}`}
        aria-current={currentLocale === 'en' ? 'true' : undefined}
        className={`${linkClasses} ${currentLocale === 'en' ? activeText : inactiveText}`}
      >
        EN
      </Link>
    </div>
  );
};

const MenuLinks = ({
  locale,
  hrefFor,
  activeId,
  textColor,
  hoveredItem,
  setHoveredItem,
}: MenuProps & {
  textColor: string;
  hoveredItem: string | null;
  setHoveredItem: (id: string | null) => void;
}) => (
  <nav
    aria-label={pick(navLabels.mainNav, locale)}
    className="flex justify-center items-center gap-10"
    onMouseLeave={() => setHoveredItem(null)}
  >
    {navItems.map((item) => {
      const isHovered = hoveredItem === item.id;
      const isOtherHovered = hoveredItem !== null && !isHovered;
      const isActive = activeId === item.id;

      return (
        <Link
          key={item.id}
          href={hrefFor(item.id)}
          onMouseEnter={() => setHoveredItem(item.id)}
          aria-label={ariaLabelFor(locale, item)}
          aria-current={isActive ? 'location' : undefined}
          className={`
            relative transition-all duration-300 ease-out font-mono tracking-wide font-bold
            text-[17.6px]
            whitespace-nowrap
            ${textColor}
            ${isHovered || isActive ? 'opacity-100' : ''}
            ${isOtherHovered ? 'opacity-50' : ''}
            ${focusRing}
          `}
        >
          <CodeLabel label={item.label} />
        </Link>
      );
    })}
  </nav>
);

// === Component หลัก ===
export function NewNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<NavId | null>(null);
  const params = useParams();
  const pathname = usePathname();
  const locale = params.locale as string;
  const isHome = pathname === `/${locale}`;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // aria-current: ติดตาม section ที่อยู่กลางจอ (เฉพาะหน้าแรก)
  useEffect(() => {
    if (!isHome) return;
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id as NavId);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      setActiveId(null);
    };
  }, [isHome]);

  // ปิดเมนูมือถือด้วยปุ่ม Escape
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobileMenuOpen]);

  // หน้าอื่น (เช่น case study) ลิงก์กลับหน้าแรกพร้อม hash เช่น /th#work
  const hrefFor = (id: NavId) => `/${locale}#${id}`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-24">
      <motion.div
        className="absolute inset-0 bg-white/90 backdrop-blur-md shadow-lg shadow-black/5
                   dark:bg-slate-950/90"
        initial={{ opacity: 0 }}
        animate={{ opacity: scrolled ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      />

      <div className="relative z-50 pt-6 max-w-7xl mx-auto px-8 h-full grid grid-cols-3 items-center">
        {/* Slot 1: ซ้าย */}
        <div className="justify-self-start">
          <div className="hidden md:block">
            <ThemeToggle />
          </div>
          <div className="md:hidden">
            <HamburgerButton
              isOpen={isMobileMenuOpen}
              toggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              color="text-gray-900 dark:text-gray-100"
              label={pick(navLabels.menuToggle, locale)}
            />
          </div>
        </div>

        {/* Slot 2: กลาง */}
        <div className="justify-self-center">
          <div className="hidden md:flex">
            <MenuLinks
              locale={locale}
              hrefFor={hrefFor}
              activeId={activeId}
              textColor="text-gray-900 dark:text-gray-100"
              hoveredItem={hoveredItem}
              setHoveredItem={setHoveredItem}
            />
          </div>
          <div className="md:hidden">
            <AnimatePresence>
              {!isMobileMenuOpen && (
                <motion.div
                  initial={false}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                >
                  <ThemeToggle />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Slot 3: ขวา */}
        <div className="justify-self-end">
          <div className="hidden md:flex">
            <LanguageToggle />
          </div>
          <div className="md:hidden">
            <AnimatePresence>
              {!isMobileMenuOpen && (
                <motion.div
                  initial={false}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                >
                  <LanguageToggle />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile-Overlay-Layer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileMenuOverlay
            locale={locale}
            hrefFor={hrefFor}
            activeId={activeId}
            onClose={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </header>
  );
}
