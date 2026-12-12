import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// eslint-config-next 16 เป็น flat config โดยตรง (ไม่ต้องผ่าน FlatCompat)
const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
  },
  
  // --- TAG: [THE-FIX] (1/1) ------------------------------
  // นี่คือการ "ปิด" คำเตือนเรื่อง <img> (no-img-element)
  // เราเพิ่ม Object ใหม่นี้เข้าไปใน Array
  {
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
  // --- จบการแก้ไข --------------------------------------
];

export default eslintConfig;