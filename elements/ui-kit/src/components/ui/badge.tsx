"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

export type BadgeVariant =
  | "default"
  | "secondary"
  | "outline"
  | "success"
  | "warning"
  | "info"
  | "destructive";

export type BadgeAppearance = "solid" | "soft" | "outline" | "glass" | "accent";

export type BadgeSize = "sm" | "md" | "lg";

export type BadgeShape = "rounded" | "pill";

const badgeVariants = cva(
  "inline-flex items-center justify-center gap-1.5 border font-semibold transition-[border-color,background-color,box-shadow,opacity,color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      variant: {
        default: "",
        secondary: "",
        outline: "",
        success: "",
        warning: "",
        info: "",
        destructive: "",
      },
      appearance: {
        solid: "border-transparent shadow-sm",
        soft: "",
        outline: "bg-transparent shadow-none",
        glass:
          "border-border/50 bg-background/55 shadow-sm backdrop-blur-md",
        accent:
          "border-border/60 bg-card/80 ps-2 shadow-sm",
      },
      size: {
        sm: "h-5 px-1.5 text-[10px] leading-none",
        md: "h-6 px-2.5 text-xs leading-none",
        lg: "h-7 px-3 text-sm leading-none",
      },
      shape: {
        rounded: "rounded-md",
        pill: "rounded-full",
      },
    },
    compoundVariants: [
      // solid
      {
        appearance: "solid",
        variant: "default",
        className: "bg-primary text-primary-foreground",
      },
      {
        appearance: "solid",
        variant: "secondary",
        className: "bg-secondary text-secondary-foreground shadow-none",
      },
      {
        appearance: "solid",
        variant: "outline",
        className:
          "border-border bg-transparent text-foreground shadow-none",
      },
      {
        appearance: "solid",
        variant: "success",
        className: "bg-success text-success-foreground",
      },
      {
        appearance: "solid",
        variant: "warning",
        className: "bg-warning text-warning-foreground",
      },
      {
        appearance: "solid",
        variant: "info",
        className: "bg-info text-info-foreground",
      },
      {
        appearance: "solid",
        variant: "destructive",
        className: "bg-destructive text-destructive-foreground",
      },
      // soft
      {
        appearance: "soft",
        variant: "default",
        className: "border-primary/25 bg-primary/10 text-primary",
      },
      {
        appearance: "soft",
        variant: "secondary",
        className: "border-border bg-secondary/70 text-secondary-foreground",
      },
      {
        appearance: "soft",
        variant: "outline",
        className: "border-border/80 bg-muted/40 text-foreground",
      },
      {
        appearance: "soft",
        variant: "success",
        className: "border-success/30 bg-success/10 text-success",
      },
      {
        appearance: "soft",
        variant: "warning",
        className: "border-warning/30 bg-warning/10 text-warning",
      },
      {
        appearance: "soft",
        variant: "info",
        className: "border-info/30 bg-info/10 text-info",
      },
      {
        appearance: "soft",
        variant: "destructive",
        className: "border-destructive/30 bg-destructive/10 text-destructive",
      },
      // outline appearance
      {
        appearance: "outline",
        variant: "default",
        className: "border-primary/45 text-primary",
      },
      {
        appearance: "outline",
        variant: "secondary",
        className: "border-border text-foreground",
      },
      {
        appearance: "outline",
        variant: "outline",
        className: "border-border text-foreground",
      },
      {
        appearance: "outline",
        variant: "success",
        className: "border-success/50 text-success",
      },
      {
        appearance: "outline",
        variant: "warning",
        className: "border-warning/50 text-warning",
      },
      {
        appearance: "outline",
        variant: "info",
        className: "border-info/50 text-info",
      },
      {
        appearance: "outline",
        variant: "destructive",
        className: "border-destructive/50 text-destructive",
      },
      // glass
      {
        appearance: "glass",
        variant: "default",
        className: "text-foreground",
      },
      {
        appearance: "glass",
        variant: "secondary",
        className: "text-foreground",
      },
      {
        appearance: "glass",
        variant: "outline",
        className: "text-foreground",
      },
      {
        appearance: "glass",
        variant: "success",
        className: "border-success/35 bg-success/10 text-foreground",
      },
      {
        appearance: "glass",
        variant: "warning",
        className: "border-warning/35 bg-warning/10 text-foreground",
      },
      {
        appearance: "glass",
        variant: "info",
        className: "border-info/35 bg-info/10 text-foreground",
      },
      {
        appearance: "glass",
        variant: "destructive",
        className: "border-destructive/35 bg-destructive/10 text-foreground",
      },
      // accent (left stripe)
      {
        appearance: "accent",
        variant: "default",
        className: "border-l-[3px] border-l-primary text-foreground",
      },
      {
        appearance: "accent",
        variant: "secondary",
        className: "border-l-[3px] border-l-foreground/35 text-foreground",
      },
      {
        appearance: "accent",
        variant: "outline",
        className: "border-l-[3px] border-l-border text-foreground",
      },
      {
        appearance: "accent",
        variant: "success",
        className: "border-l-[3px] border-l-success text-foreground",
      },
      {
        appearance: "accent",
        variant: "warning",
        className: "border-l-[3px] border-l-warning text-foreground",
      },
      {
        appearance: "accent",
        variant: "info",
        className: "border-l-[3px] border-l-info text-foreground",
      },
      {
        appearance: "accent",
        variant: "destructive",
        className: "border-l-[3px] border-l-destructive text-foreground",
      },
    ],
    defaultVariants: {
      variant: "default",
      appearance: "solid",
      size: "md",
      shape: "rounded",
    },
  },
);

const dotTone: Record<BadgeVariant, string> = {
  default: "bg-primary-foreground",
  secondary: "bg-secondary-foreground",
  outline: "bg-foreground",
  success: "bg-success-foreground",
  warning: "bg-warning-foreground",
  info: "bg-info-foreground",
  destructive: "bg-destructive-foreground",
};

const softDotTone: Record<BadgeVariant, string> = {
  default: "bg-primary",
  secondary: "bg-foreground/60",
  outline: "bg-foreground/60",
  success: "bg-success",
  warning: "bg-warning",
  info: "bg-info",
  destructive: "bg-destructive",
};

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants> & {
    ref?: React.Ref<HTMLSpanElement>;
    /** Leading status dot. */
    dot?: boolean;
  };

export function Badge({
  className,
  variant = "default",
  appearance = "solid",
  size = "md",
  shape = "rounded",
  dot = false,
  ref,
  children,
  ...props
}: BadgeProps) {
  const resolvedVariant = (variant ?? "default") as BadgeVariant;
  const resolvedAppearance = (appearance ?? "solid") as BadgeAppearance;
  const resolvedSize = (size ?? "md") as BadgeSize;
  const resolvedShape = (shape ?? "rounded") as BadgeShape;
  const solidDot =
    resolvedAppearance === "solid" && resolvedVariant !== "outline";

  return (
    <span
      ref={ref}
      data-slot="badge"
      data-variant={resolvedVariant}
      data-appearance={resolvedAppearance}
      data-size={resolvedSize}
      data-shape={resolvedShape}
      className={cn(
        badgeVariants({
          variant: resolvedVariant,
          appearance: resolvedAppearance,
          size: resolvedSize,
          shape: resolvedShape,
        }),
        className,
      )}
      {...props}
    >
      {dot ? (
        <span
          aria-hidden
          data-slot="badge-dot"
          className={cn(
            "size-1.5 shrink-0 rounded-full",
            solidDot
              ? cn(dotTone[resolvedVariant], "opacity-90")
              : softDotTone[resolvedVariant],
          )}
        />
      ) : null}
      {children}
    </span>
  );
}

export { badgeVariants };
