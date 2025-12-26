import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Link from "next/link";

const products = [
  {
    key: "hbas",
    title: "HBAS",
    subtitle: "Home Behavioural Automation System",
    desc:
      "A smart living system that learns routines, predicts intent, and adapts environments naturally.",
    tags: ["Behavioral intelligence", "Smart living", "Predictive automation"],
    href: "/products/hbas",
    // ✅ If HBAS has a separate website later, add it here:
    externalUrl: "",
  },
  {
    key: "evalsea",
    title: "EvalSea",
    subtitle: "AI for Education Institutions",
    desc:
      "Academic workflow support for colleges and universities — evaluation assistance, insights, and student guidance.",
    tags: ["EdTech", "Academic insights", "Workflow automation"],
    href: "/products/evalsea",
    // ✅ Replace with your real EvalSea website URL
    externalUrl: "https://your-evalsea-website.com",
  },
  {
    key: "postingexpert",
    title: "PostingExpert",
    subtitle: "AI Marketing & Social Media Automation",
    desc:
      "Brand-consistent content creation, scheduling, and performance insights — designed for practical business outcomes.",
    tags: ["Content generation", "Scheduling", "Performance insights"],
    href: "/products/marketing-ai",
    // ✅ Replace with your real PostingExpert website URL
    externalUrl: "https://your-postingexpert-website.com",
  },
];

export default function ProductsPage() {
  return (
    <main className="py-24">
      <Container>
        <Reveal>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Products
          </h1>
          <p className="mt-4 max-w-2xl text-[rgb(var(--muted))] leading-relaxed">
            Inikola develops a connected ecosystem of AI products — each solving a real-world problem
            while sharing a foundation of reliability, privacy-awareness, and responsible deployment.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.key} delay={i * 0.05}>
              <div className="group h-full rounded-3xl border border-[rgb(var(--stroke))] bg-[rgb(var(--card))] p-7 transition hover:-translate-y-1">
                <p className="text-xs text-[rgb(var(--muted))]">{p.subtitle}</p>

                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                  {p.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--muted))]">
                  {p.desc}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[rgb(var(--stroke))] bg-white/55 px-3 py-1 text-xs text-[rgb(var(--muted))]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* ✅ Two CTAs: internal details + external site */}
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href={p.href}
                    className="inline-flex items-center rounded-full border border-[rgb(var(--stroke))] bg-white/60 px-5 py-2.5 text-sm font-medium hover:bg-white/90 transition"
                  >
                    View details →
                  </Link>

                  {p.externalUrl ? (
                    <a
                      href={p.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center rounded-full bg-[rgb(var(--fg))] text-white px-5 py-2.5 text-sm font-medium hover:scale-[1.02] transition"
                    >
                      Visit website ↗
                    </a>
                  ) : null}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 rounded-3xl border border-[rgb(var(--stroke))] bg-white/55 backdrop-blur p-8 md:p-10">
            <h3 className="text-xl font-semibold tracking-tight">
              Responsible AI commitment
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[rgb(var(--muted))]">
              Inikola builds AI systems that are human-centered, privacy-aware, and designed to remain
              explainable and controllable. We avoid intrusive automation and prioritize reliability in
              real-world deployment.
            </p>
          </div>
        </Reveal>
      </Container>
    </main>
  );
}
