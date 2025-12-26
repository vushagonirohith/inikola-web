"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        reduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
      }
      whileInView={
        reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
      }
      viewport={{ once: true, margin: "0px 0px -120px 0px" }}
      transition={{
        duration: 0.55,
        ease: [0.2, 0.8, 0.2, 1],
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
