"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@altr/apolyx";

import {
  CATALOG_SECTIONS,
  catalogCount,
  catalogEntries,
  type CatalogEntry,
  type CatalogSection,
} from "@/catalog/entries";
import { demos } from "@/demos";
import { DocStatusBadge } from "@/components/site/doc-status-badge";

const SECTION_COPY: Record<
  CatalogSection,
  { title: string; description: string }
> = {
  base: {
    title: "Everyday controls in real layouts",
    description:
      "Buttons, fields, surfaces, overlays, navigation, and data — the primitives product screens lean on daily.",
  },
  background: {
    title: "Atmosphere behind the content",
    description:
      "Fields and patterns that stay subordinate — hero wash, not the product itself.",
  },
  custom: {
    title: "Special-case widgets under pressure",
    description:
      "Agent chrome, ornament cards, and motion surfaces that show up when the product needs them.",
  },
  blocks: {
    title: "Sections that already compose the kit",
    description:
      "Marketing and product sections built from Base + Custom pieces — ready to drop into a page.",
  },
  pages: {
    title: "Full screens from the same parts",
    description:
      "Page-scale layouts you can open as starting points — settings, auth, chat, and landing.",
  },
};

function frameFor(section: CatalogSection): "plain" | "stage" | "bleed" {
  if (section === "background" || section === "pages") return "bleed";
  if (section === "blocks") return "stage";
  return "plain";
}

function DemoFrame({
  frame,
  children,
}: {
  frame: "plain" | "stage" | "bleed";
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border/70",
        frame === "plain" && "bg-card/40 p-5 sm:p-6",
        frame === "stage" && "bg-muted/25 p-5 sm:p-8",
        frame === "bleed" && "bg-background p-0",
      )}
    >
      <div
        className={cn(
          "flex w-full justify-center",
          frame === "bleed" ? "min-h-40 items-stretch" : "min-h-24 items-center",
        )}
      >
        {children}
      </div>
    </div>
  );
}

function UseTestCard({
  entry,
  frame,
}: {
  entry: CatalogEntry;
  frame: "plain" | "stage" | "bleed";
}) {
  const Demo = demos[entry.demo];
  if (!Demo) return null;

  return (
    <article className="group space-y-3">
      <div className="flex flex-wrap items-end justify-between gap-3 px-0.5">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-base font-semibold tracking-tight sm:text-lg">
              {entry.title}
            </h3>
            <DocStatusBadge status={entry.status} />
            <Link
              href={entry.href}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Docs
              <ArrowUpRight className="size-3" aria-hidden />
            </Link>
          </div>
          <p className="text-sm text-muted-foreground text-pretty">{entry.description}</p>
        </div>
      </div>
      <DemoFrame frame={frame}>
        <Demo />
      </DemoFrame>
    </article>
  );
}

export function UseTestGallery() {
  return (
    <div className="space-y-24 pb-24">
      {CATALOG_SECTIONS.map((section) => {
        const entries = catalogEntries.filter((e) => e.section === section.id);
        if (entries.length === 0) return null;
        const copy = SECTION_COPY[section.id];
        const frame = frameFor(section.id);

        return (
          <section key={section.id} id={section.id} className="scroll-mt-24 space-y-8">
            <header className="max-w-2xl space-y-3">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                {section.label}
                <span className="ms-2 tabular-nums text-muted-foreground/80">
                  {catalogCount(section.id)}
                </span>
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                {copy.title}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground text-pretty">
                {copy.description}
              </p>
            </header>

            <div
              className={cn(
                "grid gap-8",
                section.id === "pages" || section.id === "blocks"
                  ? "grid-cols-1"
                  : "grid-cols-1 xl:grid-cols-2",
              )}
            >
              {entries.map((entry) => (
                <UseTestCard key={entry.id} entry={entry} frame={frame} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
