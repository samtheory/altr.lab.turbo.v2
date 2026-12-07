import { Check } from "lucide-react";
import { cn } from "@altr/apolyx";

/** Circular green tick — component passed the Apolyx benchmark pass. */
export function DocBenchmarkBadge({
  benchmarked,
  className,
}: {
  benchmarked?: boolean;
  className?: string;
}) {
  if (!benchmarked) return null;

  return (
    <span
      role="img"
      aria-label="Benchmark complete"
      title="Benchmark complete"
      className={cn(
        "inline-flex size-4 shrink-0 items-center justify-center rounded-full",
        "bg-success text-success-foreground shadow-[0_0_0_1px_color-mix(in_oklch,var(--success)_35%,transparent)]",
        className,
      )}
    >
      <Check aria-hidden className="size-2.5 stroke-[3]" />
    </span>
  );
}
