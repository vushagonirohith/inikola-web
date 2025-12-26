import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const pillars = [
  {
    title: "Human-centered AI",
    desc: "Designed to assist people — not overwhelm or replace them.",
  },
  {
    title: "Behavioral intelligence",
    desc: "Learns intent and context to deliver predictive, natural experiences.",
  },
  {
    title: "Practical automation",
    desc: "Reduces manual effort with systems that work reliably in the background.",
  },
  {
    title: "Responsible design",
    desc: "Privacy-aware, explainable, and controllable by the user.",
  },
];

export default function Pillars() {
  return (
    <section className="py-16">
      <Container>
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            What Inikola does
          </h2>
          <p className="mt-3 max-w-2xl text-[rgb(var(--muted))]">
            We build calm, reliable AI systems that integrate into real workflows — for homes,
            institutions, and businesses.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.04}>
              <div className="h-full rounded-3xl border border-[rgb(var(--stroke))] bg-[rgb(var(--card))] p-6">
                <h3 className="text-base font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--muted))]">
                  {p.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
