"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Code2, Compass, LineChart, PenTool, Rocket } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";
import { dur, ease, viewportOnce } from "@/components/motion/variants";

const steps = [
  {
    icon: Compass,
    label: "Discover",
    description:
      "Understand the business, the user and the constraints before we write a line of code.",
  },
  {
    icon: PenTool,
    label: "Design",
    description:
      "Shape the product with wireframes, flows and a design system that scales with you.",
  },
  {
    icon: Code2,
    label: "Build",
    description:
      "Engineer in short cycles with working software, continuous review and visible progress.",
  },
  {
    icon: Rocket,
    label: "Launch",
    description:
      "Hard launch with observability, a deployment pipeline and a clean operational handover.",
  },
  {
    icon: LineChart,
    label: "Scale",
    description:
      "Measure, iterate and grow the product on top of a predictable engineering baseline.",
  },
];

export function Process() {
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="process-heading" className="bg-surface border-y border-border">
      <Container>
        <div className="flex flex-col gap-12 py-24 md:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="How We Work"
              title="A delivery process that stays predictable."
              description="Five phases we repeat on every engagement — tuned for clarity, not ceremony."
            />
          </Reveal>

          <ol
            role="list"
            className="relative grid gap-5 md:grid-cols-5 md:gap-4"
          >
            {/* Draw-in horizontal connector */}
            <motion.span
              aria-hidden
              className="pointer-events-none absolute top-6 left-6 hidden h-px w-[calc(100%-3rem)] origin-left bg-gradient-to-r from-border via-border-strong to-border md:block"
              initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={viewportOnce}
              transition={{ duration: dur.lg, ease: ease.out, delay: 0.1 }}
            />

            <RevealGroup as="div" stagger={0.1} className="contents">
              {steps.map((s, i) => (
                <RevealItem as="li" key={s.label}>
                  <div className="group/step relative flex h-full flex-col gap-4 rounded-xl border border-border bg-page p-6 transition-[transform,border-color,box-shadow] duration-[var(--motion-dur-md)] hover:-translate-y-1 hover:border-border-strong hover:shadow-[var(--shadow-lift)]">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-ink transition-[background-color,border-color,color,transform] duration-[var(--motion-dur-sm)] group-hover/step:border-accent group-hover/step:bg-accent group-hover/step:text-accent-foreground group-hover/step:rotate-6">
                        <s.icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="font-mono text-xs tracking-[0.2em] text-muted transition-colors duration-[var(--motion-dur-sm)] group-hover/step:text-ink">
                        0{i + 1}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-display text-base font-semibold text-ink">
                        {s.label}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted text-pretty">
                        {s.description}
                      </p>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </ol>
        </div>
      </Container>
    </section>
  );
}
