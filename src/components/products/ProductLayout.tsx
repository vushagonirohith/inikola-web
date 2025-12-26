import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Link from "next/link";

type Props = {
  eyebrow: string;
  title: string;
  subtitle: string;
  summary: string;

  problem: string;
  forWho: string[];

  capabilities: string[];
  workflow: { title: string; desc: string }[];

  direction: string[];

  externalLabel?: string;
  externalUrl?: string;

  backHref?: string;
};

export default function ProductLayout({
  eyebrow,
  title,
  subtitle,
  summary,
  problem,
  forWho,
  capabilities,
  workflow,
  direction,
  externalLabel,
  externalUrl,
  backHref = "/products",
}: Props) {
  return (
    <main className="py-24">
      <Container>
        <Reveal>
          <Link
            href={backHref}
            className="text-sm text-[rgb(var(--muted))] hover:underline underline-offset-4"
          >
            ← Back to products
          </Link>

          <p className="mt-6 text-sm text-[rgb(var(--muted))]">{eyebrow}</p>

          <h1 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight">
            {title}
          </h1>

          <p className="mt-2 text-base md:text-lg text-[rgb(var(--muted))]">
            {subtitle}
          </p>

          <p className="mt-6 max-w-3xl text-[rgb(var(--muted))] leading-relaxed">
            {summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-[rgb(var(--fg))] text-white px-6 py-3 text-sm font-medium hover:scale-[1.02] transition"
            >
              Contact / Partnerships
            </Link>

            {externalUrl ? (
              <a
                href={externalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-full border border-[rgb(var(--stroke))] bg-white/60 px-6 py-3 text-sm font-medium hover:bg-white/90 transition"
              >
                {externalLabel || "Visit product website"} ↗
              </a>
            ) : null}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <Section title="Problem it solves">
              <p className="text-sm leading-relaxed text-[rgb(var(--muted))]">
                {problem}
              </p>
            </Section>

            <Section title="Core capabilities">
              <div className="grid gap-3 sm:grid-cols-2">
                {capabilities.map((c) => (
                  <Card key={c}>{c}</Card>
                ))}
              </div>
            </Section>

            <Section title="High-level workflow">
              <div className="space-y-3">
                {workflow.map((s, idx) => (
                  <div
                    key={s.title}
                    className="rounded-3xl border border-[rgb(var(--stroke))] bg-white/55 p-5"
                  >
                    <p className="text-xs text-[rgb(var(--muted))]">
                      Step {idx + 1}
                    </p>
                    <h3 className="mt-1 font-semibold tracking-tight">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm text-[rgb(var(--muted))] leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Section title="Who it’s for">
              <ul className="space-y-2">
                {forWho.map((x) => (
                  <li key={x} className="text-sm text-[rgb(var(--muted))]">
                    • {x}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Future direction">
              <ul className="space-y-2">
                {direction.map((x) => (
                  <li key={x} className="text-sm text-[rgb(var(--muted))]">
                    • {x}
                  </li>
                ))}
              </ul>
            </Section>

            <Reveal>
              <div className="rounded-3xl border border-[rgb(var(--stroke))] bg-[rgb(var(--card))] p-6">
                <h3 className="font-semibold tracking-tight">
                  Responsible AI note
                </h3>
                <p className="mt-2 text-sm text-[rgb(var(--muted))] leading-relaxed">
                  Built to be human-centered, privacy-aware, explainable where needed, and controllable.
                  Reliability comes first — we avoid intrusive automation and unnecessary complexity.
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

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[rgb(var(--stroke))] bg-white/55 px-4 py-3 text-sm text-[rgb(var(--muted))]">
      {children}
    </div>
  );
}
