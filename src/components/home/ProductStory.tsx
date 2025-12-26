"use client";

import { useEffect, useMemo, useState } from "react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

type StoryItem = {
  key: string;
  label: string;
  title: string;
  desc: string;
  bullets: string[];
  href: string;
};

export default function ProductStory() {
  const reduce = useReducedMotion();

  const items: StoryItem[] = useMemo(
    () => [
      {
        key: "hbas",
        label: "Smart Living",
        title: "HBAS",
        desc:
          "A home automation system that learns behavior patterns and adapts to routines — naturally and quietly.",
        bullets: [
          "Behavioral pattern learning & prediction",
          "Context-aware automation (time, activity, environment)",
          "Personalized settings for different individuals",
          "Continuous improvement through learning models",
        ],
        href: "/products/hbas",
      },
      {
        key: "evalsea",
        label: "Education Institutions",
        title: "EvalSea",
        desc:
          "AI assistance for academic workflows: evaluation support, learning insights, and student guidance.",
        bullets: [
          "AI-assisted assignment creation",
          "Automated evaluation & grading support",
          "Performance tracking and analysis",
          "Institution-level academic insights",
        ],
        href: "/products/evalsea",
      },
      {
        key: "postingexpert",
        label: "Business Automation",
        title: "PostingExpert",
        desc:
          "Automate brand-consistent content creation, scheduling, and performance insights — without losing creativity.",
        bullets: [
          "AI-generated visual + written content",
          "Brand-style learning and consistency",
          "Automated scheduling and posting",
          "Engagement analysis & optimization hints",
        ],
        href: "/products/marketing-ai",
      },
    ],
    []
  );

  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = items
      .map((it) => document.getElementById(`story-${it.key}`))
      .filter(Boolean) as HTMLElement[];

    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];

        if (!visible) return;

        const idx = els.findIndex((el) => el === visible.target);
        if (idx !== -1) setActive(idx);
      },
      {
        threshold: [0.25, 0.4, 0.55],
        rootMargin: "-20% 0px -45% 0px",
      }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [items]);

  const accentBar = useMemo(() => {
    const widths = ["w-10", "w-14", "w-12"] as const;
    return widths[active] ?? "w-12";
  }, [active]);

  return (
    <section className="py-20">
      <Container>
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Product story
          </h2>
          <p className="mt-3 max-w-2xl text-[rgb(var(--muted))]">
            Each product solves a specific real-world problem — built on a shared foundation of reliability,
            ethics, and scalability.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* LEFT: sticky narrative */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="rounded-3xl border border-[rgb(var(--stroke))] bg-[rgb(var(--card))] p-8">
                <div className="flex items-center gap-3">
                  <span className={`h-[2px] ${accentBar} bg-[rgb(var(--accent))] transition-all`} />
                  <span className="text-xs text-[rgb(var(--muted))]">
                    {items[active]?.label}
                  </span>
                </div>

                <motion.h3
                  key={items[active]?.title}
                  initial={reduce ? undefined : { opacity: 0, y: 10 }}
                  animate={reduce ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight"
                >
                  {items[active]?.title}
                </motion.h3>

                <motion.p
                  key={items[active]?.desc}
                  initial={reduce ? undefined : { opacity: 0, y: 8 }}
                  animate={reduce ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut", delay: 0.03 }}
                  className="mt-4 text-[rgb(var(--muted))] leading-relaxed"
                >
                  {items[active]?.desc}
                </motion.p>

                <ul className="mt-6 space-y-3">
                  {items[active]?.bullets?.map((b) => (
                    <li
                      key={b}
                      className="rounded-2xl border border-[rgb(var(--stroke))] bg-white/50 px-4 py-3 text-sm text-[rgb(var(--muted))]"
                    >
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link
                    href={items[active]?.href || "/products"}
                    className="inline-flex items-center rounded-full border border-[rgb(var(--stroke))] bg-white/60 px-5 py-2.5 text-sm font-medium hover:bg-white/90 transition"
                  >
                    Explore product details →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: scroll panels */}
          <div className="lg:col-span-7 space-y-5">
            {items.map((it, idx) => (
              <div
                key={it.key}
                id={`story-${it.key}`}
                className="rounded-3xl border border-[rgb(var(--stroke))] bg-white/55 backdrop-blur p-7 md:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[rgb(var(--muted))]">{it.label}</p>
                    <h4 className="mt-1 text-xl font-semibold tracking-tight">
                      {it.title}
                    </h4>
                  </div>

                  <span
                    className={`h-2 w-2 rounded-full ${
                      idx === active ? "bg-[rgb(var(--accent))]" : "bg-black/10"
                    }`}
                    aria-hidden
                  />
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--muted))]">
                  {it.desc}
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {it.bullets.map((b) => (
                    <div
                      key={b}
                      className="rounded-2xl border border-[rgb(var(--stroke))] bg-[rgb(var(--card))] px-4 py-3 text-sm text-[rgb(var(--muted))]"
                    >
                      {b}
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <Link
                    href={it.href}
                    className="text-sm font-medium text-[rgb(var(--fg))] hover:underline underline-offset-4"
                  >
                    Learn more
                  </Link>
                  <span className="text-xs text-[rgb(var(--muted))]">
                    Scroll to continue ↓
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
