import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";

const projects = [
  {
    slug: "atlas-analytics",
    label: "Internal Product Demo",
    industry: "SaaS · B2B",
    title: "Atlas — product analytics with an AI co-pilot",
    description:
      "An analytics workspace with natural-language querying, auto-generated cohorts and shareable insight boards.",
    tech: ["Next.js", "PostgreSQL", "OpenAI", "Vercel"],
    accent: "from-accent/30 via-accent/5 to-transparent",
    visual: "dashboard",
  },
  {
    slug: "lens-ops",
    label: "Concept Project",
    industry: "SME · Operations",
    title: "Lens — internal ops cockpit for growing teams",
    description:
      "Consolidates CRM, support, billing and stock into a single operations view with role-based access.",
    tech: ["TypeScript", "tRPC", "Prisma"],
    accent: "from-sky-400/25 via-sky-400/5 to-transparent",
    visual: "ops",
  },
  {
    slug: "paper-agents",
    label: "Internal Product Demo",
    industry: "AI · Research",
    title: "Paper — long-form document agent",
    description:
      "A RAG-first agent that reads private documents, drafts responses and keeps a full citation trail.",
    tech: ["Python", "LangGraph", "pgvector"],
    accent: "from-violet-400/25 via-violet-400/5 to-transparent",
    visual: "rag",
  },
] as const;

function MiniVisual({ kind }: { kind: "dashboard" | "ops" | "rag" }) {
  if (kind === "dashboard") {
    return (
      <div className="flex h-full flex-col gap-2 p-5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-border-strong" />
          <span className="h-2 w-2 rounded-full bg-border-strong" />
          <span className="h-2 w-2 rounded-full bg-border-strong" />
        </div>
        <div className="grid flex-1 grid-cols-6 items-end gap-1.5">
          {Array.from({ length: 24 }).map((_, i) => {
            const h = 25 + ((i * 53) % 65);
            const isAccent = i % 5 === 0;
            return (
              <div
                key={i}
                className={`w-full rounded-sm ${isAccent ? "bg-accent/80" : "bg-ink/10"}`}
                style={{ height: `${h}%` }}
              />
            );
          })}
        </div>
      </div>
    );
  }
  if (kind === "ops") {
    return (
      <div className="flex h-full flex-col gap-2 p-5">
        {["Orders", "Support", "Billing", "Inventory"].map((row, i) => (
          <div
            key={row}
            className="flex items-center gap-3 rounded-md border border-border bg-surface px-3 py-2"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-accent" : "bg-border-strong"}`}
            />
            <span className="font-mono text-[10px] tracking-widest uppercase text-muted">
              {row}
            </span>
            <span className="ml-auto font-display text-sm font-semibold text-ink">
              {[128, 42, 7, 912][i]}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col gap-3 p-5">
      <div className="rounded-md border border-border bg-surface px-3 py-2">
        <div className="font-mono text-[10px] tracking-widest uppercase text-muted">
          Prompt
        </div>
        <div className="mt-1 text-xs text-ink">
          Summarise our FY24 shareholder report.
        </div>
      </div>
      <div className="rounded-md border border-accent/50 bg-accent/10 px-3 py-2">
        <div className="font-mono text-[10px] tracking-widest uppercase text-accent-foreground">
          Agent · with 3 citations
        </div>
        <div className="mt-1 space-y-1">
          <div className="h-1.5 w-full rounded-full bg-ink/10" />
          <div className="h-1.5 w-11/12 rounded-full bg-ink/10" />
          <div className="h-1.5 w-9/12 rounded-full bg-ink/10" />
        </div>
      </div>
    </div>
  );
}

export function FeaturedWork() {
  return (
    <section
      aria-labelledby="work-heading"
      className="bg-surface border-y border-border"
    >
      <Container>
        <div className="flex flex-col gap-12 py-24 md:py-28">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                eyebrow="Featured Work"
                title="A closer look at what we ship."
                description="A mix of client engagements and internal product demos — every build stands on real engineering."
              />
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 self-start whitespace-nowrap font-mono text-xs tracking-[0.18em] uppercase text-ink hover:text-accent"
              >
                All work
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </Link>
            </div>
          </Reveal>

          <RevealGroup
            as="ul"
            stagger={0.1}
            className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {projects.map((p) => (
              <RevealItem as="li" key={p.slug}>
                <Link
                  href={`/work/${p.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-[transform,border-color,box-shadow] duration-[var(--motion-dur-md)] hover:-translate-y-1 hover:border-border-strong hover:shadow-[var(--shadow-lift)]"
                >
                  <div
                    className={`relative aspect-[5/3] overflow-hidden border-b border-border bg-gradient-to-br ${p.accent} bg-page`}
                  >
                    <div className="h-full w-full transition-transform duration-[var(--motion-dur-lg)] ease-[var(--motion-ease-out)] group-hover:scale-[1.04]">
                      <MiniVisual kind={p.visual} />
                    </div>
                    <span className="absolute top-3 left-3 rounded-full bg-ink-dark/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] uppercase text-ink-invert transition-transform duration-[var(--motion-dur-sm)] group-hover:-translate-y-0.5">
                      {p.label}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-muted">
                      {p.industry}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-ink transition-colors duration-[var(--motion-dur-sm)] group-hover:text-accent-foreground">
                      {p.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted text-pretty">
                      {p.description}
                    </p>
                    <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
                      {p.tech.map((t) => (
                        <li
                          key={t}
                          className="rounded border border-border bg-page px-2 py-0.5 font-mono text-[11px] text-muted transition-colors duration-[var(--motion-dur-sm)] group-hover:border-border-strong"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
