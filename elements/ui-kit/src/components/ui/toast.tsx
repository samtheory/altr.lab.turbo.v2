"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Info,
  Loader2,
  TriangleAlert,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { cn } from "../../lib/utils";
import { useReducedMotion } from "../../motion/use-reduced-motion";

export type ToastVariant =
  | "default"
  | "success"
  | "error"
  | "warning"
  | "info"
  | "loading";

export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export type ToastAnimation = "default" | "liquid";
export type ToastStackMode = "expanded" | "collapsed";
export type ToastAppearance = "default" | "soft" | "solid" | "glass";

export type ToastVisualConfig = {
  animation?: ToastAnimation;
  appearance?: ToastAppearance;
  /** Milliseconds; `Infinity` keeps the toast until dismissed. */
  duration?: number;
  /** Stay open — no auto-dismiss (same as `duration: Infinity`). */
  persist?: boolean;
  /** Show the dismiss (X) control. */
  closable?: boolean;
  /** Bottom fill bar; dismisses when complete. */
  progress?: boolean;
  /** Variant icon (typed variants only). */
  showIcon?: boolean;
  /** Left accent stripe by variant. */
  showIndicator?: boolean;
  /** Collapse description/content behind a chevron. */
  expandable?: boolean;
};

export type ToastData = {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  content?: React.ReactNode;
  variant: ToastVariant;
  duration: number;
  animation?: ToastAnimation;
  appearance?: ToastAppearance;
  persist?: boolean;
  closable?: boolean;
  progress?: boolean;
  showIcon?: boolean;
  showIndicator?: boolean;
  expandable?: boolean;
};

export type ToastOptions = ToastVisualConfig & {
  id?: string;
  description?: React.ReactNode;
  /** Custom body node under the title. */
  content?: React.ReactNode;
};

export type ToasterProps = ToastVisualConfig & {
  position?: ToastPosition;
  stack?: ToastStackMode;
  /** Maximum toasts on screen; older ones wait in the queue. */
  max?: number;
  className?: string;
};

export type ResolvedToastVisual = {
  animation: ToastAnimation;
  appearance: ToastAppearance;
  duration: number;
  persist: boolean;
  closable: boolean;
  progress: boolean;
  showIcon: boolean;
  showIndicator: boolean;
  expandable: boolean;
};

export type ToastToasterConfig = {
  position: ToastPosition;
  stack: ToastStackMode;
  max: number;
  animation: ToastAnimation;
  appearance: ToastAppearance;
  duration: number;
  persist: boolean;
  closable: boolean;
  progress: boolean;
  showIcon: boolean;
  showIndicator: boolean;
  expandable: boolean;
};

export const DEFAULT_TOAST_CONFIG: ToastToasterConfig = {
  position: "bottom-right",
  stack: "expanded",
  max: 3,
  animation: "default",
  appearance: "default",
  duration: 4000,
  persist: false,
  closable: true,
  progress: false,
  showIcon: true,
  showIndicator: false,
  expandable: false,
};

let toasts: ToastData[] = [];
let counter = 0;
const listeners = new Set<() => void>();

let toasterConfig: ToastToasterConfig = { ...DEFAULT_TOAST_CONFIG };
const configListeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function emitConfig() {
  for (const listener of configListeners) listener();
}

function upsert(next: ToastData) {
  const exists = toasts.some((t) => t.id === next.id);
  toasts = exists
    ? toasts.map((t) => (t.id === next.id ? next : t))
    : [...toasts, next];
  emit();
}

function resolveDuration(
  variant: ToastVariant,
  options: ToastOptions,
  defaults: ToastToasterConfig,
) {
  if (options.duration !== undefined) return options.duration;
  if (variant === "loading") return Infinity;
  const persist = options.persist ?? defaults.persist;
  if (persist) return Infinity;
  return defaults.duration;
}

function create(variant: ToastVariant) {
  return (title: React.ReactNode, options: ToastOptions = {}) => {
    const id = options.id ?? `apolyx-toast-${++counter}`;
    const defaults = toasterConfig;
    upsert({
      id,
      title,
      description: options.description,
      content: options.content,
      variant,
      duration: resolveDuration(variant, options, defaults),
      animation: options.animation,
      appearance: options.appearance,
      persist: options.persist,
      closable: options.closable,
      progress: options.progress,
      showIcon: options.showIcon,
      showIndicator: options.showIndicator,
      expandable: options.expandable,
    });
    return id;
  };
}

type PromiseMessages<T> = {
  loading: React.ReactNode;
  success: React.ReactNode | ((value: T) => React.ReactNode);
  error: React.ReactNode | ((error: unknown) => React.ReactNode);
};

function configureToaster(partial: Partial<ToastToasterConfig>) {
  toasterConfig = { ...toasterConfig, ...partial };
  emitConfig();
}

export function getToastConfig(): ToastToasterConfig {
  return toasterConfig;
}

export function resolveToastVisual(
  toastData: ToastData,
  defaults: ToastToasterConfig = toasterConfig,
): ResolvedToastVisual {
  const persist =
    toastData.persist ??
    defaults.persist ??
    !Number.isFinite(toastData.duration);
  return {
    animation: toastData.animation ?? defaults.animation,
    appearance: toastData.appearance ?? defaults.appearance,
    duration: toastData.duration,
    persist,
    closable: toastData.closable ?? defaults.closable,
    progress:
      persist || !Number.isFinite(toastData.duration)
        ? false
        : (toastData.progress ?? defaults.progress),
    showIcon: toastData.showIcon ?? defaults.showIcon,
    showIndicator: toastData.showIndicator ?? defaults.showIndicator,
    expandable: toastData.expandable ?? defaults.expandable,
  };
}

export const toast = Object.assign(create("default"), {
  success: create("success"),
  error: create("error"),
  warning: create("warning"),
  info: create("info"),
  loading: create("loading"),
  dismiss(id?: string) {
    toasts = id ? toasts.filter((t) => t.id !== id) : [];
    emit();
  },
  /** Update live toaster defaults (shared with the mounted Toaster). */
  configure(partial: Partial<ToastToasterConfig>) {
    configureToaster(partial);
  },
  promise<T>(
    promise: Promise<T>,
    messages: PromiseMessages<T>,
    options: ToastOptions = {},
  ) {
    const id = create("loading")(messages.loading, {
      ...options,
      duration: Infinity,
      progress: false,
    });
    promise.then(
      (value) =>
        create("success")(
          typeof messages.success === "function"
            ? messages.success(value)
            : messages.success,
          { ...options, id },
        ),
      (error: unknown) =>
        create("error")(
          typeof messages.error === "function"
            ? messages.error(error)
            : messages.error,
          { ...options, id },
        ),
    );
    return id;
  },
});

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function subscribeConfig(listener: () => void) {
  configListeners.add(listener);
  return () => {
    configListeners.delete(listener);
  };
}

export function useToasts() {
  return React.useSyncExternalStore(
    subscribe,
    () => toasts,
    () => toasts,
  );
}

export function useToastConfig() {
  return React.useSyncExternalStore(
    subscribeConfig,
    () => toasterConfig,
    () => toasterConfig,
  );
}

function toastIcon(variant: ToastVariant, solid: boolean) {
  const tone = solid
    ? "text-current"
    : variant === "success"
      ? "text-success"
      : variant === "error"
        ? "text-destructive"
        : variant === "warning"
          ? "text-warning"
          : variant === "info"
            ? "text-info"
            : "text-muted-foreground";
  switch (variant) {
    case "success":
      return <CheckCircle2 className={tone} aria-hidden />;
    case "error":
      return <AlertCircle className={tone} aria-hidden />;
    case "warning":
      return <TriangleAlert className={tone} aria-hidden />;
    case "info":
      return <Info className={tone} aria-hidden />;
    case "loading":
      return <Loader2 className={cn("animate-spin", tone)} aria-hidden />;
    default:
      return null;
  }
}

const toastShell = cva(
  "relative flex w-full items-start gap-3 overflow-hidden rounded-lg border p-4 text-sm shadow-lg [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      appearance: {
        default: "border-border bg-popover text-popover-foreground",
        soft: "border-border/60 bg-popover text-popover-foreground",
        solid: "border-transparent text-popover-foreground",
        glass:
          "border-border/40 bg-popover/70 text-popover-foreground backdrop-blur-md",
      },
      variant: {
        default: "",
        success: "",
        error: "",
        warning: "",
        info: "",
        loading: "",
      },
    },
    compoundVariants: [
      {
        appearance: "soft",
        variant: "success",
        className: "border-success/30 bg-success/10",
      },
      {
        appearance: "soft",
        variant: "error",
        className: "border-destructive/30 bg-destructive/10",
      },
      {
        appearance: "soft",
        variant: "warning",
        className: "border-warning/30 bg-warning/10",
      },
      {
        appearance: "soft",
        variant: "info",
        className: "border-info/30 bg-info/10",
      },
      {
        appearance: "solid",
        variant: "success",
        className: "bg-success text-success-foreground",
      },
      {
        appearance: "solid",
        variant: "error",
        className: "bg-destructive text-destructive-foreground",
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
        variant: "default",
        className: "bg-secondary text-secondary-foreground",
      },
      {
        appearance: "solid",
        variant: "loading",
        className: "bg-muted text-muted-foreground",
      },
    ],
    defaultVariants: {
      appearance: "default",
      variant: "default",
    },
  },
);

const indicatorTone: Record<ToastVariant, string> = {
  default: "bg-border",
  success: "bg-success",
  error: "bg-destructive",
  warning: "bg-warning",
  info: "bg-info",
  loading: "bg-muted-foreground",
};

const progressTone: Record<ToastVariant, string> = {
  default: "bg-foreground/40",
  success: "bg-success",
  error: "bg-destructive",
  warning: "bg-warning",
  info: "bg-info",
  loading: "bg-muted-foreground",
};

const positionClass: Record<ToastPosition, string> = {
  "top-left": "top-4 left-4",
  "top-center": "top-4 left-1/2 -translate-x-1/2",
  "top-right": "top-4 right-4",
  "bottom-left": "bottom-4 left-4",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
  "bottom-right": "bottom-4 right-4",
};

function isTop(position: ToastPosition) {
  return position.startsWith("top");
}

function isLeft(position: ToastPosition) {
  return position.endsWith("left");
}

function liquidOriginFor(position: ToastPosition) {
  switch (position) {
    case "top-left":
      return { originX: 0, originY: 0 };
    case "top-center":
      return { originX: 0.5, originY: 0 };
    case "top-right":
      return { originX: 1, originY: 0 };
    case "bottom-left":
      return { originX: 0, originY: 1 };
    case "bottom-center":
      return { originX: 0.5, originY: 1 };
    case "bottom-right":
    default:
      return { originX: 1, originY: 1 };
  }
}

function pickDefined<T extends object>(partial: T): Partial<T> {
  const next: Partial<T> = {};
  for (const key of Object.keys(partial) as (keyof T)[]) {
    if (partial[key] !== undefined) next[key] = partial[key];
  }
  return next;
}

export function Toaster({
  position,
  stack,
  max,
  animation,
  appearance,
  duration,
  persist,
  closable,
  progress,
  showIcon,
  showIndicator,
  expandable,
  className,
}: ToasterProps) {
  const all = useToasts();
  const live = useToastConfig();
  const [paused, setPaused] = React.useState(false);
  const [stackExpanded, setStackExpanded] = React.useState(false);
  const regionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    configureToaster(
      pickDefined({
        position,
        stack,
        max,
        animation,
        appearance,
        duration,
        persist,
        closable,
        progress,
        showIcon,
        showIndicator,
        expandable,
      }),
    );
  }, [
    position,
    stack,
    max,
    animation,
    appearance,
    duration,
    persist,
    closable,
    progress,
    showIcon,
    showIndicator,
    expandable,
  ]);

  const resolvedPosition = live.position;
  const resolvedStack = live.stack;
  const resolvedMax = live.max;
  const visible = all.slice(-resolvedMax);
  const collapsed = resolvedStack === "collapsed" && !stackExpanded;
  const fromTop = isTop(resolvedPosition);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "F8") {
        event.preventDefault();
        regionRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      ref={regionRef}
      aria-label="Notifications (F8)"
      tabIndex={-1}
      data-slot="toaster"
      data-position={resolvedPosition}
      data-stack={resolvedStack}
      data-stack-expanded={collapsed ? "false" : "true"}
      className={cn(
        "fixed z-[100] flex w-[360px] max-w-[calc(100vw-2rem)] outline-none",
        positionClass[resolvedPosition],
        fromTop ? "flex-col-reverse" : "flex-col",
        className,
      )}
      onPointerEnter={() => {
        setPaused(true);
        if (resolvedStack === "collapsed") setStackExpanded(true);
      }}
      onPointerLeave={() => {
        setPaused(false);
        if (resolvedStack === "collapsed") setStackExpanded(false);
      }}
      onFocus={() => {
        setPaused(true);
        if (resolvedStack === "collapsed") setStackExpanded(true);
      }}
      onBlur={() => {
        setPaused(false);
        if (resolvedStack === "collapsed") setStackExpanded(false);
      }}
    >
      <ol
        className={cn(
          "relative flex w-full",
          fromTop ? "flex-col-reverse" : "flex-col",
          collapsed ? "gap-0" : "gap-2",
        )}
      >
        <AnimatePresence initial={false}>
          {visible.map((t, index) => {
            const depth = visible.length - 1 - index;
            return (
              <ToastItem
                key={t.id}
                toast={t}
                paused={paused}
                defaults={live}
                collapsed={collapsed}
                depth={depth}
                position={resolvedPosition}
              />
            );
          })}
        </AnimatePresence>
      </ol>
    </section>
  );
}

function ToastItem({
  toast: t,
  paused,
  defaults,
  collapsed,
  depth,
  position,
}: {
  toast: ToastData;
  paused: boolean;
  defaults: ToastToasterConfig;
  collapsed: boolean;
  depth: number;
  position: ToastPosition;
}) {
  const reduced = useReducedMotion();
  const visual = resolveToastVisual(t, defaults);
  const remaining = React.useRef(visual.duration);
  const totalDuration = React.useRef(visual.duration);
  const [dragX, setDragX] = React.useState(0);
  const dragStart = React.useRef<number | null>(null);
  const [expanded, setExpanded] = React.useState(!visual.expandable);
  const [progressKey, setProgressKey] = React.useState(0);
  const [liquidSettled, setLiquidSettled] = React.useState(false);
  const fromTop = isTop(position);
  const fromLeft = isLeft(position);
  const swipeSign = fromLeft ? -1 : 1;

  React.useEffect(() => {
    remaining.current = visual.duration;
    totalDuration.current = visual.duration;
    setProgressKey((k) => k + 1);
    setExpanded(!visual.expandable);
    setLiquidSettled(false);
  }, [visual.duration, visual.expandable, t.variant, t.id]);

  React.useEffect(() => {
    if (paused || !Number.isFinite(remaining.current)) return;
    const started = Date.now();
    const timer = window.setTimeout(() => toast.dismiss(t.id), remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current -= Date.now() - started;
    };
  }, [paused, t.id, t.variant, progressKey]);

  const isError = t.variant === "error";
  const hasBody = Boolean(t.description || t.content);
  const showProgress =
    visual.progress && Number.isFinite(visual.duration) && visual.duration > 0;
  const solid = visual.appearance === "solid";
  const bodyTone = solid ? "text-current" : "text-muted-foreground";
  const chromeTone = solid
    ? "text-current/70 hover:text-current"
    : "text-muted-foreground hover:text-foreground";
  const icon = visual.showIcon ? toastIcon(t.variant, solid) : null;
  const stackOffset = collapsed ? depth * 10 : 0;
  const stackScale = collapsed ? 1 - depth * 0.04 : 1;
  const stackY = collapsed ? (fromTop ? -stackOffset : stackOffset) : 0;

  const liquid = visual.animation === "liquid" && !reduced;
  const enterY = fromTop ? -16 : 16;
  const dropY = fromTop ? -72 : 72;
  const exitX = 40 * swipeSign;
  const dropTilt = fromLeft ? -5 : position.endsWith("center") ? 0 : 5;
  const liquidOrigin = liquidOriginFor(position);
  const visibleOpacity = depth > 2 && collapsed ? 0 : 1;

  // Continuous drop → bloom (no hard land/expand seam).
  const liquidTimes = [0, 0.22, 0.42, 0.68, 1] as const;
  const soft = [0.22, 1, 0.36, 1] as const;
  const glide = [0.33, 1, 0.68, 1] as const;

  const initial = reduced
    ? { opacity: 0 }
    : liquid
      ? {
          opacity: 0,
          x: 0,
          y: dropY,
          scaleX: 0.2,
          scaleY: 0.2,
          rotate: dropTilt,
          borderRadius: 999,
          filter: "blur(10px)",
        }
      : { opacity: 0, y: enterY, scale: 0.98 };

  const animate = liquid
    ? liquidSettled
      ? {
          opacity: visibleOpacity,
          x: dragX,
          y: stackY,
          scaleX: stackScale,
          scaleY: stackScale,
          rotate: 0,
          borderRadius: 8,
          filter: "blur(0px)",
        }
      : {
          opacity: [0, 1, 1, 1, visibleOpacity],
          x: 0,
          y: [
            dropY,
            dropY * 0.45,
            stackY + (fromTop ? 10 : -10),
            stackY + (fromTop ? 2 : -2),
            stackY,
          ],
          scaleX: [
            0.2,
            0.3,
            0.58 * stackScale,
            1.02 * stackScale,
            stackScale,
          ],
          scaleY: [
            0.2,
            0.3,
            0.58 * stackScale,
            0.96 * stackScale,
            stackScale,
          ],
          rotate: [dropTilt, dropTilt * 0.55, dropTilt * 0.2, 0, 0],
          borderRadius: [999, 999, 36, 14, 8],
          filter: [
            "blur(10px)",
            "blur(5px)",
            "blur(2px)",
            "blur(0px)",
            "blur(0px)",
          ],
        }
    : {
        opacity: visibleOpacity,
        y: stackY,
        scale: stackScale,
        x: dragX,
      };

  const exit = reduced
    ? { opacity: 0 }
    : liquid
      ? {
          opacity: 0,
          x: exitX * 0.2,
          y: fromTop ? -20 : 20,
          scaleX: 0.28,
          scaleY: 0.28,
          rotate: dropTilt * 0.4,
          borderRadius: 999,
          filter: "blur(8px)",
          transition: { duration: 0.4, ease: soft },
        }
      : { opacity: 0, x: exitX };

  const transition = liquid
    ? liquidSettled
      ? {
          x: { type: "spring" as const, stiffness: 300, damping: 30, mass: 0.8 },
          default: { duration: 0 },
        }
      : {
          duration: 1.05,
          times: [...liquidTimes],
          ease: [glide, soft, soft, soft],
        }
    : { duration: 0.2, ease: soft };

  return (
    <motion.li
      layout={!reduced && !collapsed && !liquid}
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      aria-atomic="true"
      data-slot="toast"
      data-variant={t.variant}
      data-animation={visual.animation}
      data-appearance={visual.appearance}
      data-progress={showProgress ? "true" : "false"}
      data-indicator={visual.showIndicator ? "true" : "false"}
      data-expandable={visual.expandable ? "true" : "false"}
      initial={initial}
      animate={animate}
      exit={exit}
      transition={transition}
      onAnimationComplete={() => {
        if (liquid) setLiquidSettled(true);
      }}
      style={{
        transformOrigin: liquid
          ? `${liquidOrigin.originX * 100}% ${liquidOrigin.originY * 100}%`
          : undefined,
        zIndex: collapsed ? 10 - depth : undefined,
      }}
      className={cn(
        toastShell({ appearance: visual.appearance, variant: t.variant }),
        liquid && "will-change-transform",
        collapsed && depth > 0 && "pointer-events-none",
        collapsed && !liquid && "origin-bottom",
      )}
      onPointerDown={(e) => {
        if (e.pointerType === "touch") dragStart.current = e.clientX;
      }}
      onPointerMove={(e) => {
        if (dragStart.current === null) return;
        const delta = e.clientX - dragStart.current;
        setDragX(fromLeft ? Math.min(0, delta) : Math.max(0, delta));
      }}
      onPointerUp={() => {
        if (dragStart.current === null) return;
        dragStart.current = null;
        if (Math.abs(dragX) > 80) toast.dismiss(t.id);
        else setDragX(0);
      }}
    >
      {visual.showIndicator ? (
        <span
          aria-hidden
          data-slot="toast-indicator"
          className={cn(
            "absolute inset-y-0 left-0 w-1",
            indicatorTone[t.variant],
          )}
        />
      ) : null}
      {icon ? <span className="mt-0.5">{icon}</span> : null}
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-start gap-2">
          <p className="flex-1 font-medium leading-none">{t.title}</p>
          {visual.expandable && hasBody ? (
            <button
              type="button"
              aria-expanded={expanded}
              aria-label={expanded ? "Collapse details" : "Expand details"}
              className={cn(
                "rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                chromeTone,
              )}
              onClick={() => setExpanded((v) => !v)}
            >
              <ChevronDown
                aria-hidden
                className={cn(
                  "size-4 transition-transform",
                  expanded && "rotate-180",
                )}
              />
            </button>
          ) : null}
        </div>
        <AnimatePresence initial={false}>
          {hasBody && expanded ? (
            <motion.div
              key="body"
              initial={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-1 overflow-hidden"
            >
              {t.description ? (
                <p className={bodyTone}>{t.description}</p>
              ) : null}
              {t.content ? (
                <div data-slot="toast-content" className={bodyTone}>
                  {t.content}
                </div>
              ) : null}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
      {visual.closable ? (
        <button
          type="button"
          aria-label="Dismiss notification"
          className={cn(
            "rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            chromeTone,
          )}
          onClick={() => toast.dismiss(t.id)}
        >
          <X aria-hidden />
        </button>
      ) : null}
      {showProgress ? (
        <span
          aria-hidden
          data-slot="toast-progress"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 overflow-hidden bg-foreground/10"
        >
          <ToastProgressBar
            key={progressKey}
            duration={visual.duration}
            paused={paused}
            className={progressTone[t.variant]}
          />
        </span>
      ) : null}
    </motion.li>
  );
}

function ToastProgressBar({
  duration,
  paused,
  className,
}: {
  duration: number;
  paused: boolean;
  className?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const remaining = React.useRef(duration);

  React.useEffect(() => {
    remaining.current = duration;
  }, [duration]);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || !Number.isFinite(duration) || duration <= 0) return;

    if (paused) {
      const computed = getComputedStyle(el).transform;
      el.style.transition = "none";
      if (computed && computed !== "none") el.style.transform = computed;
      return;
    }

    const started = Date.now();
    const start = Math.max(0, remaining.current / duration);
    el.style.transition = "none";
    el.style.transform = `scaleX(${start})`;
    void el.offsetWidth;
    el.style.transition = `transform ${remaining.current}ms linear`;
    el.style.transform = "scaleX(0)";

    return () => {
      remaining.current = Math.max(0, remaining.current - (Date.now() - started));
      const matrix = getComputedStyle(el).transform;
      el.style.transition = "none";
      if (matrix && matrix !== "none") el.style.transform = matrix;
    };
  }, [paused, duration]);

  return (
    <span
      ref={ref}
      className={cn("block h-full w-full origin-left will-change-transform", className)}
      style={{ transform: "scaleX(1)" }}
    />
  );
}
