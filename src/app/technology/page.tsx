import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const principles = [
  {
    title: "Domain-specific intelligence",
    desc: "Models and systems trained or tuned for real workflows — not generic demos.",
  },
  {
    title: "Behavioral intelligence",
    desc: "Understanding routines, context, and intent to make systems predictive and natural.",
  },
  {
    title: "Modular architecture",
    desc: "Composable components that scale from MVP → production → multi-product ecosystem.",
  },
  {
    title: "Reliability-first deployment",
    desc: "Engineering discipline to ensure systems behave consistently in real environments.",
  },
];

const approach = [
  "Domain-specific AI models trained on relevant data",
  "Behavioral intelligence and predictive analytics",
  "Modular and scalable system architecture",
  "Privacy-aware data handling practices",
  "Continuous research and improvement cycle",
];

const responsible = [
  "Ethical AI design and deployment",
  "Privacy, security, and user transparency",
  "Avoiding intrusive automation and unnecessary complexity",
  "Explainable and controllable systems where it matters",
];

export default function TechnologyPage() {
  return (
    <main className="py-24">
      <Container>
        <Reveal>
          <p className="text-sm text-[rgb(var(--muted))]">Technology</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight">
            How we build AI
          </h1>
          <p className="mt-5 max-w-3xl text-[rgb(var(--muted))] leading-relaxed">
            Inikola focuses on practical, human-centered intelligence — built with strong engineering,
            privacy-aware design, and a research mindset. We prioritize systems that work reliably in
            production, not experiments that collapse in real-world use.
          </p>
        </Reveal>

        {/* Principles grid */}
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <div className="rounded-3xl border border-[rgb(var(--stroke))] bg-[rgb(var(--card))] p-7">
                <h2 className="text-lg font-semibold tracking-tight">{p.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--muted))]">
                  {p.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left: Approach */}
          <div className="lg:col-span-7 space-y-6">
            <Section title="Technology approach">
              <ul className="space-y-2 text-sm text-[rgb(var(--muted))]">
                {approach.map((x) => (
                  <li key={x}>• {x}</li>
                ))}
              </ul>
            </Section>

            <Section title="Reliability mindset">
              <p className="text-sm leading-relaxed text-[rgb(var(--muted))]">
                Reliability is a product feature. Our systems are built to behave consistently,
                handle edge cases, and remain stable as usage scales. We aim for “quiet intelligence”:
                the system helps without becoming intrusive or unpredictable.
              </p>
            </Section>

            <Section title="Research & iteration">
              <p className="text-sm leading-relaxed text-[rgb(var(--muted))]">
                Inikola maintains a continuous improvement cycle — learn from real workflows, validate
                performance, and iterate responsibly. Research is focused on usable outcomes: stronger
                intelligence, improved user experience, and safer deployment.
              </p>
            </Section>
          </div>

          {/* Right: Responsible AI */}
          <div className="lg:col-span-5 space-y-6">
            <Section title="Responsible AI">
              <ul className="space-y-2 text-sm text-[rgb(var(--muted))]">
                {responsible.map((x) => (
                  <li key={x}>• {x}</li>
                ))}
              </ul>
            </Section>

            <Reveal>
              <div className="rounded-3xl border border-[rgb(var(--stroke))] bg-white/55 backdrop-blur p-7">
                <h2 className="text-lg font-semibold tracking-tight">
                  What we avoid
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--muted))]">
                  We avoid unnecessary automation, heavy gimmicks, and “black-box behavior” that users
                  cannot understand or control. The goal is clarity, trust, and long-term sustainability.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-3xl border border-[rgb(var(--stroke))] bg-[rgb(var(--card))] p-7">
                <h2 className="text-lg font-semibold tracking-tight">Next</h2>
                <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--muted))]">
                  If you want, we can add a lightweight “Research Areas” section or a short list of
                  technical focus domains — written to sound credible (not buzzwordy).
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <div className="rounded-3xl border border-[rgb(var(--stroke))] bg-[rgb(var(--card))] p-7">
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <div className="mt-4">{children}</div>
      </div>
    </Reveal>
  );
}
