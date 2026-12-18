import { Code2, Compass, LineChart, PenTool, Rocket } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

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
  return (
    <section aria-labelledby="process-heading" className="bg-page">
      <Container>
        <div className="flex flex-col gap-12 py-24 md:py-28">
          <FadeIn>
            <SectionHeading
              eyebrow="How We Work"
              title="A delivery process that stays predictable."
              description="Five phases we repeat on every engagement — tuned for clarity, not ceremony."
            />
          </FadeIn>

          <ol
            role="list"
            className="relative grid gap-5 md:grid-cols-5 md:gap-4"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute top-6 left-6 hidden h-px w-[calc(100%-3rem)] bg-gradient-to-r from-border via-border-strong to-border md:block"
            />
            {steps.map((s, i) => (
              <FadeIn as="li" key={s.label} delay={i * 0.06}>
                <div className="relative flex h-full flex-col gap-4 rounded-xl border border-border bg-surface p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-page text-ink">
                      <s.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="font-mono text-xs tracking-[0.2em] text-muted">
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
              </FadeIn>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
