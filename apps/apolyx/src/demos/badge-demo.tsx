"use client";

import { Badge } from "@altr/apolyx";

const VARIANTS = [
  "default",
  "secondary",
  "outline",
  "success",
  "warning",
  "info",
  "destructive",
] as const;

const APPEARANCES = ["solid", "soft", "outline", "glass", "accent"] as const;

export default function BadgeDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-8">
      <section className="space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Variants · solid
        </p>
        <div className="flex flex-wrap gap-2">
          {VARIANTS.map((variant) => (
            <Badge key={variant} variant={variant} appearance="solid">
              {variant}
            </Badge>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Appearances · success
        </p>
        <div className="flex flex-wrap gap-2">
          {APPEARANCES.map((appearance) => (
            <Badge
              key={appearance}
              variant="success"
              appearance={appearance}
              dot={appearance !== "accent"}
            >
              {appearance}
            </Badge>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Size · shape · dot
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Badge size="sm" appearance="soft" variant="info" dot>
            sm soft
          </Badge>
          <Badge size="md" appearance="glass" variant="warning" shape="pill" dot>
            md glass pill
          </Badge>
          <Badge size="lg" appearance="accent" variant="destructive">
            lg accent
          </Badge>
          <Badge size="lg" appearance="solid" variant="default" shape="pill" dot>
            Live
          </Badge>
        </div>
      </section>
    </div>
  );
}
