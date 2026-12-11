// 📍 scripts/optimize-images.mjs
// แปลงรูปผลงาน/โลโก้เป็น WebP ขนาดพอดีกับที่แสดง (ไม่ครอป ไม่แก้ภาพ) และสร้าง favicon.ico ที่ถูกต้อง
// หมายเหตุ: ต้นฉบับ (job-details-page.jpg, zeal-home-desktop.jpg, about-us-page.jpg, dashboard-qr-print.jpg,
// booking-step2-calendar.jpg, logo_tbi.jpg) ถูกลบออกจาก public/images แล้วหลังแปลงเสร็จ — ดูได้จาก git history
// (commit ก่อนหน้า chore: remove unused original images) สคริปต์นี้เก็บไว้เป็นบันทึกวิธีแปลง ใช้ซ้ำได้เมื่อมีรูปต้นฉบับใหม่

import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const IMG = path.resolve('public/images');
const WORK_MAX_WIDTH = 1440; // กว้างสุดที่หน้า case study/การ์ดต้องใช้ (ที่ DPR 1.5–2 บนคอนเทนเนอร์ ~900px)
const WORK_QUALITY = 82;

// [ไฟล์ต้นฉบับ, ไฟล์ปลายทางใน public/images/work]
const WORK = [
  ['job-details-page.jpg', 'jobesan-desktop.webp'],
  ['zeal-home-desktop.jpg', 'zeal-protech-desktop.webp'],
  ['about-us-page.jpg', 'uda-website-desktop.webp'],
  ['dashboard-qr-print.jpg', 'zeal-warranty-desktop.webp'],
  ['booking-step2-calendar.jpg', 'ud-auto-glass-booking-desktop.webp'],
];

// โลโก้แสดงที่ 64px (≈128px ที่ DPR 2) — ย่อเป็น 128px
const LOGOS = [
  ['logo_tbi.jpg', 'logo-tbi.webp'],
  ['logo-udg.png', 'logo-udg.webp'],
  ['logo-uda.png', 'logo-uda.webp'],
  ['logo-roma.png', 'logo-roma.webp'],
  ['logo-jood3jood.jpg', 'logo-jood3jood.webp'],
];

const report = [];

async function convert(src, dest, opts) {
  const input = path.join(IMG, src);
  const before = (await fs.stat(input)).size;
  const pipeline = sharp(input).resize({ width: opts.width, withoutEnlargement: true, fit: 'inside', height: opts.height });
  const info = await pipeline.webp({ quality: opts.quality }).toFile(dest);
  report.push({ from: src, to: path.relative('public', dest).replaceAll('\\', '/'), size: `${info.width}x${info.height}`, before: Math.round(before / 1024) + 'KB', after: Math.round(info.size / 1024) + 'KB' });
}

await fs.mkdir(path.join(IMG, 'work'), { recursive: true });
await fs.mkdir(path.join(IMG, 'logos'), { recursive: true });

for (const [src, out] of WORK) await convert(src, path.join(IMG, 'work', out), { width: WORK_MAX_WIDTH, quality: WORK_QUALITY });
for (const [src, out] of LOGOS) await convert(src, path.join(IMG, 'logos', out), { width: 128, height: 128, quality: 90 });
await convert('code-bg-light.png', path.join(IMG, 'code-bg-light.webp'), { width: 1200, quality: 80 });

// favicon.ico เดิมเป็นไฟล์ PNG 460×460 (278 KB) ที่ตั้งชื่อนามสกุล .ico — สร้าง ICO จริงที่ฝัง PNG 16/32/48 (ภาพเดิม ย่อเท่านั้น)
const FAV_SRC = path.resolve('app/favicon-source.png');
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(FAV_SRC).resize(s, s, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png({ compressionLevel: 9 }).toBuffer()));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = pngs.map((png, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(sizes[i], 0);
  e.writeUInt8(sizes[i], 1);
  e.writeUInt8(0, 2);
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(png.length, 8);
  e.writeUInt32LE(offset, 12);
  offset += png.length;
  return e;
});
const ico = Buffer.concat([header, ...entries, ...pngs]);
await fs.writeFile(path.resolve('app/favicon.ico'), ico);
report.push({ from: 'app/favicon.ico (PNG 460x460)', to: 'app/favicon.ico (ICO 16/32/48)', size: sizes.join('/'), before: '278KB', after: Math.round(ico.length / 1024 * 10) / 10 + 'KB' });

console.table(report);
