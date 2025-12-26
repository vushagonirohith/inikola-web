import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

export default function ContactPage() {
  return (
    <main className="py-24">
      <Container>
        <Reveal>
          <p className="text-sm text-[rgb(var(--muted))]">Contact</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight">
            Connect with Inikola
          </h1>
          <p className="mt-5 max-w-3xl text-[rgb(var(--muted))] leading-relaxed">
            Partnerships, institutions, businesses, and product collaborations — reach out to
            connect. We keep communication clear, practical, and focused.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Main contact card */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <div className="rounded-3xl border border-[rgb(var(--stroke))] bg-[rgb(var(--card))] p-8 md:p-10">
                <h2 className="text-xl font-semibold tracking-tight">
                  Email
                </h2>

                <p className="mt-3 text-sm text-[rgb(var(--muted))]">
                  For partnerships, demos, or collaborations:
                </p>

                <a
                  href="mailto:contact@inikola.com"
                  className="mt-4 inline-flex items-center rounded-full bg-[rgb(var(--fg))] text-white px-6 py-3 text-sm font-medium hover:scale-[1.02] transition"
                >
                  contact@inikola.com
                </a>

                <p className="mt-4 text-sm text-[rgb(var(--muted))] leading-relaxed">
                  Include: your organization name, what you’re building, and what kind of collaboration you’re looking for.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-3xl border border-[rgb(var(--stroke))] bg-white/55 backdrop-blur p-8 md:p-10">
                <h2 className="text-xl font-semibold tracking-tight">
                  What we can discuss
                </h2>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <Pill>Institution partnerships (EvalSea)</Pill>
                  <Pill>Business automation (PostingExpert)</Pill>
                  <Pill>Product integrations</Pill>
                  <Pill>Research / engineering collaboration</Pill>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Side info */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <div className="rounded-3xl border border-[rgb(var(--stroke))] bg-[rgb(var(--card))] p-7">
                <h3 className="text-lg font-semibold tracking-tight">Location</h3>
                <p className="mt-3 text-sm text-[rgb(var(--muted))]">
                  India
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-3xl border border-[rgb(var(--stroke))] bg-[rgb(var(--card))] p-7">
                <h3 className="text-lg font-semibold tracking-tight">
                  Response time
                </h3>
                <p className="mt-3 text-sm text-[rgb(var(--muted))] leading-relaxed">
                  We typically respond within 24–72 hours depending on request volume.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-3xl border border-[rgb(var(--stroke))] bg-white/55 backdrop-blur p-7">
                <h3 className="text-lg font-semibold tracking-tight">Careers</h3>
                <p className="mt-3 text-sm text-[rgb(var(--muted))] leading-relaxed">
                  If you’re interested in joining Inikola, send your profile and focus area to the same email.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </main>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[rgb(var(--stroke))] bg-[rgb(var(--card))] px-4 py-3 text-sm text-[rgb(var(--muted))]">
      {children}
    </div>
  );
}
