"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";

import { cn } from "../../lib/utils";
import { Slot } from "../../primitives/slot";

export const buttonTones = [
  "pending",
  "progress",
  "submitted",
  "review",
  "success",
  "failed",
  "expired",
] as const;

export type ButtonTone = (typeof buttonTones)[number];

export const buttonShines = [
  "rainbow",
  "iris",
  "ocean",
  "lime",
  "amber",
  "rose",
] as const;

export type ButtonShine = (typeof buttonShines)[number];

export type ButtonShape = "rounded" | "pill" | "square";

const toneClass: Record<ButtonTone, string> = {
  pending: "[--status:var(--warning)]",
  progress: "[--status:var(--info)]",
  submitted: "[--status:var(--status-submitted)]",
  review: "[--status:var(--status-review)]",
  success: "[--status:var(--success)]",
  failed: "[--status:var(--destructive)]",
  expired: "[--status:var(--muted-foreground)]",
};

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-[background-color,color,border-color,box-shadow,transform,backdrop-filter] duration-(--duration-fast) ease-(--ease-out) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-sm hover:bg-primary-hover hover:shadow-[0_0_0_1px_var(--primary-glow),0_6px_20px_-4px_var(--primary-glow)]",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive-hover",
        outline:
          "border border-input bg-background hover:border-border-strong hover:bg-accent-hover hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary-hover",
        ghost: "hover:bg-accent-hover hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:text-primary-hover hover:underline",
        soft: "border border-primary/20 bg-primary/10 text-primary shadow-none hover:border-primary/35 hover:bg-primary/16",
        glass:
          "border border-border/50 bg-background/55 text-foreground shadow-sm backdrop-blur-md hover:border-border hover:bg-background/70",
        accent:
          "border border-border/60 bg-card text-foreground shadow-[inset_3px_0_0_0_var(--primary)] hover:bg-accent-hover",
        elevated:
          "border border-border/70 bg-card text-foreground shadow-[0_1px_0_color-mix(in_oklch,var(--foreground)_6%,transparent),0_10px_28px_-14px_color-mix(in_oklch,var(--foreground)_28%,transparent)] hover:-translate-y-px hover:shadow-[0_1px_0_color-mix(in_oklch,var(--foreground)_8%,transparent),0_16px_36px_-16px_color-mix(in_oklch,var(--foreground)_34%,transparent)]",
        shiny: "apolyx-shiny",
        status: "apolyx-status",
        "status-inset":
          "apolyx-status-inset shadow-[inset_0_0_0_2px_var(--status-wash)]",
      },
      size: {
        xs: "h-7 gap-1.5 px-2.5 text-xs [&_svg]:size-3.5",
        sm: "h-9 px-3 [&_svg]:size-4",
        default: "h-10 px-4 py-2",
        md: "h-10 px-4 py-2",
        lg: "h-11 gap-2.5 px-8 text-[0.9375rem] [&_svg]:size-[1.125rem]",
        "icon-xs": "size-7 [&_svg]:size-3.5",
        "icon-sm": "size-9 [&_svg]:size-4",
        icon: "size-10",
        "icon-lg": "size-11 [&_svg]:size-[1.125rem]",
      },
      shape: {
        rounded: "rounded-md",
        pill: "rounded-full",
        square: "rounded-[calc(var(--radius)-4px)]",
      },
      tone: toneClass,
    },
    compoundVariants: [
      {
        size: "xs",
        shape: "rounded",
        className: "rounded-[calc(var(--radius)-2px)]",
      },
      {
        size: "icon-xs",
        shape: "rounded",
        className: "rounded-[calc(var(--radius)-2px)]",
      },
      {
        variant: "link",
        className: "rounded-none shadow-none active:scale-100",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "md",
      shape: "rounded",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  /** Color of a `shiny` button. `rainbow` travels through several hues. */
  shine?: ButtonShine;
  ref?: React.Ref<HTMLButtonElement>;
}

function Button({
  className,
  variant,
  size,
  shape,
  tone,
  shine,
  asChild = false,
  loading = false,
  disabled,
  children,
  ref,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  const status = variant === "status" || variant === "status-inset";
  const resolvedTone = status ? (tone ?? "pending") : tone;
  const content = loading ? (
    <>
      <Loader2 className="animate-spin" aria-hidden />
      {children}
    </>
  ) : (
    children
  );
  return (
    <Comp
      data-slot="button"
      data-tone={resolvedTone || undefined}
      data-shine={variant === "shiny" ? (shine ?? "rainbow") : undefined}
      className={cn(
        buttonVariants({
          variant,
          size,
          shape,
          tone: resolvedTone,
          className,
        }),
      )}
      ref={ref}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {content}
    </Comp>
  );
}

export { Button, buttonVariants };
