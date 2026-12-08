// 📍 ที่อยู่ไฟล์: app/components/ThemeScript.tsx
'use client';

// (ไฟล์นี้ตั้งใจให้เป็น 'use client' แต่จะถูกใช้ใน Server Component)
// เราใช้ 'dangerouslySetInnerHTML' เพื่อฝังสคริปต์ที่รันทันที

import { siteConfig } from '../../lib/siteConfig';

const LOCAL_STORAGE_KEY = siteConfig.themeStorageKey;
const LEGACY_STORAGE_KEY = siteConfig.legacyThemeStorageKey;

// นี่คือโค้ด JavaScript ที่จะถูกฝังใน <head>
const immediateScript = `
(function() {
  try {
    var theme = localStorage.getItem('${LOCAL_STORAGE_KEY}');
    var legacy = localStorage.getItem('${LEGACY_STORAGE_KEY}');
    // ย้ายค่าจาก key เดิม (ถ้ายังไม่มี key ใหม่) แล้วลบ key เดิมทิ้ง
    if (!theme && legacy) {
      localStorage.setItem('${LOCAL_STORAGE_KEY}', legacy);
      theme = legacy;
    }
    if (legacy !== null) localStorage.removeItem('${LEGACY_STORAGE_KEY}');
    var root = document.documentElement;
    
    if (theme) {
      // 1. ถ้ามีค่าใน localStorage (light/dark)
      root.classList.add(theme);
    } else {
      // 2. ถ้าไม่มี (เป็น 'system' หรือเข้าครั้งแรก)
      var systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
      if (systemTheme.matches) {
        root.classList.add('dark');
      } else {
        root.classList.add('light');
      }
    }
  } catch (e) {
    console.warn('Failed to set initial theme:', e);
  }
})();
`;

export function ThemeScript() {
  return (
    <script
      id="theme-script"
      dangerouslySetInnerHTML={{ __html: immediateScript }}
    />
  );
}