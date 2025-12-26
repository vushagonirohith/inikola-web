import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const team = [
  {
    name: "Aman Kasaudhan",
    role: "Founder",
  },
  {
    name: "Maharaj Mukherjee",
    role: "Core Team Member",
  },
  {
    name: "Vushagoni Rohith",
    role: "Core Team Member",
  },
  {
    name: "Bilal Ahmed",
    role: "Core Team Member",
  },
];

export default function AboutPage() {
  return (
    <main className="py-24">
      <Container>
        {/* INTRO */}
        <Reveal>
          <p className="text-sm text-[rgb(var(--muted))]">Company</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight">
            About Inikola
          </h1>
          <p className="mt-5 max-w-3xl text-[rgb(var(--muted))] leading-relaxed">
            Inikola is an artificial intelligence company focused on building intelligent systems
            that integrate deeply with human behavior, education, and business operations. We design
            AI products that are practical, adaptive, and scalable — with a long-term focus on
            innovation, reliability, and responsible technology.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 space-y-6">
            <Section title="Vision">
              <p className="text-sm leading-relaxed text-[rgb(var(--muted))]">
                To create intelligent technologies that seamlessly integrate into everyday life,
                institutions, and businesses — enabling people to focus on creativity, growth, and
                meaningful work while AI handles complexity in the background.
              </p>
            </Section>

            <Section title="Mission">
              <ul className="space-y-2 text-sm text-[rgb(var(--muted))]">
                <li>• Build AI systems that understand human behavior and intent</li>
                <li>• Design technology that is intuitive, adaptive, and reliable</li>
                <li>• Simplify complex processes through intelligent automation</li>
                <li>• Support individuals, institutions, and businesses with practical AI solutions</li>
                <li>• Continuously research and innovate across multiple AI domains</li>
              </ul>
            </Section>

            <Section title="Long-term direction">
              <p className="text-sm leading-relaxed text-[rgb(var(--muted))]">
                Inikola aims to grow as a research-driven AI company, expanding its product ecosystem
                into domains where intelligent automation can meaningfully improve outcomes. The
                focus remains on sustainability, strong engineering foundations, and responsible
                deployment.
              </p>
            </Section>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-5 space-y-6">
            <Section title="Core philosophy">
              <div className="space-y-3">
                <Pill>Human-centered, not intrusive</Pill>
                <Pill>Predictive, not reactive</Pill>
                <Pill>Supportive, not controlling</Pill>
                <Pill>Reliable, not experimental in production</Pill>
              </div>
            </Section>

            <Reveal>
              <div className="rounded-3xl border border-[rgb(var(--stroke))] bg-[rgb(var(--card))] p-7">
                <h2 className="text-lg font-semibold tracking-tight">
                  Commitment to Responsible AI
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-[rgb(var(--muted))]">
                  <li>• Ethical AI design and deployment</li>
                  <li>• Data privacy, security, and user transparency</li>
                  <li>• Avoiding unnecessary complexity and intrusive automation</li>
                  <li>• Ensuring AI systems remain explainable and controllable</li>
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-3xl border border-[rgb(var(--stroke))] bg-white/55 backdrop-blur p-7">
                <h2 className="text-lg font-semibold tracking-tight">Identity</h2>
                <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--muted))]">
                  Inikola builds AI systems that work quietly, intelligently, and responsibly —
                  enabling people and organizations to operate with greater clarity and efficiency.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* CORE TEAM */}
        <Reveal>
          <div className="mt-16">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Core Team
            </h2>
            <p className="mt-3 max-w-2xl text-[rgb(var(--muted))]">
              Inikola is built by a focused team driven by engineering discipline,
              research mindset, and long-term vision.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member) => (
                <div
                  key={member.name}
                  className="rounded-3xl border border-[rgb(var(--stroke))] bg-[rgb(var(--card))] p-6"
                >
                  <h3 className="text-base font-semibold tracking-tight">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-[rgb(var(--muted))]">
                    {member.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </main>
  );
}

/* ---------- helpers ---------- */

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

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[rgb(var(--stroke))] bg-white/55 px-4 py-3 text-sm text-[rgb(var(--muted))]">
      {children}
    </div>
  );
}
