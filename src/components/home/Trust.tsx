import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const points = [
  "Human-centered, not intrusive",
  "Predictive, not reactive",
  "Supportive, not controlling",
  "Reliable, not experimental in production",
  "Privacy-aware and user-transparent by default",
];

export default function Trust() {
  return (
    <section className="py-16">
      <Container>
        <Reveal>
          <div className="rounded-3xl border border-[rgb(var(--stroke))] bg-[rgb(var(--card))] p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Responsible AI, by design
            </h2>
            <p className="mt-3 max-w-2xl text-[rgb(var(--muted))]">
              Inikola is committed to ethical deployment, privacy, and systems that remain
              explainable and controllable.
            </p>

            <ul className="mt-8 grid gap-3 md:grid-cols-2">
              {points.map((t, i) => (
                <li
                  key={t}
                  className="rounded-2xl border border-[rgb(var(--stroke))] bg-white/40 px-4 py-3 text-sm text-[rgb(var(--muted))]"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
