import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  Building2,
  LayoutGrid,
  RefreshCw,
  Rocket,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";

const solutions = [
  {
    icon: Rocket,
    slug: "startup-mvp",
    title: "Build your startup MVP",
    description:
      "Validate an idea quickly with a shippable product, real users and a real path to funding.",
    outcome: "Launch-ready product in 8–12 weeks",
  },
  {
    icon: LayoutGrid,
    slug: "saas-development",
    title: "Launch your SaaS platform",
    description:
      "Multi-tenant SaaS with auth, billing, integrations and a design system from day one.",
    outcome: "Production SaaS with billing + auth",
  },
  {
    icon: Bot,
    slug: "ai-business-automation",
    title: "Automate your business with AI",
    description:
      "Operational AI — agents, RAG and integrations — plugged into the tools your team already uses.",
    outcome: "AI workflows that save real hours",
  },
  {
    icon: RefreshCw,
    slug: "legacy-modernisation",
    title: "Modernise legacy applications",
    description:
      "Replatform older stacks onto modern frameworks without breaking what already works.",
    outcome: "Lower cost, faster delivery",
  },
  {
    icon: Building2,
    slug: "business-digitisation",
    title: "Digitise business operations",
    description:
      "Internal tools, dashboards and portals that turn spreadsheets into reliable systems.",
    outcome: "Operations on a single platform",
  },
];

export function Solutions() {
  return (
    <section aria-labelledby="solutions-heading" className="bg-surface border-y border-border">
      <Container>
        <div className="flex flex-col gap-12 py-24 md:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Solutions"
              title="Business outcomes, not deliverables."
              description="We frame engagements around the result you care about — a shipped product, a working AI workflow, a modernised platform."
            />
          </Reveal>

          <RevealGroup stagger={0.08} className="grid gap-5 lg:grid-cols-6">
            {solutions.map((s, i) => {
              // First two take wider cards on large screens, rest split evenly
              const span = i < 2 ? "lg:col-span-3" : "lg:col-span-2";
              return (
                <RevealItem key={s.slug} className={span}>
                  <Link
                    href={`/solutions/${s.slug}`}
                    className="group relative flex h-full flex-col gap-6 overflow-hidden rounded-xl border border-border bg-page p-6 transition-[transform,border-color,box-shadow] duration-[var(--motion-dur-md)] hover:-translate-y-1 hover:border-border-strong hover:shadow-[var(--shadow-lift)] md:p-8"
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-[var(--motion-dur-lg)] group-hover:opacity-100"
                    />
                    <div className="relative flex items-start justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-ink transition-[background-color,border-color,color,transform] duration-[var(--motion-dur-sm)] group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground group-hover:scale-[1.06]">
                        <s.icon className="h-5 w-5" aria-hidden />
                      </span>
                      <ArrowUpRight
                        className="h-5 w-5 text-muted transition-transform duration-[var(--motion-dur-sm)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                        aria-hidden
                      />
                    </div>

                    <div className="relative flex flex-col gap-3">
                      <h3 className="font-display text-xl font-semibold text-ink md:text-2xl">
                        {s.title}
                      </h3>
                      <p className="max-w-md text-sm leading-relaxed text-muted text-pretty md:text-base">
                        {s.description}
                      </p>
                    </div>

                    <div className="relative mt-auto flex items-center gap-2 border-t border-border pt-4 font-mono text-[11px] tracking-[0.14em] uppercase text-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-[var(--motion-dur-sm)] group-hover:scale-150" />
                      {s.outcome}
                    </div>
                  </Link>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
