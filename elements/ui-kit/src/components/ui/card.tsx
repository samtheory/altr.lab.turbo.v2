import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

export type CardVariant =
  | "default"
  | "soft"
  | "outline"
  | "glass"
  | "elevated"
  | "ghost"
  | "accent";

export type CardSize = "sm" | "md" | "lg";

const cardVariants = cva(
  "group/card rounded-xl border text-card-foreground transition-[border-color,background-color,box-shadow,transform,backdrop-filter] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
  {
    variants: {
      variant: {
        default: "border-border bg-card shadow-sm",
        soft: "border-transparent bg-muted/45 shadow-none",
        outline: "border-border bg-transparent shadow-none",
        glass:
          "border-border/50 bg-background/55 shadow-sm backdrop-blur-md",
        elevated:
          "border-border/70 bg-card shadow-[0_1px_0_color-mix(in_oklch,var(--foreground)_6%,transparent),0_16px_40px_-20px_color-mix(in_oklch,var(--foreground)_32%,transparent)]",
        ghost: "border-transparent bg-transparent shadow-none",
        accent:
          "border-border/60 bg-card shadow-sm [box-shadow:inset_3px_0_0_0_var(--primary),0_1px_2px_color-mix(in_oklch,var(--foreground)_6%,transparent)]",
      },
      size: {
        sm: "",
        md: "",
        lg: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export type CardProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof cardVariants> & {
    /** Soft lift on hover — useful for clickable cards. */
    interactive?: boolean;
    ref?: React.Ref<HTMLDivElement>;
  };

export function Card({
  className,
  variant = "default",
  size = "md",
  interactive = false,
  ref,
  ...props
}: CardProps) {
  const resolvedSize = size ?? "md";
  return (
    <div
      ref={ref}
      data-slot="card"
      data-variant={variant ?? "default"}
      data-size={resolvedSize}
      data-interactive={interactive || undefined}
      className={cn(
        cardVariants({ variant, size: resolvedSize }),
        interactive &&
          "hover:-translate-y-0.5 hover:shadow-[0_1px_0_color-mix(in_oklch,var(--foreground)_8%,transparent),0_22px_48px_-22px_color-mix(in_oklch,var(--foreground)_36%,transparent)] active:translate-y-0",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({
  className,
  ref,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { ref?: React.Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      data-slot="card-header"
      className={cn(
        "flex flex-col gap-1.5 p-6",
        "group-data-[size=sm]/card:gap-1 group-data-[size=sm]/card:p-4",
        "group-data-[size=lg]/card:gap-2 group-data-[size=lg]/card:p-8",
        className,
      )}
      {...props}
    />
  );
}

export type CardTitleProps = React.HTMLAttributes<HTMLHeadingElement> & {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  ref?: React.Ref<HTMLHeadingElement>;
};

export function CardTitle({
  as: Comp = "h3",
  className,
  ref,
  ...props
}: CardTitleProps) {
  return (
    <Comp
      ref={ref}
      data-slot="card-title"
      className={cn(
        "font-display text-2xl font-semibold leading-none tracking-tight",
        "group-data-[size=sm]/card:text-lg",
        "group-data-[size=lg]/card:text-[1.75rem]",
        className,
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ref,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement> & {
  ref?: React.Ref<HTMLParagraphElement>;
}) {
  return (
    <p
      ref={ref}
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ref,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { ref?: React.Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      data-slot="card-content"
      className={cn(
        "p-6 pt-0",
        "group-data-[size=sm]/card:p-4 group-data-[size=sm]/card:pt-0",
        "group-data-[size=lg]/card:p-8 group-data-[size=lg]/card:pt-0",
        className,
      )}
      {...props}
    />
  );
}

export function CardFooter({
  className,
  ref,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { ref?: React.Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      data-slot="card-footer"
      className={cn(
        "flex items-center p-6 pt-0",
        "group-data-[size=sm]/card:p-4 group-data-[size=sm]/card:pt-0",
        "group-data-[size=lg]/card:p-8 group-data-[size=lg]/card:pt-0",
        className,
      )}
      {...props}
    />
  );
}

export { cardVariants };
