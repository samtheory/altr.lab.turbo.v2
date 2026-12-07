"use client";

import * as React from "react";
import { X } from "lucide-react";
import { motion, type Transition } from "motion/react";

import { cn } from "../../lib/utils";
import { useReducedMotion } from "../../motion/use-reduced-motion";
import { DismissableLayer } from "../../primitives/dismissable-layer";
import { FocusScope } from "../../primitives/focus-scope";
import { Portal } from "../../primitives/portal";
import { Presence } from "../../primitives/presence";
import { lockScroll } from "../../primitives/scroll-lock";
import { Slot } from "../../primitives/slot";
import { useControllableState } from "../../primitives/use-controllable-state";
import { useId } from "../../primitives/use-id";

type DialogContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  titleId: string;
  descriptionId: string;
  contentId: string;
  alert: boolean;
};

const DialogContext = React.createContext<DialogContextValue | null>(null);

function useDialog() {
  const ctx = React.useContext(DialogContext);
  if (!ctx) throw new Error("Dialog parts must be used within Dialog");
  return ctx;
}

export { useDialog as useDialogContext };

const dialogSizes = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-[calc(100vw-2rem)] h-[calc(100dvh-2rem)]",
} as const;

export type DialogSize = keyof typeof dialogSizes;

export type DialogVariant =
  | "default"
  | "soft"
  | "outline"
  | "glass"
  | "elevated"
  | "accent";

export type DialogAnimation = "pop" | "fade" | "zoom" | "slide";

export type DialogOverlay = "dim" | "soft" | "strong" | "clear";

const panelVariantClass: Record<DialogVariant, string> = {
  default: "border-border bg-popover text-popover-foreground shadow-lg",
  soft: "border-transparent bg-muted/90 text-foreground shadow-md",
  outline: "border-border bg-background text-foreground shadow-sm",
  glass:
    "border-border/50 bg-background/70 text-foreground shadow-lg backdrop-blur-xl",
  elevated:
    "border-border/70 bg-card text-card-foreground shadow-[0_1px_0_color-mix(in_oklch,var(--foreground)_8%,transparent),0_28px_64px_-28px_color-mix(in_oklch,var(--foreground)_48%,transparent)]",
  accent:
    "border-border/60 bg-card text-card-foreground shadow-lg [box-shadow:inset_3px_0_0_0_var(--primary),0_18px_48px_-20px_color-mix(in_oklch,var(--foreground)_40%,transparent)]",
};

const overlayClass: Record<DialogOverlay, string> = {
  dim: "bg-foreground/40",
  soft: "bg-foreground/25",
  strong: "bg-foreground/60",
  clear: "bg-transparent",
};

function panelHidden(
  animation: DialogAnimation,
  reduced: boolean,
): Record<string, number> {
  if (reduced || animation === "fade") return { opacity: 0 };
  if (animation === "zoom") return { opacity: 0, scale: 0.88 };
  if (animation === "slide") return { opacity: 0, y: 28 };
  return { opacity: 0, scale: 0.96, y: 8 };
}

function panelShown(
  animation: DialogAnimation,
  reduced: boolean,
): Record<string, number> {
  if (reduced || animation === "fade") return { opacity: 1 };
  if (animation === "zoom") return { opacity: 1, scale: 1 };
  if (animation === "slide") return { opacity: 1, y: 0 };
  return { opacity: 1, scale: 1, y: 0 };
}

function panelTransition(
  animation: DialogAnimation,
  reduced: boolean,
  present: boolean,
): Transition {
  if (reduced || animation === "fade") {
    return { duration: 0.14 };
  }
  if (animation === "zoom" && present) {
    return { type: "spring", stiffness: 420, damping: 32, mass: 0.85 };
  }
  if (animation === "slide" && present) {
    return { type: "spring", stiffness: 380, damping: 36, mass: 0.9 };
  }
  return { duration: 0.18, ease: [0.16, 1, 0.3, 1] };
}

export type DialogContentProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Max width preset. `full` fills the viewport minus a small gutter. */
  size?: DialogSize;
  /** Panel skin. */
  variant?: DialogVariant;
  /** Enter / exit recipe. Reduced motion always fades. */
  animation?: DialogAnimation;
  /** Soft blur on the scrim. */
  blur?: boolean;
  /** Scrim strength. */
  overlay?: DialogOverlay;
  /** Corner close control. */
  showClose?: boolean;
};

export type DialogProps = {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Alert dialogs ignore outside clicks; Escape still closes. */
  alert?: boolean;
  children: React.ReactNode;
};

export function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  alert = false,
  children,
}: DialogProps) {
  const [isOpen, setOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const titleId = useId();
  const descriptionId = useId();
  const contentId = useId();

  return (
    <DialogContext.Provider
      value={{
        open: isOpen,
        setOpen,
        titleId,
        descriptionId,
        contentId,
        alert,
      }}
    >
      {children}
    </DialogContext.Provider>
  );
}

type TriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
};

export function DialogTrigger({ asChild, onClick, ...props }: TriggerProps) {
  const { open, setOpen, contentId } = useDialog();
  const Comp = (asChild ? Slot : "button") as React.ElementType;
  return (
    <Comp
      type={asChild ? undefined : "button"}
      data-slot="dialog-trigger"
      data-state={open ? "open" : "closed"}
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-controls={open ? contentId : undefined}
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (!event.defaultPrevented) setOpen(true);
      }}
      {...props}
    />
  );
}

export function DialogContent({
  className,
  children,
  size = "md",
  variant = "default",
  animation = "pop",
  blur = false,
  overlay = "dim",
  showClose = false,
  ...props
}: DialogContentProps) {
  const { open, setOpen, titleId, descriptionId, contentId, alert } =
    useDialog();
  const reduced = useReducedMotion();
  const resolvedVariant = variant ?? "default";
  const resolvedAnimation = animation ?? "pop";
  const resolvedOverlay = overlay ?? "dim";

  React.useEffect(() => {
    if (!open) return;
    return lockScroll();
  }, [open]);

  const hidden = panelHidden(resolvedAnimation, reduced);
  const shown = panelShown(resolvedAnimation, reduced);

  return (
    <Presence present={open}>
      {({ present }) => (
        <Portal>
          <motion.div
            aria-hidden
            data-slot="dialog-overlay"
            data-blur={blur ? "true" : "false"}
            data-overlay={resolvedOverlay}
            className={cn(
              "fixed inset-0 z-50",
              overlayClass[resolvedOverlay],
              blur && "backdrop-blur-md",
            )}
            initial={{ opacity: 0 }}
            animate={{ opacity: present ? 1 : 0 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <DismissableLayer
              onDismiss={() => setOpen(false)}
              disableOutsideDismiss={alert}
              disableOutsidePointerEvents
              className={cn("w-full", dialogSizes[size])}
            >
              <FocusScope>
                <motion.div
                  className={size === "full" ? "h-full" : undefined}
                  initial={hidden}
                  animate={present ? shown : hidden}
                  transition={panelTransition(
                    resolvedAnimation,
                    reduced,
                    present,
                  )}
                  style={
                    resolvedAnimation === "zoom" || resolvedAnimation === "pop"
                      ? { transformOrigin: "center center" }
                      : undefined
                  }
                >
                  <div
                    id={contentId}
                    role={alert ? "alertdialog" : "dialog"}
                    aria-modal="true"
                    aria-labelledby={titleId}
                    aria-describedby={descriptionId}
                    data-slot="dialog-content"
                    data-state={present ? "open" : "closed"}
                    data-size={size}
                    data-variant={resolvedVariant}
                    data-animation={resolvedAnimation}
                    className={cn(
                      "relative w-full rounded-xl border p-6",
                      panelVariantClass[resolvedVariant],
                      size === "full" && "flex h-full flex-col overflow-auto",
                      className,
                    )}
                    {...props}
                  >
                    {children}
                    {showClose ? (
                      <DialogClose
                        aria-label="Close"
                        className="absolute top-4 right-4 inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-accent-hover hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
                      >
                        <X className="size-4" aria-hidden />
                      </DialogClose>
                    ) : null}
                  </div>
                </motion.div>
              </FocusScope>
            </DismissableLayer>
          </div>
        </Portal>
      )}
    </Presence>
  );
}

export function DialogHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("mb-4 flex flex-col gap-1.5", className)}
      {...props}
    />
  );
}

export function DialogTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  const { titleId } = useDialog();
  return (
    <h2
      id={titleId}
      data-slot="dialog-title"
      className={cn("font-display text-lg font-semibold", className)}
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  const { descriptionId } = useDialog();
  return (
    <p
      id={descriptionId}
      data-slot="dialog-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export function DialogFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("mt-6 flex justify-end gap-2", className)}
      {...props}
    />
  );
}

export function DialogClose({ asChild, onClick, ...props }: TriggerProps) {
  const { setOpen } = useDialog();
  const Comp = (asChild ? Slot : "button") as React.ElementType;
  return (
    <Comp
      type={asChild ? undefined : "button"}
      data-slot="dialog-close"
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (!event.defaultPrevented) setOpen(false);
      }}
      {...props}
    />
  );
}

export function AlertDialog(props: Omit<DialogProps, "alert">) {
  return <Dialog {...props} alert />;
}

export const AlertDialogTrigger = DialogTrigger;
export const AlertDialogContent = DialogContent;
export const AlertDialogHeader = DialogHeader;
export const AlertDialogTitle = DialogTitle;
export const AlertDialogDescription = DialogDescription;
export const AlertDialogFooter = DialogFooter;
export const AlertDialogAction = DialogClose;
export const AlertDialogCancel = DialogClose;
