"use client";

import { useEffect } from "react";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from "framer-motion";

export default function NeuralBackdrop() {
  const reduce = useReducedMotion();

  // subtle parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18, mass: 0.2 });
  const sy = useSpring(my, { stiffness: 90, damping: 18, mass: 0.2 });

  useEffect(() => {
    if (reduce) return;

    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 14;
      mx.set(x);
      my.set(y);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my, reduce]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* soft glow */}
      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className="absolute -top-48 left-1/2 h-[560px] w-[980px] -translate-x-1/2 rounded-full blur-3xl opacity-80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ duration: 0.9 }}
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(37,99,235,0.18), transparent 62%)",
          }}
        />
      </motion.div>

      {/* neural strokes */}
      <motion.svg
        className="absolute inset-0 h-full w-full opacity-[0.22]"
        viewBox="0 0 1200 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={reduce ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <NeuralPath
          d="M70 540 C 240 420, 360 640, 520 540 S 840 420, 1090 520"
          color="rgba(37,99,235,0.85)"
          delay={0}
          reduce={reduce}
        />
        <NeuralPath
          d="M110 270 C 280 160, 460 340, 650 260 S 950 160, 1140 270"
          color="rgba(10,10,10,0.35)"
          delay={0.08}
          reduce={reduce}
        />
        <NeuralPath
          d="M160 640 C 360 520, 520 700, 720 600 S 980 520, 1140 620"
          color="rgba(37,99,235,0.60)"
          delay={0.14}
          reduce={reduce}
        />

        <NeuralNodes reduce={reduce} />
      </motion.svg>
    </div>
  );
}

function NeuralPath({
  d,
  color,
  delay,
  reduce,
}: {
  d: string;
  color: string;
  delay: number;
  reduce: boolean;
}) {
  return (
    <motion.path
      d={d}
      stroke={color}
      strokeWidth={1.2}
      strokeLinecap="round"
      initial={reduce ? undefined : { pathLength: 0, opacity: 0.6 }}
      animate={reduce ? undefined : { pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.5, ease: "easeInOut", delay }}
    />
  );
}

function NeuralNodes({ reduce }: { reduce: boolean }) {
  const pts: Array<[number, number, string]> = [
    [240, 470, "rgba(37,99,235,0.75)"],
    [520, 540, "rgba(37,99,235,0.75)"],
    [740, 600, "rgba(37,99,235,0.75)"],
    [650, 260, "rgba(10,10,10,0.35)"],
    [920, 200, "rgba(10,10,10,0.35)"],
    [1090, 520, "rgba(37,99,235,0.7)"],
  ];

  return (
    <>
      {pts.map(([cx, cy, fill], i) => (
        <motion.circle
          key={i}
          cx={cx}
          cy={cy}
          r={5}
          fill={fill}
          animate={
            reduce
              ? undefined
              : { opacity: [0.35, 0.95, 0.35], scale: [0.95, 1.12, 0.95] }
          }
          transition={
            reduce
              ? undefined
              : { duration: 2.6, repeat: Infinity, delay: i * 0.18 }
          }
        />
      ))}
    </>
  );
}
