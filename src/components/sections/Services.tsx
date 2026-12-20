import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Code2,
  CloudCog,
  PenTool,
  Server,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";

const services = [
  {
    icon: Code2,
    title: "Product Engineering",
    slug: "product-engineering",
    description:
      "Design and build production-grade web and mobile products, from MVP to scale.",
    tags: ["Next.js", "React Native", "TypeScript"],
  },
  {
    icon: Sparkles,
    title: "AI Solutions",
    slug: "ai-solutions",
    description:
      "LLM applications, RAG pipelines and agents embedded inside real workflows.",
    tags: ["LLMs", "RAG", "Agents"],
  },
  {
    icon: PenTool,
    title: "UI/UX Design",
    slug: "ui-ux-design",
    description:
      "Product discovery, user research, interface design and durable design systems.",
    tags: ["Research", "Prototyping", "Design systems"],
  },
  {
    icon: Server,
    title: "Backend & APIs",
    slug: "backend-api-development",
    description:
      "Architecture, integrations, databases and APIs engineered for real traffic.",
    tags: ["Node", "Python", "PostgreSQL"],
  },
  {
    icon: CloudCog,
    title: "Cloud & DevOps",
    slug: "cloud-devops",
    description:
      "Cloud infrastructure, CI/CD, observability and reliable deployments.",
    tags: ["AWS", "Vercel", "Terraform"],
  },
  {
    icon: BarChart3,
    title: "Data & Analytics",
    slug: "data-analytics",
    description:
      "Data engineering, BI, dashboards and reporting that executives actually read.",
    tags: ["ETL", "BI", "Dashboards"],
  },
];

export function Services() {
  return (
    <section aria-labelledby="services-heading" className="bg-page">
      <Container>
        <div className="flex flex-col gap-12 py-24 md:py-28">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                eyebrow="Services"
                title={
                  <>
                    Everything you need to ship{" "}
                    <span className="text-muted">— from zero to scale.</span>
                  </>
                }
                description="All services delivered by one team that sits at the intersection of design, engineering and AI."
              />
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 self-start whitespace-nowrap font-mono text-xs tracking-[0.18em] uppercase text-ink hover:text-accent"
              >
                All services
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </Link>
            </div>
          </Reveal>

          <RevealGroup
            as="ul"
            stagger={0.07}
            className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((s) => (
              <RevealItem as="li" key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-xl border border-border bg-surface p-6 transition-[transform,border-color,box-shadow] duration-[var(--motion-dur-md)] hover:-translate-y-1 hover:border-border-strong hover:shadow-[var(--shadow-lift)]"
                >
                  {/* Accent sheen on hover */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-accent to-transparent transition-transform duration-[var(--motion-dur-lg)] ease-[var(--motion-ease-out)] group-hover:scale-x-100"
                  />

                  <div className="flex items-start justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-page text-ink transition-[background-color,border-color,color,transform] duration-[var(--motion-dur-sm)] group-hover:border-accent group-hover:text-accent-foreground group-hover:bg-accent group-hover:scale-[1.08]">
                      <s.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-muted transition-transform duration-[var(--motion-dur-sm)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                      aria-hidden
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {s.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted text-pretty">
                      {s.description}
                    </p>
                  </div>

                  <ul className="mt-auto flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded border border-border bg-page px-2 py-0.5 font-mono text-[11px] text-muted transition-colors duration-[var(--motion-dur-sm)] group-hover:border-border-strong"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
