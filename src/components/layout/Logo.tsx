import Link from "next/link";
import { cn } from "@/lib/cn";
import { site } from "@/config/site";

interface LogoProps {
  tone?: "light" | "dark";
  className?: string;
}

export function Logo({ tone = "light", className }: LogoProps) {
  const isDark = tone === "dark";
  return (
    <Link
      href="/"
      aria-label={`${site.name} — home`}
      className={cn(
        "group inline-flex items-center gap-2.5 font-display text-base font-semibold tracking-tight",
        isDark ? "text-ink-invert" : "text-ink",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "relative inline-flex h-7 w-7 items-center justify-center rounded-md border transition-colors duration-200",
          isDark
            ? "border-border-invert bg-ink-dark"
            : "border-border bg-surface",
        )}
      >
        <span
          className={cn(
            "h-2.5 w-2.5 rounded-[3px] bg-accent transition-transform duration-300 group-hover:rotate-45",
          )}
        />
      </span>
      <span>{site.shortName}</span>
    </Link>
  );
}
