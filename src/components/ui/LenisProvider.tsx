"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const lenis = new Lenis({
      // ✅ IMPORTANT FIX:
      // Disable wheel smoothing to avoid trackpad scroll freezing
      smoothWheel: false,

      // Keep subtle smoothness
      duration: 1.0,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.1,
    });

    let raf: number;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
