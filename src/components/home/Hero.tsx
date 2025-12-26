"use client";

import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Link from "next/link";
import { motion } from "framer-motion";
import NeuralBackdrop from "@/components/home/NeuralBackdrop";


export default function Hero() {
  return (
    <section className="relative overflow-hidden">
        <NeuralBackdrop />
      {/* Subtle background glow */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.15), transparent 60%)",
        }}
      />

      <Container className="relative pt-32 pb-20">
        <Reveal>
          <p className="inline-flex items-center rounded-full border border-[rgb(var(--stroke))] bg-white/60 px-4 py-2 text-xs text-[rgb(var(--muted))]">
            AI Product & Research-Oriented Company • India
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mt-6 max-w-4xl text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
            Intelligent systems designed to understand people.
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-[rgb(var(--muted))]">
            Inikola builds human-centered AI products that simplify living,
            learning, and business through adaptive automation — reliable,
            calm, and responsible.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="rounded-full bg-[rgb(var(--fg))] px-6 py-3 text-sm font-medium text-white hover:scale-[1.02] transition"
            >
              Explore Our Products
            </Link>

            <Link
              href="/about"
              className="rounded-full border border-[rgb(var(--stroke))] bg-white/50 px-6 py-3 text-sm font-medium hover:bg-white/80 transition"
            >
              Learn Our Vision
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
