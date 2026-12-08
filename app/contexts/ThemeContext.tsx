// 📍 ที่อยู่ไฟล์: app/contexts/ThemeContext.tsx
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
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

export function CustomThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    // 1. (สำหรับ SSR) คืนค่า 'system' เพื่อป้องกัน Mismatch
    if (typeof window === 'undefined') {
      return 'system';
    }
    // 2. (สำหรับ Client) อ่านค่าจาก localStorage
    return readStoredTheme() || 'system';
  });
  
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    // 3. เมื่อ state 'theme' เปลี่ยน
    const root = window.document.documentElement;
    let actualTheme: 'light' | 'dark';

    if (theme === 'system') {
      // 4. ตรวจสอบ 'system'
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
      actualTheme = systemTheme.matches ? 'dark' : 'light';
    } else {
      actualTheme = theme;
    }
    
    // 5. อัปเดต <html> และ state
    root.classList.remove('light', 'dark');
    root.classList.add(actualTheme);
    setResolvedTheme(actualTheme);
    
    // 6. บันทึกลง localStorage (ถ้าไม่ใช่ 'system')
    try {
      if (theme !== 'system') {
        localStorage.setItem(LOCAL_STORAGE_KEY, theme);
      } else {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
      }
    } catch {
      // localStorage ใช้ไม่ได้ (เช่น private mode) — ข้าม
    }
    
    // 7. เพิ่ม Listener เพื่อตรวจจับการเปลี่ยนแปลง 'system'
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (theme === 'system') {
        const newActualTheme = e.matches ? 'dark' : 'light';
        root.classList.remove('light', 'dark');
        root.classList.add(newActualTheme);
        setResolvedTheme(newActualTheme);
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);

  }, [theme]); // <-- ทำงานทุกครั้งที่ 'theme' (light, dark, system) เปลี่ยน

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