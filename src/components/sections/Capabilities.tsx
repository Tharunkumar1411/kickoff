import {
  BrainCircuit,
  Cloud,
  Database,
  Layers,
  PenTool,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn } from "@/components/ui/FadeIn";

const pillars = [
  {
    icon: Layers,
    label: "Product Engineering",
    description: "MVPs, SaaS platforms and modern web and mobile apps.",
  },
  // {
  //   icon: BrainCircuit,
  //   label: "AI & Intelligence",
  //   description: "LLM apps, RAG pipelines, agents and business automation.",
  // },
  {
    icon: PenTool,
    label: "Design & UX",
    description: "Discovery, prototyping and resilient design systems.",
  },
  {
    icon: Cloud,
    label: "Cloud & DevOps",
    description: "Infrastructure, deployment and operational reliability.",
  },
  {
    icon: Database,
    label: "Data & Analytics",
    description: "Data engineering, BI dashboards and clear reporting.",
  },
];

export function Capabilities() {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className="relative border-y border-border bg-surface"
    >
      <Container>
        <div className="flex flex-col gap-10 py-20 md:py-24">
          <FadeIn>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="flex max-w-xl flex-col gap-3">
                <Eyebrow>Capabilities</Eyebrow>
                <h2
                  id="capabilities-heading"
                  className="font-display text-3xl font-semibold tracking-tight text-balance md:text-4xl"
                >
                  A single team, across the entire product stack.
                </h2>
              </div>
              <p className="max-w-md text-muted text-pretty">
                We bring product engineering, AI, design, cloud and data
                together under one roof — so ideas move from concept to
                customer without handoffs.
              </p>
            </div>
          </FadeIn>

          <ul
            role="list"
            className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-5"
          >
            {pillars.map(({ icon: Icon, label, description }, i) => (
              <FadeIn key={label} as="li" delay={i * 0.04}>
                <div className="flex h-full flex-col gap-4 bg-surface p-6 transition-colors hover:bg-page">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-page text-ink">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-base font-semibold text-ink">
                      {label}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {description}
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
