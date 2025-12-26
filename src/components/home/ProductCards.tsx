import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Link from "next/link";

const products = [
  {
    title: "HBAS",
    subtitle: "Home Behavioural Automation System",
    desc: "Smart living that learns routines and adapts to people naturally.",
    href: "/products",
  },
  {
    title: "EvalSea",
    subtitle: "AI for Education Institutions",
    desc: "Academic workflows, evaluation support, and learning insights — responsibly.",
    href: "/products",
  },
  {
    title: "Marketing AI",
    subtitle: "Content & Social Media Automation",
    desc: "Consistent brand content creation, scheduling, and performance insights.",
    href: "/products",
  },
];

export default function ProductCards() {
  return (
    <section className="py-16">
      <Container>
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Product ecosystem
          </h2>
          <p className="mt-3 max-w-2xl text-[rgb(var(--muted))]">
            A connected ecosystem of AI products — each solving a real problem while sharing
            a foundation of reliability, ethics, and scalability.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <div className="group rounded-3xl border border-[rgb(var(--stroke))] bg-[rgb(var(--card))] p-7 transition hover:-translate-y-1">
                <p className="text-xs text-[rgb(var(--muted))]">{p.subtitle}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--muted))]">
                  {p.desc}
                </p>

                <Link
                  href={p.href}
                  className="mt-6 inline-flex items-center rounded-full border border-[rgb(var(--stroke))] px-4 py-2 text-sm font-medium hover:bg-white/70 transition"
                >
                  Learn more →
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
