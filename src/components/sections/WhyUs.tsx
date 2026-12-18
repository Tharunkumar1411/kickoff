import { Shield, Sparkles, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

const reasons = [
  {
    icon: Users,
    title: "Cross-functional, in-house team",
    description:
      "One team covers product, design, engineering, AI and operations — no outsourced handoffs, no shifting accountability.",
  },
  {
    icon: Shield,
    title: "Engineering as a first principle",
    description:
      "We prioritise type safety, automated tests, observability and clean architecture — long before anyone talks about scale.",
  },
  {
    icon: Sparkles,
    title: "AI as a capability, not a gimmick",
    description:
      "AI is integrated where it moves the needle — automations, agents, intelligent interfaces — and left out where it doesn't.",
  },
];

export function WhyUs() {
  return (
    <section
      aria-labelledby="why-heading"
      className="relative overflow-hidden bg-ink-dark text-ink-invert"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at 50% 50%, black 40%, transparent 85%)",
        }}
      />
      <Container>
        <div className="grid gap-12 py-24 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <FadeIn>
            <SectionHeading
              eyebrow="Why Us"
              tone="dark"
              title="Modern product engineering, without the agency theatre."
              description="We're built for teams that need a partner who can actually ship — not a slide deck."
            />
          </FadeIn>

          <ul role="list" className="flex flex-col gap-4">
            {reasons.map((r, i) => (
              <FadeIn as="li" key={r.title} delay={i * 0.06}>
                <div className="flex gap-5 rounded-xl border border-border-invert bg-white/[0.02] p-6 transition-colors hover:bg-white/[0.04] md:p-7">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border-invert bg-ink-dark text-accent">
                    <r.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display text-lg font-semibold text-ink-invert">
                      {r.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-invert text-pretty">
                      {r.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
