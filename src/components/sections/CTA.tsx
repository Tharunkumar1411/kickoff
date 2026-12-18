import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { site } from "@/config/site";

export function CTA() {
  return (
    <section aria-labelledby="cta-heading" className="bg-page pb-24">
      <Container>
        <FadeIn>
          <div className="relative overflow-hidden rounded-2xl border border-border bg-ink-dark px-8 py-16 text-ink-invert md:px-14 md:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-16 -right-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-20 left-0 h-60 w-60 rounded-full bg-accent/10 blur-3xl"
            />

            <div className="relative grid gap-10 md:grid-cols-[1.5fr_1fr] md:items-end">
              <div className="flex flex-col gap-5">
                <span className="w-fit font-mono text-xs tracking-[0.18em] uppercase text-accent">
                  Start a conversation
                </span>
                <h2
                  id="cta-heading"
                  className="font-display text-3xl font-semibold tracking-tight text-balance md:text-4xl lg:text-5xl"
                >
                  Have an idea that deserves a real engineering team?
                </h2>
                <p className="max-w-md text-muted-invert text-pretty">
                  Tell us what you&apos;re trying to build. We&apos;ll come back
                  within one business day with an honest view on scope, cost
                  and timeline.
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 md:items-end">
                <Button href={site.cta.primary.href} size="lg" withArrow>
                  {site.cta.primary.label}
                </Button>
                {site.contact.email && (
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="font-mono text-xs tracking-[0.14em] uppercase text-muted-invert hover:text-accent"
                  >
                    or {site.contact.email}
                  </a>
                )}
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
