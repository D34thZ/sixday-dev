// 📍 lib/placeholder.ts
// ข้อมูลที่เจ้าของยังไม่ได้ยืนยันใช้รูปแบบ "[รอยืนยัน: …]", "[ตัวเลข: …]", "[ปี: …]"
// ห้ามแสดงบนหน้าเว็บ/JSON-LD/metadata/OG/llms.txt — ใช้ helper นี้ตรวจแล้วซ่อนส่วนนั้นแทน

const MARKERS = ['[รอยืนยัน', '[ตัวเลข', '[ปี'];

/** true เมื่อค่าว่าง ไม่มีข้อมูล หรือขึ้นต้นด้วย placeholder */
export function isPlaceholder(value: string | null | undefined): boolean {
  if (value == null) return true;
  const v = value.trim();
  return v === '' || MARKERS.some((m) => v.startsWith(m));
}

/** true เมื่อมี placeholder แทรกอยู่ที่ใดก็ได้ในข้อความ */
export function containsPlaceholder(value: string | null | undefined): boolean {
  if (value == null) return true;
  return value.trim() === '' || MARKERS.some((m) => value.includes(m));
}

/** กรองรายการข้อความ เหลือเฉพาะที่มีข้อมูลจริง */
export function withoutPlaceholders(items: string[]): string[] {
  return items.filter((i) => !isPlaceholder(i));
}
