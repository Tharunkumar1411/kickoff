import { Shield, Sparkles, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";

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
      <div
        aria-hidden
        className="motion-blob-a pointer-events-none absolute top-1/4 right-[-10%] h-72 w-72 rounded-full bg-accent/5 blur-3xl"
      />
      <Container>
        <div className="grid gap-12 py-24 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Why Us"
              tone="dark"
              title="Modern product engineering, without the agency theatre."
              description="We're built for teams that need a partner who can actually ship — not a slide deck."
            />
          </Reveal>

          <RevealGroup as="ul" stagger={0.09} className="flex flex-col gap-4">
            {reasons.map((r) => (
              <RevealItem as="li" key={r.title}>
                <div className="group/why flex gap-5 rounded-xl border border-border-invert bg-white/[0.02] p-6 transition-[background-color,border-color,transform] duration-[var(--motion-dur-sm)] hover:-translate-y-0.5 hover:border-accent/40 hover:bg-white/[0.04] md:p-7">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border-invert bg-ink-dark text-accent transition-[transform,border-color] duration-[var(--motion-dur-sm)] group-hover/why:border-accent group-hover/why:scale-110">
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
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
