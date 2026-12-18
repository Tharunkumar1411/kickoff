import Link from "next/link";
import { ArrowUpRight, Boxes, Building, Rocket } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

const industries = [
  {
    icon: Rocket,
    slug: "startups",
    name: "Startups",
    lead: "From idea to MVP",
    description:
      "Technical co-building, product validation and a shippable MVP your investors can touch.",
    bullets: [
      "MVPs in 8–12 weeks",
      "Investor-ready demos",
      "Pragmatic architecture",
    ],
  },
  {
    icon: Boxes,
    slug: "saas",
    name: "SaaS",
    lead: "Scale what already works",
    description:
      "Feature development, integrations and platform work that hold up as usage grows.",
    bullets: [
      "Multi-tenant architecture",
      "Integrations & APIs",
      "Performance at scale",
    ],
  },
  {
    icon: Building,
    slug: "smes",
    name: "SMEs",
    lead: "Operations, digitised",
    description:
      "Internal tools, dashboards and AI automation that replace spreadsheets and manual work.",
    bullets: [
      "Workflow automation",
      "Reporting dashboards",
      "Custom internal tools",
    ],
  },
];

export function Industries() {
  return (
    <section aria-labelledby="industries-heading" className="bg-page">
      <Container>
        <div className="flex flex-col gap-12 py-24 md:py-28">
          <FadeIn>
            <SectionHeading
              eyebrow="Industries"
              title="Built for the teams we actually work with."
              description="Different stages, different constraints — but the same bar for engineering, design and speed."
            />
          </FadeIn>

          <div className="grid gap-5 md:grid-cols-3">
            {industries.map((i, idx) => (
              <FadeIn key={i.slug} delay={idx * 0.05}>
                <Link
                  href={`/industries/${i.slug}`}
                  className="group flex h-full flex-col gap-6 rounded-xl border border-border bg-surface p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[var(--shadow-lift)] md:p-8"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-muted">
                        {i.lead}
                      </span>
                      <h3 className="font-display text-2xl font-semibold text-ink">
                        {i.name}
                      </h3>
                    </div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-page text-ink">
                      <i.icon className="h-5 w-5" aria-hidden />
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-muted text-pretty">
                    {i.description}
                  </p>

                  <ul className="flex flex-col gap-2 border-t border-border pt-5">
                    {i.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-sm text-ink"
                      >
                        <span
                          aria-hidden
                          className="h-1.5 w-1.5 rounded-full bg-accent"
                        />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <span className="mt-auto inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-ink">
                    Explore
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
