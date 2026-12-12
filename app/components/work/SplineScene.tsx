"use client";

// 📍 app/components/work/SplineScene.tsx
// โหลดฉาก 3D แบบ lazy: next/dynamic (ssr:false) และเริ่มโหลดเมื่อเลื่อนเข้าใกล้เท่านั้น
// ไม่แตะ logic ภายในของ Spline — ปรับเฉพาะวิธีโหลดและ placeholder ขนาดคงที่ระหว่างโหลด

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const Spline = dynamic(() => import("@splinetool/react-spline"), { ssr: false });

interface SplineSceneProps {
  scene: string;
  loadingLabel: string;
}

const subscribeNoop = () => () => {};

export default function SplineScene({ scene, loadingLabel }: SplineSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  // เบราว์เซอร์ที่ไม่มี IntersectionObserver โหลดทันที (server = false กัน hydration mismatch)
  const noObserver = useSyncExternalStore(
    subscribeNoop,
    () => typeof IntersectionObserver === "undefined",
    () => false
  );
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (noObserver) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [noObserver]);

  return (
    // ฉาก 3D เป็นของตกแต่ง — ซ่อนจาก screen reader; ขนาดคงที่ (h-full ของคอนเทนเนอร์) กัน CLS
    <div ref={ref} aria-hidden="true" className="relative w-full h-full">
      {(near || noObserver) && <Spline scene={scene} onLoad={() => setLoaded(true)} />}
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center text-slate-500 dark:text-slate-400">
          {loadingLabel}
        </div>
      )}
    </div>
  );
}
