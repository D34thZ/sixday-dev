// 📍 ที่อยู่ไฟล์: app/contexts/ThemeContext.tsx
'use client';

import React, { createContext, useContext, useState, useEffect, useSyncExternalStore } from 'react';
import { siteConfig } from '../../lib/siteConfig';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: 'light' | 'dark'; // ธีมที่แท้จริง (หลัง 'system' ถูกแปลง)
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = siteConfig.themeStorageKey;
const LEGACY_STORAGE_KEY = siteConfig.legacyThemeStorageKey;

// อ่านค่า theme และย้ายค่าจาก key เดิม (ถ้ามี) มาไว้ key ใหม่
function readStoredTheme(): Theme | null {
  try {
    let stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!stored && legacy) {
      localStorage.setItem(LOCAL_STORAGE_KEY, legacy);
      stored = legacy;
    }
    if (legacy !== null) localStorage.removeItem(LEGACY_STORAGE_KEY);
    return stored as Theme | null;
  } catch {
    return null;
  }
}

const DARK_QUERY = '(prefers-color-scheme: dark)';

// ธีมของระบบ (prefers-color-scheme) เป็น external store — server snapshot เป็น light เหมือนค่าเริ่มต้นเดิม
function subscribeSystemDark(onChange: () => void) {
  const mq = window.matchMedia(DARK_QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}
const getSystemDark = () => window.matchMedia(DARK_QUERY).matches;
const getServerSystemDark = () => false;

export function CustomThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    // 1. (สำหรับ SSR) คืนค่า 'system' เพื่อป้องกัน Mismatch
    if (typeof window === 'undefined') {
      return 'system';
    }
    // 2. (สำหรับ Client) อ่านค่าจาก localStorage
    return readStoredTheme() || 'system';
  });
  
  const systemDark = useSyncExternalStore(subscribeSystemDark, getSystemDark, getServerSystemDark);
  // ธีมที่แท้จริง คำนวณตอน render (ไม่เก็บเป็น state)
  const resolvedTheme: 'light' | 'dark' = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;

  useEffect(() => {
    // เมื่อ 'theme' หรือธีมของระบบเปลี่ยน: อัปเดต class บน <html> และบันทึก localStorage
    const root = window.document.documentElement;
    // อ่านจาก matchMedia ตรง ๆ (ไม่ใช้ค่า server snapshot ตอน hydrate) เพื่อไม่ให้ class ผิดชั่วคราว
    const actualTheme: 'light' | 'dark' =
      theme === 'system' ? (getSystemDark() ? 'dark' : 'light') : theme;

    root.classList.remove('light', 'dark');
    root.classList.add(actualTheme);

    // บันทึกลง localStorage (ถ้าไม่ใช่ 'system')
    try {
      if (theme !== 'system') {
        localStorage.setItem(LOCAL_STORAGE_KEY, theme);
      } else {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
      }
    } catch {
      // localStorage ใช้ไม่ได้ (เช่น private mode) — ข้าม
    }
  }, [theme, systemDark]); // <-- ทำงานทุกครั้งที่ 'theme' (light, dark, system) เปลี่ยน

  const value = {
    theme,
    setTheme,
    resolvedTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// Hook สำหรับให้ Component อื่นๆ เรียกใช้
export const useCustomTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useCustomTheme must be used within a CustomThemeProvider');
  }
  return context;
};