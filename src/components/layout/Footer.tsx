import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { footerNav, site } from "@/config/site";
import type { SVGProps } from "react";

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.56 0h4.37v1.92h.06c.61-1.08 2.1-2.22 4.33-2.22 4.63 0 5.48 2.95 5.48 6.78V22h-4.56v-6.2c0-1.48-.03-3.39-2.11-3.39-2.12 0-2.44 1.6-2.44 3.28V22H7.78V8z" />
    </svg>
  );
}

function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.96 3.21 9.16 7.67 10.65.56.1.77-.24.77-.54 0-.27-.01-1.17-.02-2.12-3.12.68-3.78-1.33-3.78-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.49-.28-5.11-1.25-5.11-5.57 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.12 1.16a10.8 10.8 0 015.68 0c2.17-1.46 3.12-1.16 3.12-1.16.62 1.54.23 2.68.11 2.96.72.79 1.16 1.8 1.16 3.03 0 4.34-2.62 5.28-5.13 5.56.4.34.76 1.02.76 2.06 0 1.49-.01 2.69-.01 3.06 0 .3.2.65.77.54 4.46-1.49 7.67-5.69 7.67-10.65C23.25 5.48 18.27.5 12 .5z" />
    </svg>
  );
}

function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M18.244 2H21.5l-7.5 8.565L22.75 22h-6.84l-5.364-7.01L4.25 22H1l8.022-9.166L1.25 2h7.015l4.855 6.418L18.244 2zm-1.2 18h1.89L7.08 4H5.08l11.964 16z" />
    </svg>
  );
}

const socialLinks = [
  { key: "linkedin", icon: LinkedInIcon, label: "LinkedIn" },
  { key: "github", icon: GithubIcon, label: "GitHub" },
  { key: "x", icon: XIcon, label: "X / Twitter" },
] as const;

export function Footer() {
  const year = 2026;

  return (
    <footer className="bg-ink-dark text-ink-invert mt-24">
      <Container>
        <div className="grid gap-12 py-20 lg:grid-cols-[1.4fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <Logo tone="dark" />
            <p className="max-w-sm text-muted-invert text-sm leading-relaxed">
              {site.description}
            </p>

            {site.contact.email && (
              <Link
                href={`mailto:${site.contact.email}`}
                className="group inline-flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-ink-invert hover:text-accent transition-colors"
              >
                {site.contact.email}
                <ArrowUpRight
                  className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </Link>
            )}

            <div className="flex gap-2">
              {socialLinks.map(({ key, icon: Icon, label }) => {
                const href = site.social[key as keyof typeof site.social];
                if (!href) return null;
                return (
                  <Link
                    key={key}
                    href={href}
                    aria-label={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border-invert text-muted-invert transition-[background-color,border-color,color,transform] duration-[var(--motion-dur-sm)] hover:-translate-y-0.5 hover:border-accent hover:bg-accent/10 hover:text-accent"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {Object.entries(footerNav).map(([group, items]) => (
              <div key={group} className="flex flex-col gap-4">
                <h3 className="font-mono text-xs tracking-[0.18em] uppercase text-muted-invert">
                  {group}
                </h3>
                <ul className="flex flex-col gap-3">
                  {items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-ink-invert/85 hover:text-accent transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-border-invert py-6 text-xs text-muted-invert sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="font-mono tracking-[0.12em] uppercase">
            Product engineering · AI · Cloud
          </p>
        </div>
      </Container>
    </footer>
  );
}
