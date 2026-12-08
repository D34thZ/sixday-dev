// 📍 scripts/capture-screenshots.mjs
// แคปภาพหน้าจอแรก (above the fold) ของเว็บผลงาน แล้วบันทึกเป็น .webp ใน public/images/work/
// ใช้งาน: npm run screenshots            (แคปทั้งหมด)
//         npm run screenshots -- 27speed (แคปเฉพาะ slug ที่ระบุ)
// ห้าม login / กรอกฟอร์ม / แก้ DOM ของเว็บต้นทาง — สคริปต์เพียงเปิดหน้า, คลิกปุ่มปิด cookie/popup (ถ้ามี) แล้วแคป

import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

// ===== แก้รายการที่นี่ =====
// stopOnRedirect : ถ้าหน้าถูก redirect ไป path/host อื่น ให้ข้ามและรายงาน (ไม่แคป)
// settleMs       : เวลารอหลังโหลดก่อนแคป (ค่าเริ่มต้น SETTLE_MS) — ใช้กับเว็บที่มีวิดีโอ/แอนิเมชันยาว
// hideSelectors  : CSS selector ที่ซ่อนด้วย display:none เฉพาะในเซสชันของ Playwright (ผ่าน addStyleTag)
//                  ใช้ซ่อน widget ลอย เช่น ปุ่มแชท เท่านั้น — ไม่แก้ DOM ของเว็บจริง
const SITES = [
  { slug: 'udautoglass', url: 'https://udautoglass.com', hideSelectors: ['.floating-contact-container'] },
  { slug: 'elixthailand', url: 'https://elixthailand.com' }, // ลอง settleMs: 5000 แล้ววิดีโอ hero เฟดเป็นสีดำ — ใช้ค่าเริ่มต้น 2 วินาที
  { slug: '27speed', url: 'https://27speed.com' },
  { slug: 'elix-warranty', url: 'https://warranty.elixthailand.com/check', stopOnRedirect: true },
];

const VIEWPORTS = [
  { name: 'desktop', context: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 } },
  {
    name: 'mobile',
    context: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  },
];

const OUT_DIR = path.resolve('public/images/work');
const WEBP_QUALITY = 85;
const SETTLE_MS = 2000;
const NAV_TIMEOUT = 45000;
const IDLE_TIMEOUT = 15000;

// ปุ่มปิด/ยอมรับ ที่อยู่ใน container แบบ cookie/consent/dialog เท่านั้น
const BANNER_CONTAINERS =
  '[id*="cookie" i], [class*="cookie" i], [id*="consent" i], [class*="consent" i], [role="dialog"], [role="alertdialog"]';
const ACCEPT_BUTTON = /^(accept( all)?|allow( all)?|agree|i agree|got it|ok(ay)?|ยอมรับ(ทั้งหมด)?|ตกลง)$/i;
const CLOSE_BUTTON = /^(close|dismiss|ปิด|×|✕|x)$/i;

// ปุ่มปฏิเสธ cookie (เลือกก่อน — ไม่ยอมรับแทนเจ้าของเว็บ/ผู้ใช้โดยไม่จำเป็น)
const REJECT_BUTTON = /^(reject( all)?|decline|deny|necessary only|only necessary|ปฏิเสธ(ทั้งหมด)?|ไม่ยอมรับ)$/i;

async function visibleButtonByLabel(scope, regex) {
  const buttons = scope.locator('button, [role="button"], a');
  const n = await buttons.count();
  for (let i = 0; i < n; i++) {
    const b = buttons.nth(i);
    const label = ((await b.innerText().catch(() => '')) || (await b.getAttribute('aria-label').catch(() => '')) || '').trim();
    if (regex.test(label) && (await b.isVisible().catch(() => false))) return { b, label };
  }
  return null;
}

async function dismissPopups(page) {
  const clicked = [];
  const containers = page.locator(BANNER_CONTAINERS);
  const hasCookieText = await page
    .getByText(/cookie|คุกกี้/i)
    .first()
    .isVisible()
    .catch(() => false);

  // 1) ถ้าหน้าพูดถึง cookie ให้หาปุ่มปฏิเสธทั้งหน้าก่อน แล้วค่อยหา container ของ banner
  const bannerScopes = [];
  const n = await containers.count();
  for (let i = 0; i < n; i++) {
    if (await containers.nth(i).isVisible().catch(() => false)) bannerScopes.push(containers.nth(i));
  }
  const wideScopes = hasCookieText ? [page.locator('body'), ...bannerScopes] : bannerScopes;
  // ลำดับ: ปฏิเสธ → ยอมรับ → ปุ่มปิด (ปุ่มปิดหาเฉพาะใน container ของ banner/dialog ไม่หาทั้งหน้า)
  const stages = [
    [REJECT_BUTTON, wideScopes],
    [ACCEPT_BUTTON, wideScopes],
    [CLOSE_BUTTON, bannerScopes],
  ];
  for (const [regex, scopes] of stages) {
    if (clicked.length) break;
    for (const scope of scopes) {
      const hit = await visibleButtonByLabel(scope, regex);
      if (hit) {
        await hit.b.click({ timeout: 3000 }).catch(() => {});
        clicked.push(hit.label);
        break;
      }
    }
  }
  if (clicked.length) await page.waitForTimeout(500);

  // ยังมี cookie banner / dialog ที่มองเห็นอยู่หรือไม่
  let remaining = 0;
  for (let i = 0; i < (await containers.count()); i++) {
    if (await containers.nth(i).isVisible().catch(() => false)) remaining++;
  }
  const cookieTextStillVisible = await page
    .getByText(/cookie|คุกกี้/i)
    .first()
    .isVisible()
    .catch(() => false);
  return { clicked, remaining, cookieTextStillVisible };
}

async function meta(page) {
  return page.evaluate(() => ({
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content ?? null,
    ogTitle: document.querySelector('meta[property="og:title"]')?.content ?? null,
    ogDescription: document.querySelector('meta[property="og:description"]')?.content ?? null,
    lang: document.documentElement.lang || null,
  }));
}

function sameTarget(a, b) {
  const ua = new URL(a);
  const ub = new URL(b);
  return ua.host === ub.host && ua.pathname.replace(/\/$/, '') === ub.pathname.replace(/\/$/, '');
}

const only = process.argv.slice(2);
const sites = only.length ? SITES.filter((s) => only.includes(s.slug)) : SITES;

await fs.mkdir(OUT_DIR, { recursive: true });
const browser = await chromium.launch();
const report = [];

for (const site of sites) {
  for (const vp of VIEWPORTS) {
    const entry = { slug: site.slug, viewport: vp.name, url: site.url };
    const context = await browser.newContext(vp.context);
    const page = await context.newPage();
    try {
      const res = await page.goto(site.url, { waitUntil: 'load', timeout: NAV_TIMEOUT });
      entry.status = res?.status() ?? null;
      // บางเว็บมี analytics/ads ยิง request ต่อเนื่องจน networkidle ไม่เกิด — รอได้สูงสุด IDLE_TIMEOUT แล้วไปต่อ (บันทึกไว้ในรายงาน)
      entry.networkidle = await page
        .waitForLoadState('networkidle', { timeout: IDLE_TIMEOUT })
        .then(() => true)
        .catch(() => false);
      entry.finalUrl = page.url();
      if (site.stopOnRedirect && !sameTarget(site.url, entry.finalUrl)) {
        entry.result = 'SKIPPED: redirected';
        report.push(entry);
        continue;
      }
      if (entry.status && entry.status >= 400) {
        entry.result = `SKIPPED: HTTP ${entry.status}`;
        report.push(entry);
        continue;
      }
      entry.popups = await dismissPopups(page);
      if (site.hideSelectors?.length) {
        await page.addStyleTag({ content: `${site.hideSelectors.join(', ')} { display: none !important; }` });
      }
      await page.waitForTimeout(site.settleMs ?? SETTLE_MS);
      if (vp.name === 'desktop') entry.meta = await meta(page);

      const png = await page.screenshot({ type: 'png', fullPage: false });
      const file = path.join(OUT_DIR, `${site.slug}-${vp.name}.webp`);
      const info = await sharp(png).webp({ quality: WEBP_QUALITY }).toFile(file);
      entry.file = path.relative(process.cwd(), file).replaceAll('\\', '/');
      entry.size = `${info.width}x${info.height}`;
      entry.bytes = info.size;
      entry.result = 'OK';
    } catch (err) {
      entry.result = `FAILED: ${err.message.split('\n')[0]}`;
    } finally {
      await context.close();
    }
    report.push(entry);
  }
}

await browser.close();
console.log(JSON.stringify(report, null, 2));
if (report.some((r) => r.result !== 'OK')) process.exitCode = 1;
