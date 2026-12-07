"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ChevronDown } from "lucide-react";

import { cn } from "../../lib/utils";
import { Button, type ButtonProps } from "./button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  type DropdownMenuContentProps,
  type DropdownMenuProps,
} from "./dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
  type PopoverContentProps,
  type PopoverProps,
} from "./popover";

export type ButtonGroupOrientation = "horizontal" | "vertical";
export type ButtonGroupShape = "rounded" | "pill";

const buttonGroupVariants = cva(
  [
    "group/button-group inline-flex items-stretch overflow-visible border shadow-sm",
    "transition-[border-color,background-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
    "[&_[data-slot=button-group-segment]]:rounded-none",
    "[&_[data-slot=button-group-segment]]:transition-[background-color,color,box-shadow,transform,opacity] [&_[data-slot=button-group-segment]]:duration-200 [&_[data-slot=button-group-segment]]:ease-[cubic-bezier(0.16,1,0.3,1)]",
  ].join(" "),
  {
    variants: {
      variant: {
        outline:
          "border-input bg-background text-foreground shadow-sm [--button-group-line:var(--border)]",
        default:
          "border-transparent bg-primary text-primary-foreground shadow-[0_0_0_1px_var(--primary-glow),0_8px_24px_-10px_var(--primary-glow)] [--button-group-line:color-mix(in_oklch,var(--primary-foreground)_30%,transparent)]",
        soft: "border-primary/20 bg-primary/10 text-primary shadow-none [--button-group-line:color-mix(in_oklch,var(--primary)_28%,transparent)]",
        glass:
          "border-border/50 bg-background/55 text-foreground shadow-sm backdrop-blur-md [--button-group-line:color-mix(in_oklch,var(--border)_80%,transparent)]",
        elevated:
          "border-border/70 bg-card text-foreground shadow-[0_1px_0_color-mix(in_oklch,var(--foreground)_6%,transparent),0_12px_30px_-16px_color-mix(in_oklch,var(--foreground)_30%,transparent)] [--button-group-line:var(--border)]",
      },
      orientation: {
        horizontal:
          "flex-row [&_[data-slot=button-group-segment]:first-child]:rounded-l-[inherit] [&_[data-slot=button-group-segment]:last-child]:rounded-r-[inherit]",
        vertical:
          "flex-col [&_[data-slot=button-group-segment]:first-child]:rounded-t-[inherit] [&_[data-slot=button-group-segment]:last-child]:rounded-b-[inherit]",
      },
      shape: {
        rounded: "rounded-md",
        pill: "rounded-full",
      },
    },
    compoundVariants: [
      {
        orientation: "vertical",
        shape: "pill",
        className: "rounded-[1.25rem]",
      },
    ],
    defaultVariants: {
      variant: "outline",
      orientation: "horizontal",
      shape: "rounded",
    },
  },
);

type ButtonGroupContextValue = {
  size: NonNullable<ButtonProps["size"]>;
  variant: NonNullable<VariantProps<typeof buttonGroupVariants>["variant"]>;
  orientation: ButtonGroupOrientation;
  shape: ButtonGroupShape;
};

const ButtonGroupContext = React.createContext<ButtonGroupContextValue | null>(
  null,
);

function useButtonGroup() {
  const ctx = React.useContext(ButtonGroupContext);
  if (!ctx) {
    throw new Error("Button group parts must be used within ButtonGroup");
  }
  return ctx;
}

export type ButtonGroupProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof buttonGroupVariants> & {
    size?: ButtonProps["size"];
  };

/** Joined control. Put a separator between a button and any other widget. */
export function ButtonGroup({
  className,
  variant = "outline",
  size = "md",
  orientation = "horizontal",
  shape = "rounded",
  children,
  ...props
}: ButtonGroupProps) {
  const resolvedOrientation = orientation ?? "horizontal";
  const resolvedShape = shape ?? "rounded";
  const resolvedVariant = variant ?? "outline";

  return (
    <ButtonGroupContext.Provider
      value={{
        size: size ?? "md",
        variant: resolvedVariant,
        orientation: resolvedOrientation,
        shape: resolvedShape,
      }}
    >
      <div
        role="group"
        data-slot="button-group"
        data-variant={resolvedVariant}
        data-orientation={resolvedOrientation}
        data-shape={resolvedShape}
        className={cn(
          buttonGroupVariants({
            variant: resolvedVariant,
            orientation: resolvedOrientation,
            shape: resolvedShape,
          }),
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </ButtonGroupContext.Provider>
  );
}

export type ButtonGroupItemProps = ButtonProps;

/** Action side of a group. Shares the group's height and drops its own chrome. */
export function ButtonGroupItem({
  className,
  size,
  variant = "ghost",
  type = "button",
  ...props
}: ButtonGroupItemProps) {
  const ctx = useButtonGroup();
  return (
    <Button
      type={type}
      data-slot="button-group-segment"
      variant={variant}
      size={size ?? ctx.size}
      shape="square"
      className={cn(
        "group rounded-none border-0 bg-transparent shadow-none active:scale-[0.985]",
        "focus-visible:relative focus-visible:z-10 focus-visible:ring-0 focus-visible:ring-offset-0",
        ctx.variant === "outline" &&
          "hover:bg-accent-hover hover:text-accent-foreground",
        ctx.variant === "default" &&
          "text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground",
        ctx.variant === "soft" && "hover:bg-primary/16 text-primary",
        ctx.variant === "glass" &&
          "hover:bg-background/70 hover:text-foreground",
        ctx.variant === "elevated" &&
          "hover:bg-accent-hover hover:text-accent-foreground",
        className,
      )}
      {...props}
    />
  );
}

/** Anything that is not the action: an icon, a count, a label. */
export function ButtonGroupAddon({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { size } = useButtonGroup();
  return (
    <div
      data-slot="button-group-segment"
      className={cn(
        "inline-flex items-center gap-1.5 px-3 text-sm opacity-90 [&_svg]:size-4 [&_svg]:shrink-0",
        "transition-[opacity,background-color,color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "group-hover/button-group:opacity-100",
        size === "xs" && "h-7 px-2 text-xs [&_svg]:size-3.5",
        size === "sm" && "h-9 px-2.5",
        (size === "md" || size === "default") && "h-10 px-3",
        size === "lg" && "h-11 px-3.5 [&_svg]:size-[1.125rem]",
        size === "icon" && "h-10 px-3",
        size === "icon-xs" && "h-7 px-2 text-xs [&_svg]:size-3.5",
        size === "icon-sm" && "h-9 px-2.5",
        size === "icon-lg" && "h-11 px-3.5 [&_svg]:size-[1.125rem]",
        className,
      )}
      {...props}
    />
  );
}

/** Hairline between segments. Omit it when the parts should sit flush. */
export function ButtonGroupSeparator({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  const { orientation } = useButtonGroup();
  const vertical = orientation === "vertical";
  return (
    <span
      aria-hidden
      data-slot="button-group-separator"
      className={cn(
        "shrink-0 self-stretch bg-(--button-group-line)",
        "transition-[background-color,opacity,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "opacity-80 group-hover/button-group:opacity-100",
        vertical ? "mx-1.5 h-px w-auto" : "my-1.5 w-px",
        className,
      )}
      {...props}
    />
  );
}

export type ButtonGroupMenuRootProps = ButtonGroupProps &
  Pick<DropdownMenuProps, "open" | "defaultOpen" | "onOpenChange">;

/**
 * Button group shell whose trailing `ButtonGroupMenu` opens a dropdown under the control.
 */
export function ButtonGroupMenuRoot({
  open,
  defaultOpen,
  onOpenChange,
  children,
  ...props
}: ButtonGroupMenuRootProps) {
  return (
    <DropdownMenu
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    >
      <ButtonGroup {...props}>{children}</ButtonGroup>
    </DropdownMenu>
  );
}

export type ButtonGroupMenuProps = {
  children: React.ReactNode;
  label?: string;
  icon?: React.ReactNode;
  className?: string;
  contentClassName?: string;
  align?: DropdownMenuContentProps["align"];
  sideOffset?: number;
};

/** Chevron segment that expands a list menu from the group edge. */
export function ButtonGroupMenu({
  children,
  label = "More actions",
  icon,
  className,
  contentClassName,
  align = "end",
  sideOffset = 6,
}: ButtonGroupMenuProps) {
  return (
    <>
      <ButtonGroupSeparator />
      <DropdownMenuTrigger asChild>
        <ButtonGroupItem
          aria-label={label}
          className={cn("aspect-square px-0", className)}
        >
          {icon ?? (
            <ChevronDown
              aria-hidden
              className="transition-transform duration-200 ease-(--ease-out) group-data-[state=open]:rotate-180 motion-reduce:transition-none"
            />
          )}
        </ButtonGroupItem>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        motion="expand"
        align={align}
        side="bottom"
        sideOffset={sideOffset}
        className={contentClassName}
      >
        {children}
      </DropdownMenuContent>
    </>
  );
}

export type ButtonGroupCardRootProps = ButtonGroupProps &
  Pick<PopoverProps, "open" | "defaultOpen" | "onOpenChange">;

/**
 * Button group shell whose trailing `ButtonGroupCardMenu` opens a card panel under the control.
 */
export function ButtonGroupCardRoot({
  open,
  defaultOpen,
  onOpenChange,
  children,
  ...props
}: ButtonGroupCardRootProps) {
  return (
    <Popover open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <ButtonGroup {...props}>{children}</ButtonGroup>
    </Popover>
  );
}

export type ButtonGroupCardMenuProps = {
  children: React.ReactNode;
  label?: string;
  icon?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  contentClassName?: string;
  align?: PopoverContentProps["align"];
  sideOffset?: number;
};

/** Chevron segment that opens a rich card panel under the group. */
export function ButtonGroupCardMenu({
  children,
  label = "Open panel",
  icon,
  title,
  description,
  className,
  contentClassName,
  align = "end",
  sideOffset = 8,
}: ButtonGroupCardMenuProps) {
  return (
    <>
      <ButtonGroupSeparator />
      <PopoverTrigger asChild>
        <ButtonGroupItem
          aria-label={label}
          className={cn("aspect-square px-0", className)}
        >
          {icon ?? (
            <ChevronDown
              aria-hidden
              className="transition-transform duration-200 ease-(--ease-out) group-data-[state=open]:rotate-180 motion-reduce:transition-none"
            />
          )}
        </ButtonGroupItem>
      </PopoverTrigger>
      <PopoverContent
        side="bottom"
        align={align}
        sideOffset={sideOffset}
        motion="pop"
        className={cn(
          "w-80 overflow-hidden rounded-xl border-border/70 bg-card p-0 text-card-foreground shadow-[0_18px_48px_-24px_color-mix(in_oklch,var(--foreground)_45%,transparent)]",
          contentClassName,
        )}
      >
        {title || description ? (
          <div className="space-y-1 border-b border-border/60 bg-muted/25 px-4 py-3">
            {title ? (
              <div className="text-sm font-semibold tracking-tight">{title}</div>
            ) : null}
            {description ? (
              <p className="text-xs text-muted-foreground">{description}</p>
            ) : null}
          </div>
        ) : null}
        <div className="p-2">{children}</div>
      </PopoverContent>
    </>
  );
}

export { buttonGroupVariants };
