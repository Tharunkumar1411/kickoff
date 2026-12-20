"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";
import { cn } from "@/lib/cn";

const faqs = [
  {
    question: "What size of engagement do you typically take on?",
    answer:
      "We work across the full range — from a focused 4–6 week sprint to multi-quarter builds. The best fit is projects where product, engineering and AI decisions need to be made together.",
  },
  {
    question: "Which engagement models do you offer?",
    answer:
      "Fixed-scope projects for well-defined builds, dedicated product teams for ongoing work, and hourly or retainer models for continuous improvement. We'll suggest the right shape after discovery.",
  },
  {
    question: "What does your technology stack look like?",
    answer:
      "TypeScript, Next.js, React Native, Node, Python, PostgreSQL, Redis, AWS and Vercel form the core. For AI we work across OpenAI, Anthropic and open-weights models, with LangGraph and bespoke tooling as needed.",
  },
  {
    question: "Do you work with early-stage startups?",
    answer:
      "Yes. A significant share of our work is building MVPs and v1 products for founders. We can act as a technical co-builder, help you set up the first engineering hire, or hand over a clean, documented codebase.",
  },
  {
    question: "How do you price projects?",
    answer:
      "For most engagements we quote a fixed price per phase, with the scope and acceptance criteria agreed upfront. For dedicated teams we use a monthly rate. Either way, you'll see the number before the work begins.",
  },
  {
    question: "Can you work with our existing team and codebase?",
    answer:
      "Absolutely. We regularly plug into existing engineering teams, inherit codebases, or operate as an embedded partner inside your product org.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="faq-heading" className="bg-page">
      <Container>
        <div className="grid gap-12 py-24 md:py-28 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Common questions, answered up front."
              description="If something's missing, start a conversation — we'll come back with a straight answer."
            />
          </Reveal>

          <RevealGroup
            as="ul"
            stagger={0.05}
            className="divide-y divide-border rounded-xl border border-border bg-surface"
          >
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <RevealItem as="li" key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-trigger-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition-colors hover:bg-page md:px-7"
                  >
                    <span className="font-display text-base font-semibold text-ink md:text-lg">
                      {item.question}
                    </span>
                    <span
                      className={cn(
                        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-page text-ink transition-transform duration-300",
                        isOpen && "rotate-45 border-accent bg-accent/10",
                      )}
                    >
                      <Plus className="h-4 w-4" aria-hidden />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="panel"
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${i}`}
                        initial={
                          reduce ? { opacity: 1, height: "auto" } : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          reduce ? { opacity: 0, height: 0 } : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: 0.3,
                          ease: [0.22, 1, 0.36, 1] as [
                            number,
                            number,
                            number,
                            number,
                          ],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-sm leading-relaxed text-muted md:px-7 md:pb-7 md:text-base">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
