"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import {
  AlertCircle,
  CheckCircle2,
  Info,
  TriangleAlert,
} from "lucide-react";

import { cn } from "../../lib/utils";

export type AlertVariant =
  | "default"
  | "success"
  | "warning"
  | "info"
  | "destructive";

export type AlertAppearance =
  | "soft"
  | "solid"
  | "outline"
  | "glass"
  | "accent";

const alertVariants = cva(
  "relative w-full rounded-xl border px-4 py-3.5 text-sm transition-[border-color,background-color,box-shadow,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
  {
    variants: {
      variant: {
        default: "",
        destructive: "",
        success: "",
        warning: "",
        info: "",
      },
      appearance: {
        soft: "",
        solid: "border-transparent shadow-sm",
        outline: "bg-transparent",
        glass: "border-border/50 bg-background/55 shadow-sm backdrop-blur-md",
        accent: "border-border/60 bg-card/80 ps-3.5 shadow-sm",
      },
    },
    compoundVariants: [
      {
        appearance: "soft",
        variant: "default",
        className: "border-border bg-card text-card-foreground",
      },
      {
        appearance: "soft",
        variant: "destructive",
        className: "border-destructive/40 bg-destructive/10 text-foreground",
      },
      {
        appearance: "soft",
        variant: "success",
        className: "border-success/40 bg-success/10 text-foreground",
      },
      {
        appearance: "soft",
        variant: "warning",
        className: "border-warning/40 bg-warning/10 text-foreground",
      },
      {
        appearance: "soft",
        variant: "info",
        className: "border-info/40 bg-info/10 text-foreground",
      },
      {
        appearance: "solid",
        variant: "default",
        className: "bg-secondary text-secondary-foreground",
      },
      {
        appearance: "solid",
        variant: "destructive",
        className: "bg-destructive text-destructive-foreground",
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
        appearance: "outline",
        variant: "default",
        className: "border-border text-foreground",
      },
      {
        appearance: "outline",
        variant: "destructive",
        className: "border-destructive/55 text-foreground",
      },
      {
        appearance: "outline",
        variant: "success",
        className: "border-success/55 text-foreground",
      },
      {
        appearance: "outline",
        variant: "warning",
        className: "border-warning/55 text-foreground",
      },
      {
        appearance: "outline",
        variant: "info",
        className: "border-info/55 text-foreground",
      },
      {
        appearance: "glass",
        variant: "default",
        className: "text-foreground",
      },
      {
        appearance: "glass",
        variant: "destructive",
        className: "border-destructive/35 bg-destructive/10 text-foreground",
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
        appearance: "accent",
        variant: "default",
        className: "border-l-[3px] border-l-foreground/35 text-foreground",
      },
      {
        appearance: "accent",
        variant: "destructive",
        className: "border-l-[3px] border-l-destructive text-foreground",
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
    ],
    defaultVariants: { variant: "default", appearance: "soft" },
  },
);

const iconTone: Record<AlertVariant, string> = {
  default: "text-muted-foreground",
  success: "text-success",
  warning: "text-warning",
  info: "text-info",
  destructive: "text-destructive",
};

function DefaultIcon({ variant }: { variant: AlertVariant }) {
  switch (variant) {
    case "success":
      return <CheckCircle2 aria-hidden className="size-4" />;
    case "warning":
      return <TriangleAlert aria-hidden className="size-4" />;
    case "info":
      return <Info aria-hidden className="size-4" />;
    case "destructive":
      return <AlertCircle aria-hidden className="size-4" />;
    default:
      return <Info aria-hidden className="size-4" />;
  }
}

type AlertContextValue = {
  appearance: AlertAppearance;
  variant: AlertVariant;
};

const AlertContext = React.createContext<AlertContextValue>({
  appearance: "soft",
  variant: "default",
});

function isAlertIconElement(child: React.ReactNode): boolean {
  if (!React.isValidElement(child)) return false;
  const type = child.type as { displayName?: string } | string | React.FC;
  if (type === AlertIcon) return true;
  return (
    typeof type === "function" &&
    "displayName" in type &&
    type.displayName === "AlertIcon"
  );
}

export type AlertProps = Omit<React.HTMLAttributes<HTMLDivElement>, "title"> &
  VariantProps<typeof alertVariants> & {
    ref?: React.Ref<HTMLDivElement>;
    /**
     * Shorthand icon:
     * - `true` → built-in semantic icon
     * - `ReactNode` → custom icon
     * Prefer `<AlertIcon>` as a child when composing.
     */
    icon?: boolean | React.ReactNode;
  };

export function Alert({
  className,
  variant = "default",
  appearance = "soft",
  icon = false,
  ref,
  children,
  ...props
}: AlertProps) {
  const resolvedVariant = (variant ?? "default") as AlertVariant;
  const resolvedAppearance = (appearance ?? "soft") as AlertAppearance;
  const role = resolvedVariant === "destructive" ? "alert" : "status";

  const hasIconChild = React.Children.toArray(children).some(isAlertIconElement);
  const propIcon =
    hasIconChild || icon === false || icon == null
      ? null
      : icon === true
        ? (
            <AlertIcon />
          )
        : (
            <AlertIcon>{icon}</AlertIcon>
          );

  return (
    <AlertContext.Provider
      value={{ appearance: resolvedAppearance, variant: resolvedVariant }}
    >
      <div
        ref={ref}
        role={role}
        data-slot="alert"
        data-variant={resolvedVariant}
        data-appearance={resolvedAppearance}
        className={cn(
          alertVariants({
            variant: resolvedVariant,
            appearance: resolvedAppearance,
          }),
          // Icon left of title/description — CSS grid so layout works even if
          // child identity checks fail across HMR / dual package copies.
          "group/alert grid gap-y-1",
          "has-[[data-slot=alert-icon]]:grid-cols-[auto_minmax(0,1fr)]",
          "has-[[data-slot=alert-icon]]:gap-x-3",
          className,
        )}
        {...props}
      >
        {propIcon}
        {children}
      </div>
    </AlertContext.Provider>
  );
}

export type AlertIconProps = React.HTMLAttributes<HTMLSpanElement> & {
  ref?: React.Ref<HTMLSpanElement>;
  /** When omitted, the semantic default icon for the alert variant is used. */
  children?: React.ReactNode;
};

/**
 * Icon slot — swap in any icon, or leave empty for the built-in semantic one.
 * Color follows the alert variant via `currentColor`. Override with Tailwind on
 * `AlertIcon` or the child icon (`className="text-amber-500"`).
 */
export function AlertIcon({
  className,
  children,
  ref,
  ...props
}: AlertIconProps) {
  const { appearance, variant } = React.useContext(AlertContext);
  const solid = appearance === "solid";

  return (
    <span
      ref={ref}
      data-slot="alert-icon"
      className={cn(
        "col-start-1 row-span-2 mt-0.5 inline-flex size-4 shrink-0 items-center justify-center [&_svg]:size-4",
        solid ? "text-current opacity-90" : iconTone[variant],
        className,
      )}
      {...props}
    >
      {children ?? <DefaultIcon variant={variant} />}
    </span>
  );
}
AlertIcon.displayName = "AlertIcon";

export function AlertTitle({
  className,
  ref,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement> & {
  ref?: React.Ref<HTMLHeadingElement>;
}) {
  const { appearance } = React.useContext(AlertContext);
  return (
    <h5
      ref={ref}
      data-slot="alert-title"
      className={cn(
        "font-medium leading-none tracking-tight",
        "group-has-[[data-slot=alert-icon]]/alert:col-start-2",
        appearance === "solid" ? "text-current" : "text-foreground",
        className,
      )}
      {...props}
    />
  );
}
AlertTitle.displayName = "AlertTitle";

export function AlertDescription({
  className,
  ref,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  ref?: React.Ref<HTMLDivElement>;
}) {
  const { appearance } = React.useContext(AlertContext);
  return (
    <div
      ref={ref}
      data-slot="alert-description"
      className={cn(
        "text-sm [&_p]:leading-relaxed",
        "group-has-[[data-slot=alert-icon]]/alert:col-start-2",
        appearance === "solid" ? "text-current/90" : "text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
AlertDescription.displayName = "AlertDescription";
