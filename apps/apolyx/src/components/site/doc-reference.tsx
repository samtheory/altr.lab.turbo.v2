import { ExternalLink } from "lucide-react";
import { cn } from "@altr/apolyx";

import type { DocReferenceMeta } from "@/lib/doc-references";

/** Live attribution chip — pulsing status + source label (Original or inspired-by). */
export function DocReference({
  reference,
  className,
}: {
  reference?: DocReferenceMeta;
  className?: string;
}) {
  if (!reference) return null;

  const label =
    reference.kind === "idea" ? reference.label : `Inspired by ${reference.label}`;

  const inner = (
    <>
      <span className="relative flex size-2 shrink-0" aria-hidden>
        <span className="absolute inset-0 animate-ping rounded-full bg-success/55 motion-reduce:hidden" />
        <span className="relative size-2 rounded-full bg-success shadow-[0_0_0_3px_color-mix(in_oklch,var(--success)_22%,transparent)]" />
      </span>
      <span className="truncate">{label}</span>
      {reference.href ? (
        <ExternalLink className="size-3 shrink-0 opacity-60" aria-hidden />
      ) : null}
    </>
  );

  const classes = cn(
    "inline-flex max-w-full items-center gap-2 rounded-full border border-border/70 bg-muted/40 px-2.5 py-1",
    "font-mono text-[11px] tracking-wide text-muted-foreground",
    "transition-colors hover:border-border hover:text-foreground",
    className,
  );

  if (reference.href) {
    return (
      <a
        href={reference.href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        title={label}
      >
        {inner}
      </a>
    );
  }

  return (
    <span className={classes} title={label}>
      {inner}
    </span>
  );
}
