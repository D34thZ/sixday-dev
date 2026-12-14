// scripts/smoke-test.mjs
// Smoke test ของเว็บจริง/พรีวิว — ไม่ใช้ dependency เพิ่ม (fetch ของ Node)
// ใช้: node scripts/smoke-test.mjs [baseUrl]   (ค่าเริ่มต้น https://sixnine.dev)
// exit code ไม่เป็น 0 ถ้ามีข้อใดไม่ผ่าน

import { readFileSync, existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const base = (process.argv[2] || 'https://sixnine.dev').replace(/\/+$/, '');
const LOCALES = ['th', 'en'];
const CV_PATH = 'cv/Kritsada-Khunon-CV.pdf';

// ข้อความไทยที่อนุญาตให้อยู่ในหน้า /en (ชื่อภาษาในตัวสลับภาษา ฯลฯ)
// ชื่อภาษาในตัวสลับภาษา + ชื่อบริษัท/ชื่อเฉพาะที่เป็นภาษาไทยในไทม์ไลน์ (ทเ = ตัวย่อบนไอคอน)
const THAI_ALLOWLIST = ['ภาษาไทย', 'ทิตาคลินิก เวชกรรม', 'โรมาคลินิก เวชกรรม', 'จุด3จุด', 'ทเ'];
const PLACEHOLDERS = ['[รอยืนยัน', '[ตัวเลข', '[ปี'];
const FORBIDDEN = [/github\.com\/sixday-dev/i, /chris/i];

const slugs = [...readFileSync(join(root, 'data/projects.ts'), 'utf8').matchAll(/\bslug:\s*'([^']+)'/g)].map((m) => m[1]);

const results = [];
const record = (group, name, ok, detail = '') => results.push({ group, name, ok, detail });
const check = (group, name, cond, detail = '') => record(group, name, !!cond, cond ? '' : detail);

const get = async (path, init = {}) => {
  try {
    const res = await fetch(base + path, { redirect: 'manual', ...init });
    return res;
  } catch (e) {
    return { status: 0, error: String(e), headers: new Headers(), text: async () => '', arrayBuffer: async () => new ArrayBuffer(0) };
  }
};

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&nbsp;/g, ' ');
const stripTags = (s) => decode(s.replace(/<span aria-hidden="true"[^>]*>[\s\S]*?<\/span>/g, '').replace(/<[^>]*>/g, ' '));
const norm = (s) => s.replace(/[•\s]+/g, '');
const stripScripts = (html) => html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
const pathOf = (u) => new URL(u, base).pathname;

// ---------- 1. routes ----------
const pagePaths = [];
for (const l of LOCALES) {
  pagePaths.push(`/${l}`);
  for (const s of slugs) pagePaths.push(`/${l}/work/${s}`);
}

const R = '1 route';
{
  const r = await get('/');
  const loc = r.headers.get('location') || '';
  check(R, '/ → 200 หรือ redirect ไป /th|/en', r.status === 200 || (r.status >= 300 && r.status < 400 && /^(https?:\/\/[^/]+)?\/(th|en)\/?$/.test(loc)), `status ${r.status} location ${loc}`);
  const t = await get('/th/');
  const tl = t.headers.get('location') || '';
  check(R, '/th/ → 308 → /th', t.status === 308 && pathOf(tl) === '/th', `status ${t.status} location ${tl}`);
}

const pages = {}; // path -> html
await Promise.all(
  pagePaths.map(async (p) => {
    const r = await get(p);
    const html = r.status === 200 ? await r.text() : '';
    pages[p] = html;
    check(R, `${p} → 200`, r.status === 200, `status ${r.status}${r.error ? ' ' + r.error : ''}`);
  }),
);

const texts = {};
for (const p of ['/sitemap.xml', '/robots.txt', '/llms.txt']) {
  const r = await get(p);
  texts[p] = r.status === 200 ? await r.text() : '';
  check(R, `${p} → 200`, r.status === 200 && texts[p].length > 0, `status ${r.status}`);
}

const cvLocal = join(root, 'public', CV_PATH);
if (existsSync(cvLocal)) {
  const r = await get('/' + CV_PATH);
  const buf = r.status === 200 ? Buffer.from(await r.arrayBuffer()) : Buffer.alloc(0);
  check(R, `/${CV_PATH} → 200 pdf ขนาดตรงไฟล์ในเครื่อง`, r.status === 200 && /pdf/.test(r.headers.get('content-type') || '') && buf.length === statSync(cvLocal).size, `status ${r.status}, ${buf.length} bytes, local ${statSync(cvLocal).size}`);
} else {
  record(R, `/${CV_PATH} (ข้าม: ไม่มีไฟล์ในเครื่อง)`, true);
}

// รูป OG ของทุกหน้า
for (const p of pagePaths) {
  const m = pages[p].match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/);
  if (!m) {
    check(R, `${p} og:image`, false, 'ไม่พบ og:image');
    continue;
  }
  const url = decode(m[1]);
  let res;
  try {
    res = await fetch(url, { redirect: 'follow' });
  } catch {
    res = { status: 0, headers: new Headers() };
  }
  const ct = res.headers.get('content-type') || '';
  check(R, `${p} og:image → 200 image`, res.status === 200 && ct.startsWith('image/'), `status ${res.status} type ${ct} (${url})`);
}

// ---------- 2. canonical + hreflang ----------
const C = '2 canonical/hreflang';
const seo = {};
for (const p of pagePaths) {
  const html = pages[p];
  const canon = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const alts = {};
  for (const m of html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)) alts[m[1]] = m[2];
  seo[p] = { canon, alts };
  const [, , ...rest] = p.split('/');
  const tail = rest.length ? '/' + rest.join('/') : '';
  const ok =
    canon && pathOf(canon) === p &&
    alts.th && pathOf(alts.th) === `/th${tail}` &&
    alts.en && pathOf(alts.en) === `/en${tail}` &&
    alts['x-default'] && pathOf(alts['x-default']) === `/th${tail}` &&
    new Set([canon, ...Object.values(alts)].map((u) => new URL(u).origin)).size === 1;
  check(C, `${p} canonical=ตัวเอง, hreflang th/en/x-default`, ok, JSON.stringify({ canon, alts }));
}
for (const p of pagePaths) {
  const { alts } = seo[p];
  if (!alts) continue;
  const back = ['th', 'en'].every((l) => {
    const t = seo[pathOf(alts[l] || '')];
    return t && t.alts && Object.values(t.alts).map(pathOf).includes(p);
  });
  check(C, `${p} hreflang ชี้ถึงกันสองทาง`, back, 'หน้าปลายทางไม่ชี้กลับ');
}

// ---------- 3. h1 + html lang ----------
const H = '3 h1/lang';
for (const p of pagePaths) {
  const body = stripScripts(pages[p]);
  const h1 = (body.match(/<h1[\s>]/g) || []).length;
  check(H, `${p} มี h1 แค่ 1 อัน`, h1 === 1, `พบ ${h1}`);
  const lang = pages[p].match(/<html[^>]*\slang="([^"]*)"/)?.[1];
  check(H, `${p} <html lang> = ${p.split('/')[1]}`, lang === p.split('/')[1], `lang="${lang}"`);
}

// ---------- 4. placeholder ----------
const P = '4 placeholder';
const hasPh = (s) => PLACEHOLDERS.filter((x) => s.includes(x));
for (const p of pagePaths) check(P, `${p} ไม่มี placeholder`, hasPh(pages[p]).length === 0, hasPh(pages[p]).join(', '));
for (const p of ['/llms.txt', '/sitemap.xml']) check(P, `${p} ไม่มี placeholder`, hasPh(texts[p]).length === 0, hasPh(texts[p]).join(', '));

// ---------- 5. ไม่มีไทยในหน้า /en ----------
const T = '5 ไม่มีไทยใน /en';
for (const p of pagePaths.filter((x) => x.startsWith('/en'))) {
  let body = stripScripts(pages[p]).replace(/<!--[\s\S]*?-->/g, '');
  const ld = [...pages[p].matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n');
  let all = body + '\n' + ld;
  for (const a of THAI_ALLOWLIST) all = all.split(a).join('');
  const found = [...new Set(all.match(/[฀-๿]+/g) || [])];
  check(T, `${p} ไม่มีตัวอักษรไทย (นอก allowlist)`, found.length === 0, found.slice(0, 5).join(' | '));
}

// ---------- 6. JSON-LD + FAQ ----------
const J = '6 JSON-LD/FAQ';
const nodesOf = (v) => (Array.isArray(v) ? v.flatMap(nodesOf) : v && typeof v === 'object' ? [v, ...nodesOf(v['@graph'] || [])] : []);
for (const p of pagePaths) {
  const blocks = [...pages[p].matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  let parsed = [];
  let err = '';
  for (const b of blocks) {
    try {
      parsed.push(JSON.parse(b));
    } catch (e) {
      err = String(e.message);
    }
  }
  check(J, `${p} JSON-LD parse ได้ (${blocks.length} บล็อก)`, blocks.length > 0 && !err, err || 'ไม่มี JSON-LD');

  const faq = parsed.flatMap(nodesOf).filter((n) => n['@type'] === 'FAQPage');
  const details = [...pages[p].matchAll(/<details[\s\S]*?<\/details>/g)].map((m) => m[0]);
  if (!faq.length && !details.length) continue;
  const schemaQA = faq.flatMap((f) => f.mainEntity || []).map((q) => [norm(q.name || ''), norm(q.acceptedAnswer?.text || '')]);
  const pageQA = details.map((d) => {
    const q = d.match(/<summary[\s\S]*?<\/summary>/)?.[0] || '';
    return [norm(stripTags(q)), norm(stripTags(d.replace(q, '')))];
  });
  const same = schemaQA.length === pageQA.length && schemaQA.every(([q, a], i) => q === pageQA[i][0] && a === pageQA[i][1]);
  check(J, `${p} FAQ บนหน้าตรงกับ FAQPage schema (${pageQA.length} ข้อ)`, same, `หน้า ${pageQA.length} ข้อ / schema ${schemaQA.length} ข้อ`);
}

// ---------- 7. คำต้องห้าม ----------
const F = '7 คำต้องห้าม';
const bodies = { ...pages, '/llms.txt': texts['/llms.txt'], '/sitemap.xml': texts['/sitemap.xml'] };
for (const [p, s] of Object.entries(bodies)) {
  const hit = FORBIDDEN.filter((re) => re.test(s)).map(String);
  check(F, `${p} ไม่มี github.com/sixday-dev, chris`, hit.length === 0, hit.join(', '));
}

// ---------- รายงาน ----------
console.log(`Smoke test: ${base}\n`);
let group = '';
for (const r of results) {
  if (r.group !== group) {
    group = r.group;
    console.log(`\n[${group}]`);
  }
  console.log(`  ${r.ok ? '✓ ผ่าน ' : '✗ ไม่ผ่าน'} ${r.name}${r.ok || !r.detail ? '' : `\n        → ${r.detail}`}`);
}
const failed = results.filter((r) => !r.ok).length;
console.log(`\nรวม ${results.length} ข้อ: ผ่าน ${results.length - failed}, ไม่ผ่าน ${failed}`);
process.exit(failed ? 1 : 0);
