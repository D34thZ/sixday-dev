// 📍 lib/og.tsx
// สร้างรูป Open Graph (1200×630) ด้วย next/og — ฟอนต์ Noto Sans Thai (OFL) อ่านจากไฟล์ใน repo
// เพราะฟอนต์ default ของ next/og ไม่มีตัวอักษรไทย

import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { siteConfig } from './siteConfig';

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

const fontDir = path.join(process.cwd(), 'assets', 'fonts', 'noto-sans-thai');
const loadFont = (file: string) => readFile(path.join(fontDir, file));

interface OgProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export async function renderOg({ eyebrow, title, subtitle }: OgProps) {
  const [thai400, thai700, latin400, latin700] = await Promise.all([
    loadFont('noto-sans-thai-thai-400-normal.woff'),
    loadFont('noto-sans-thai-thai-700-normal.woff'),
    loadFont('noto-sans-thai-latin-400-normal.woff'),
    loadFont('noto-sans-thai-latin-700-normal.woff'),
  ]);

  const titleSize = title.length > 60 ? 54 : title.length > 36 ? 64 : 76;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #0b1220 0%, #111c33 60%, #1d2d52 100%)',
          color: '#f8fafc',
          fontFamily: 'Noto Sans Thai',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, fontWeight: 700, letterSpacing: 6, color: '#60a5fa' }}>
          {eyebrow}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', fontSize: titleSize, fontWeight: 700, lineHeight: 1.25 }}>{title}</div>
          {subtitle ? (
            <div style={{ display: 'flex', fontSize: 34, fontWeight: 400, lineHeight: 1.4, color: '#cbd5e1' }}>
              {subtitle}
            </div>
          ) : null}
        </div>
        <div style={{ display: 'flex', fontSize: 28, fontWeight: 400, color: '#94a3b8' }}>
          {siteConfig.url.replace(/^https?:\/\//, '')}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Noto Sans Thai', data: latin400, weight: 400, style: 'normal' },
        { name: 'Noto Sans Thai', data: thai400, weight: 400, style: 'normal' },
        { name: 'Noto Sans Thai', data: latin700, weight: 700, style: 'normal' },
        { name: 'Noto Sans Thai', data: thai700, weight: 700, style: 'normal' },
      ],
    }
  );
}
