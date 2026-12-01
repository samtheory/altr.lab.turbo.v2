import type { Metadata } from "next";
import Link from "next/link";

import { catalogCount } from "@/catalog/entries";
import { UseTestGallery } from "@/components/use-test/use-test-gallery";

export const metadata: Metadata = {
  title: "Use test · Apolyx",
  description:
    "Living gallery of every Apolyx Base, Background, Custom, Blocks, and Pages surface with a live demo.",
};

const NAV = [
  { href: "#base", label: "Base" },
  { href: "#background", label: "Background" },
  { href: "#custom", label: "Custom" },
  { href: "#blocks", label: "Blocks" },
  { href: "#pages", label: "Pages" },
] as const;

export default function UseTestPage() {
  const total = catalogCount();

  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(ellipse_at_top,color-mix(in_oklch,var(--primary)_18%,transparent),transparent_65%)]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <header className="mb-14 max-w-2xl space-y-5">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Use test · {total} surfaces
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Every documented surface, live.
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            Full coverage of Base, Background, Custom, Blocks, and Pages — synced from the
            catalog so new demos show up here automatically. Jump a section, then open docs for
            the API.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <nav aria-label="Use test sections" className="flex flex-wrap gap-2">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-border/80 bg-background/70 px-3 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <Link
              href="/catalog"
              className="font-mono text-[11px] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Catalog cards
            </Link>
          </div>
        </header>

        <UseTestGallery />
      </div>
    </div>
  );
}
