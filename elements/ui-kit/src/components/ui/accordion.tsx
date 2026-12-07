"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { cn } from "../../lib/utils";
import { useReducedMotion } from "../../motion/use-reduced-motion";
import { useControllableState } from "../../primitives/use-controllable-state";
import { useId } from "../../primitives/use-id";

type AccordionType = "single" | "multiple";

export type AccordionVariant =
  | "default"
  | "outline"
  | "soft"
  | "separated"
  | "ghost"
  | "elevated";

type AccordionContextValue = {
  type: AccordionType;
  value: string[];
  toggle: (itemValue: string) => void;
  collapsible: boolean;
  baseId: string;
  variant: AccordionVariant;
};

const AccordionContext = React.createContext<AccordionContextValue | null>(null);

function useAccordion() {
  const ctx = React.useContext(AccordionContext);
  if (!ctx) throw new Error("Accordion parts must be used within Accordion");
  return ctx;
}

type ItemContextValue = {
  value: string;
  open: boolean;
  triggerId: string;
  contentId: string;
};

const ItemContext = React.createContext<ItemContextValue | null>(null);

function useAccordionItem() {
  const ctx = React.useContext(ItemContext);
  if (!ctx) throw new Error("AccordionTrigger/Content must be in AccordionItem");
  return ctx;
}

const accordionRoot = cva("w-full", {
  variants: {
    variant: {
      default: "",
      outline: "rounded-xl border border-border bg-card/50 px-1 sm:px-2",
      soft: "flex flex-col gap-2",
      separated: "flex flex-col gap-2.5",
      ghost: "flex flex-col gap-0.5",
      elevated: "flex flex-col gap-2.5",
    },
  },
  defaultVariants: { variant: "default" },
});

const accordionItem = cva("group/item", {
  variants: {
    variant: {
      default: "border-b border-border",
      outline: "border-b border-border/80 px-2 last:border-b-0 sm:px-3",
      soft: "rounded-xl border border-transparent bg-muted/45 transition-[background-color,border-color,box-shadow] duration-200 data-[state=open]:border-border/50 data-[state=open]:bg-muted/70",
      separated:
        "rounded-xl border border-border bg-card/70 px-3 shadow-sm transition-[border-color,box-shadow] duration-200 data-[state=open]:border-border",
      ghost:
        "rounded-lg border-transparent transition-colors duration-150 data-[state=open]:bg-accent/45",
      elevated:
        "rounded-2xl border border-border/70 bg-card/85 px-3.5 shadow-[0_1px_0_color-mix(in_oklch,var(--foreground)_6%,transparent),0_8px_24px_-16px_color-mix(in_oklch,var(--foreground)_28%,transparent)] transition-[border-color,box-shadow,transform] duration-200 data-[state=open]:border-primary/30 data-[state=open]:shadow-[0_1px_0_color-mix(in_oklch,var(--primary)_18%,transparent),0_16px_36px_-18px_color-mix(in_oklch,var(--primary)_35%,transparent)]",
    },
  },
  defaultVariants: { variant: "default" },
});

const accordionTrigger = cva(
  [
    "flex flex-1 items-center justify-between gap-4 text-left font-medium outline-none transition-colors",
    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "[&[data-state=open]>svg]:rotate-180",
  ],
  {
    variants: {
      variant: {
        default:
          "py-4 text-sm hover:text-foreground [&_svg]:text-muted-foreground",
        outline:
          "py-3.5 text-sm hover:text-foreground [&_svg]:text-muted-foreground",
        soft: "rounded-xl px-3.5 py-3 text-sm hover:text-foreground [&_svg]:text-muted-foreground",
        separated:
          "py-3.5 text-sm hover:text-foreground [&_svg]:text-muted-foreground",
        ghost:
          "rounded-lg px-3 py-3 text-sm text-muted-foreground hover:bg-accent/50 hover:text-foreground data-[state=open]:text-foreground [&_svg]:text-muted-foreground",
        elevated:
          "py-4 font-display text-[0.95rem] tracking-tight hover:text-foreground [&_svg]:text-primary/70",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

const accordionContentInner = cva("text-sm text-muted-foreground", {
  variants: {
    variant: {
      default: "pt-0 pb-4",
      outline: "pt-0 pb-3.5",
      soft: "px-3.5 pt-0 pb-3.5",
      separated: "pt-0 pb-3.5",
      ghost: "px-3 pt-0 pb-3",
      elevated: "pt-0 pb-4 text-[0.925rem] leading-relaxed",
    },
  },
  defaultVariants: { variant: "default" },
});

export type AccordionProps = React.HTMLAttributes<HTMLDivElement> & {
  type?: AccordionType;
  /** Controlled open item value(s). Single: string; multiple: string[]. */
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  /** When `type="single"`, allow closing the open item. */
  collapsible?: boolean;
  /** Visual skin. `default` keeps the classic divider list. */
  variant?: AccordionVariant;
};

function toArray(value: string | string[] | undefined): string[] {
  if (value == null || value === "") return [];
  return Array.isArray(value) ? value : [value];
}

export function Accordion({
  type = "single",
  value,
  defaultValue,
  onValueChange,
  collapsible = true,
  variant = "default",
  className,
  children,
  ...props
}: AccordionProps) {
  const [raw, setRaw] = useControllableState<string | string[]>({
    value,
    defaultValue: defaultValue ?? (type === "multiple" ? [] : ""),
    onChange: onValueChange,
  });
  const openValues = toArray(raw);
  const baseId = useId();

  const toggle = React.useCallback(
    (itemValue: string) => {
      if (type === "single") {
        const isOpen = openValues[0] === itemValue;
        if (isOpen && !collapsible) return;
        setRaw(isOpen ? "" : itemValue);
        return;
      }
      const next = openValues.includes(itemValue)
        ? openValues.filter((v) => v !== itemValue)
        : [...openValues, itemValue];
      setRaw(next);
    },
    [type, openValues, collapsible, setRaw],
  );

  return (
    <AccordionContext.Provider
      value={{ type, value: openValues, toggle, collapsible, baseId, variant }}
    >
      <div
        data-slot="accordion"
        data-type={type}
        data-variant={variant}
        className={cn(accordionRoot({ variant }), className)}
        {...props}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

export type AccordionItemProps = React.HTMLAttributes<HTMLDivElement> & {
  value: string;
  disabled?: boolean;
};

export function AccordionItem({
  value,
  disabled,
  className,
  children,
  ...props
}: AccordionItemProps) {
  const { value: openValues, baseId, variant } = useAccordion();
  const open = openValues.includes(value);
  const triggerId = `${baseId}-trigger-${value}`;
  const contentId = `${baseId}-content-${value}`;

  return (
    <ItemContext.Provider value={{ value, open, triggerId, contentId }}>
      <div
        data-slot="accordion-item"
        data-state={open ? "open" : "closed"}
        data-variant={variant}
        data-disabled={disabled ? "" : undefined}
        className={cn(accordionItem({ variant }), className)}
        {...props}
      >
        {children}
      </div>
    </ItemContext.Provider>
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { toggle, variant } = useAccordion();
  const { value, open, triggerId, contentId } = useAccordionItem();

  return (
    <h3 className="flex">
      <button
        type="button"
        id={triggerId}
        aria-expanded={open}
        aria-controls={contentId}
        data-slot="accordion-trigger"
        data-state={open ? "open" : "closed"}
        data-variant={variant}
        className={cn(accordionTrigger({ variant }), className)}
        onClick={(event) => {
          props.onClick?.(event);
          if (!event.defaultPrevented) toggle(value);
        }}
        {...props}
      >
        {children}
        <ChevronDown
          aria-hidden
          className={cn(
            "size-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
            variant === "elevated" && "size-[1.05rem]",
          )}
        />
      </button>
    </h3>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { variant } = useAccordion();
  const { open, triggerId, contentId } = useAccordionItem();
  const reduced = useReducedMotion();
  const lively = variant === "elevated" || variant === "soft";

  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          id={contentId}
          role="region"
          aria-labelledby={triggerId}
          data-slot="accordion-content"
          data-state="open"
          data-variant={variant}
          initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
          animate={reduced ? { opacity: 1 } : { height: "auto", opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
          transition={
            reduced
              ? { duration: 0 }
              : lively
                ? { duration: 0.32, ease: [0.16, 1, 0.3, 1] }
                : { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
          }
          className="overflow-hidden"
        >
          <div
            className={cn(accordionContentInner({ variant }), className)}
            {...props}
          >
            {children}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/** Single disclosure without accordion grouping. */
export type CollapsibleProps = {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
  className?: string;
};

type CollapsibleContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerId: string;
  contentId: string;
};

const CollapsibleContext = React.createContext<CollapsibleContextValue | null>(
  null,
);

function useCollapsible() {
  const ctx = React.useContext(CollapsibleContext);
  if (!ctx) throw new Error("Collapsible parts must be used within Collapsible");
  return ctx;
}

export function Collapsible({
  open,
  defaultOpen = false,
  onOpenChange,
  children,
  className,
}: CollapsibleProps) {
  const [isOpen, setOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const triggerId = useId();
  const contentId = useId();
  return (
    <CollapsibleContext.Provider
      value={{ open: isOpen, setOpen, triggerId, contentId }}
    >
      <div
        data-slot="collapsible"
        data-state={isOpen ? "open" : "closed"}
        className={className}
      >
        {children}
      </div>
    </CollapsibleContext.Provider>
  );
}

export function CollapsibleTrigger({
  asChild,
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean }) {
  const { open, setOpen, triggerId, contentId } = useCollapsible();
  const Comp = asChild ? "button" : "button";
  return (
    <Comp
      type="button"
      id={triggerId}
      aria-expanded={open}
      aria-controls={contentId}
      data-slot="collapsible-trigger"
      data-state={open ? "open" : "closed"}
      className={className}
      onClick={(event) => {
        props.onClick?.(event);
        if (!event.defaultPrevented) setOpen(!open);
      }}
      {...props}
    >
      {children}
    </Comp>
  );
}

export function CollapsibleContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { open, triggerId, contentId } = useCollapsible();
  const reduced = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          id={contentId}
          role="region"
          aria-labelledby={triggerId}
          data-slot="collapsible-content"
          initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
          animate={reduced ? { opacity: 1 } : { height: "auto", opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <div className={cn(className)} {...props}>
            {children}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
