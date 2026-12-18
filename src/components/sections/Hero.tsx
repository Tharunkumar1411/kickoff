"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { site } from "@/config/site";

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay = 0) =>
    reduce
      ? { initial: false, animate: undefined }
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.6,
            delay,
            ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
          },
        };

  return (
    <section className="relative isolate overflow-hidden bg-ink-dark text-ink-invert">
      {/* Subtle ambient halo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-32 left-1/2 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-0 right-[-10%] h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
      </div>

      {/* Fine grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at 50% 30%, black 40%, transparent 85%)",
        }}
      />

      <Container>
        <div className="grid items-center gap-12 pt-28 pb-24 md:pt-32 md:pb-28 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-36 lg:pb-32">
          <div className="flex flex-col gap-8">
            <motion.span
              {...fade(0)}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-border-invert bg-white/[0.03] px-3 py-1.5 font-mono text-xs tracking-[0.18em] uppercase text-muted-invert"
            >
              <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden />
              Product engineering · AI · Cloud
            </motion.span>

            <motion.h1
              {...fade(0.08)}
              className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-[4.25rem]"
            >
              We turn ambitious ideas into{" "}
              <span className="text-accent">intelligent digital products.</span>
            </motion.h1>

            <motion.p
              {...fade(0.16)}
              className="max-w-xl text-lg leading-relaxed text-muted-invert text-pretty"
            >
              We partner with startups and growing businesses to design, build
              and scale digital products through engineering, AI and modern
              cloud technologies.
            </motion.p>

            <motion.div
              {...fade(0.24)}
              className="flex flex-wrap items-center gap-3"
            >
              <Button href={site.cta.primary.href} size="lg" withArrow>
                {site.cta.primary.label}
              </Button>
              <Button
                href={site.cta.secondary.href}
                variant="outline-invert"
                size="lg"
              >
                {site.cta.secondary.label}
              </Button>
            </motion.div>

            <motion.dl
              {...fade(0.32)}
              className="grid max-w-md grid-cols-3 gap-6 border-t border-border-invert pt-8"
            >
              {[
                { value: "15+", label: "Products shipped" },
                { value: "7", label: "Core services" },
                { value: "100%", label: "In-house team" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <dt className="font-display text-2xl font-semibold text-ink-invert">
                    {s.value}
                  </dt>
                  <dd className="text-xs text-muted-invert">{s.label}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            {...fade(0.2)}
            className="relative mx-auto w-full max-w-xl lg:max-w-none"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative aspect-[5/6] w-full">
      {/* Back glow */}
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[32px] bg-gradient-to-br from-accent/15 via-transparent to-transparent blur-2xl"
      />

      {/* Background product card */}
      <div className="absolute inset-x-6 top-0 bottom-20 rotate-[-4deg] rounded-2xl border border-border-invert bg-ink-dark/60 p-5 shadow-2xl backdrop-blur-sm">
        <div className="flex items-center gap-1.5 pb-4">
          <span className="h-2.5 w-2.5 rounded-full bg-border-invert" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-invert" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-invert" />
          <span className="ml-3 font-mono text-[10px] tracking-widest uppercase text-muted-invert">
            analytics.dashboard
          </span>
        </div>
        <div className="grid grid-cols-6 gap-2">
          {Array.from({ length: 48 }).map((_, i) => {
            const h = 20 + ((i * 37) % 60);
            return (
              <div
                key={i}
                className="w-full rounded-sm bg-white/[0.07]"
                style={{ height: `${h}%` }}
              />
            );
          })}
        </div>
      </div>

      {/* Foreground primary card */}
      <div className="absolute inset-x-0 top-8 bottom-0 rotate-[2deg] rounded-2xl border border-border-invert bg-[#15201a] p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
        <div className="flex items-center justify-between pb-5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="font-mono text-[11px] tracking-widest uppercase text-muted-invert">
              build.pipeline
            </span>
          </div>
          <ArrowUpRight className="h-4 w-4 text-muted-invert" aria-hidden />
        </div>

        <div className="space-y-3">
          {[
            { label: "Discovery", v: 100, tone: "bg-accent" },
            { label: "Design System", v: 92, tone: "bg-accent" },
            { label: "Core engineering", v: 74, tone: "bg-accent" },
            { label: "AI integration", v: 58, tone: "bg-accent/70" },
            { label: "QA & launch prep", v: 34, tone: "bg-accent/50" },
          ].map((row) => (
            <div key={row.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-medium text-ink-invert">
                <span>{row.label}</span>
                <span className="font-mono text-muted-invert">{row.v}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                <div
                  className={`h-full rounded-full ${row.tone}`}
                  style={{ width: `${row.v}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-3 gap-2 border-t border-border-invert pt-5">
          {[
            { label: "Uptime", value: "99.98%" },
            { label: "p95", value: "142ms" },
            { label: "Deploys", value: "48/wk" },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-md border border-border-invert/60 bg-white/[0.02] p-2.5"
            >
              <div className="font-display text-sm font-semibold text-ink-invert">
                {m.value}
              </div>
              <div className="font-mono text-[9px] tracking-[0.12em] uppercase text-muted-invert">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
