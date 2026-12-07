"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

export type AvatarAppearance =
  | "soft"
  | "ring"
  | "half"
  | "glass"
  | "solid"
  | "outline"
  | "squircle";

export type AvatarSize = "sm" | "md" | "lg" | "xl";

type AvatarContextValue = {
  imageStatus: "idle" | "loading" | "loaded" | "error";
  setImageStatus: (s: AvatarContextValue["imageStatus"]) => void;
  appearance: AvatarAppearance;
  /** From AvatarImage `alt` or `title` — used to build fallback initials. */
  imageLabel: string;
  setImageLabel: (label: string) => void;
};

const AvatarContext = React.createContext<AvatarContextValue | null>(null);

const avatarRoot = cva(
  "relative inline-flex shrink-0 select-none align-middle",
  {
    variants: {
      size: {
        sm: "size-8 text-xs",
        md: "size-10 text-sm",
        lg: "size-14 text-base",
        xl: "size-16 text-lg",
      },
      appearance: {
        soft: "",
        ring: "p-0.5",
        half: "p-[2px]",
        glass: "",
        solid: "",
        outline: "",
        squircle: "",
      },
    },
    defaultVariants: { size: "md", appearance: "soft" },
  },
);

const avatarMedia = cva(
  "relative z-0 flex size-full items-center justify-center overflow-hidden",
  {
    variants: {
      appearance: {
        soft: "rounded-full bg-muted",
        ring: "rounded-full bg-muted ring-2 ring-border ring-offset-2 ring-offset-background",
        half: "rounded-full bg-muted",
        glass:
          "rounded-full border border-border/50 bg-background/50 shadow-sm backdrop-blur-md",
        solid: "rounded-full bg-primary text-primary-foreground",
        outline: "rounded-full border-2 border-border bg-card",
        squircle: "rounded-2xl bg-muted",
      },
    },
    defaultVariants: { appearance: "soft" },
  },
);

/** First two letters from a name / alt / title for empty fallbacks. */
export function avatarInitials(label: string): string {
  const parts = label.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) {
    const word = parts[0]!;
    return word.slice(0, 2).toUpperCase();
  }
  return `${parts[0]![0] ?? ""}${parts[1]![0] ?? ""}`.toUpperCase();
}

function isAvatarBadgeElement(child: React.ReactNode): boolean {
  if (!React.isValidElement(child)) return false;
  const type = child.type as { displayName?: string } | string;
  if (type === AvatarBadge) return true;
  return (
    typeof type === "function" &&
    "displayName" in type &&
    type.displayName === "AvatarBadge"
  );
}

export type AvatarProps = Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> &
  VariantProps<typeof avatarRoot> & {
    ref?: React.Ref<HTMLSpanElement>;
    children?: React.ReactNode;
  };

export function Avatar({
  className,
  size = "md",
  appearance = "soft",
  ref,
  children,
  ...props
}: AvatarProps) {
  const [imageStatus, setImageStatus] =
    React.useState<AvatarContextValue["imageStatus"]>("idle");
  const [imageLabel, setImageLabel] = React.useState("");
  const resolvedAppearance = (appearance ?? "soft") as AvatarAppearance;
  const resolvedSize = (size ?? "md") as AvatarSize;

  const ctx = React.useMemo(
    () => ({
      imageStatus,
      setImageStatus,
      appearance: resolvedAppearance,
      imageLabel,
      setImageLabel,
    }),
    [imageStatus, resolvedAppearance, imageLabel],
  );

  const childList = React.Children.toArray(children);
  const badge = childList.find(isAvatarBadgeElement);
  const mediaChildren = childList.filter((child) => !isAvatarBadgeElement(child));

  return (
    <AvatarContext.Provider value={ctx}>
      <span
        ref={ref}
        data-slot="avatar"
        data-appearance={resolvedAppearance}
        data-size={resolvedSize}
        className={cn(
          avatarRoot({ size: resolvedSize, appearance: resolvedAppearance }),
          className,
        )}
        {...props}
      >
        {resolvedAppearance === "half" ? (
          <span
            aria-hidden
            data-slot="avatar-half-ring"
            className="pointer-events-none absolute inset-0 rounded-full bg-[conic-gradient(from_210deg,var(--primary)_0deg_155deg,transparent_155deg_360deg)]"
          />
        ) : null}
        <span
          data-slot="avatar-media"
          className={cn(avatarMedia({ appearance: resolvedAppearance }))}
        >
          {mediaChildren}
        </span>
        {badge}
      </span>
    </AvatarContext.Provider>
  );
}

export type AvatarImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  ref?: React.Ref<HTMLImageElement>;
};

function setRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") ref(value);
  else if (ref) (ref as React.MutableRefObject<T | null>).current = value;
}

export function AvatarImage({
  className,
  ref,
  src,
  alt,
  title,
  onLoad,
  onError,
  ...props
}: AvatarImageProps) {
  const ctx = React.useContext(AvatarContext);
  const setImageStatus = ctx?.setImageStatus;
  const setImageLabel = ctx?.setImageLabel;
  const label = (alt || title || "").trim();
  /** Only hide the img for the src that actually failed — a new src must retry. */
  const [failedSrc, setFailedSrc] = React.useState<string | null>(null);
  const imgRef = React.useRef<HTMLImageElement | null>(null);
  const srcKey = src ?? "";
  const thisSrcFailed = src != null && src !== "" && failedSrc === src;

  React.useLayoutEffect(() => {
    setImageLabel?.(label);
  }, [label, setImageLabel]);

  React.useLayoutEffect(() => {
    if (!setImageStatus) return;
    if (src == null || src === "") {
      setFailedSrc(null);
      setImageStatus("error");
      return;
    }

    // New src must retry even after a previous failure.
    setFailedSrc((prev) => (prev === src ? prev : null));

    const el = imgRef.current;
    // Cached / already-decoded images often skip a late onLoad — mark loaded now.
    if (el?.complete) {
      if (el.naturalWidth > 0) {
        setFailedSrc(null);
        setImageStatus("loaded");
        return;
      }
      setFailedSrc(src);
      setImageStatus("error");
      return;
    }

    setImageStatus("loading");
  }, [setImageStatus, src]);

  if (src == null || src === "") return null;
  if (thisSrcFailed) return null;

  return (
    <img
      key={srcKey}
      ref={(node) => {
        imgRef.current = node;
        setRef(ref, node);
      }}
      src={src}
      alt={alt}
      title={title}
      data-slot="avatar-image"
      className={cn(
        // Above fallback so a stuck "loading" state cannot cover a visible face.
        "absolute inset-0 z-[2] aspect-square size-full object-cover",
        className,
      )}
      onLoad={(e) => {
        setFailedSrc(null);
        setImageStatus?.("loaded");
        onLoad?.(e);
      }}
      onError={(e) => {
        setFailedSrc(src);
        setImageStatus?.("error");
        onError?.(e);
      }}
      {...props}
    />
  );
}

export type AvatarFallbackProps = React.HTMLAttributes<HTMLSpanElement> & {
  delayMs?: number;
  ref?: React.Ref<HTMLSpanElement>;
};

export function AvatarFallback({
  className,
  delayMs = 0,
  ref,
  children,
  ...props
}: AvatarFallbackProps) {
  const ctx = React.useContext(AvatarContext);
  const [canShow, setCanShow] = React.useState(delayMs === 0);
  const solid = ctx?.appearance === "solid";

  React.useEffect(() => {
    if (delayMs === 0) {
      setCanShow(true);
      return;
    }
    setCanShow(false);
    const t = window.setTimeout(() => setCanShow(true), delayMs);
    return () => window.clearTimeout(t);
  }, [delayMs]);

  if (!canShow) return null;
  if (ctx?.imageStatus === "loaded") return null;

  const hasChildren =
    children !== undefined && children !== null && children !== false;
  const content = hasChildren
    ? children
    : ctx?.imageLabel
      ? avatarInitials(ctx.imageLabel)
      : null;

  if (content == null || content === "") return null;

  const loading = ctx?.imageStatus === "loading";

  return (
    <span
      ref={ref}
      data-slot="avatar-fallback"
      className={cn(
        // Sit under AvatarImage (z-2). Transparent while loading so the face shows through.
        "absolute inset-0 z-[1] flex size-full items-center justify-center text-center font-medium leading-none tracking-tight",
        loading
          ? "bg-transparent text-transparent"
          : solid
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-muted-foreground",
        className,
      )}
      {...props}
    >
      {content}
    </span>
  );
}

export type AvatarBadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  ref?: React.Ref<HTMLSpanElement>;
  /** Visual tone for the badge chip. */
  tone?: "default" | "primary" | "success" | "warning" | "destructive" | "info";
};

const badgeTone: Record<NonNullable<AvatarBadgeProps["tone"]>, string> = {
  default: "border-border bg-background text-foreground",
  primary: "border-transparent bg-primary text-primary-foreground",
  success: "border-transparent bg-success text-success-foreground",
  warning: "border-transparent bg-warning text-warning-foreground",
  destructive: "border-transparent bg-destructive text-destructive-foreground",
  info: "border-transparent bg-info text-info-foreground",
};

/** Corner chip — rendered outside the clipped media so it is not cut off. */
export function AvatarBadge({
  className,
  tone = "primary",
  ref,
  ...props
}: AvatarBadgeProps) {
  return (
    <span
      ref={ref}
      data-slot="avatar-badge"
      className={cn(
        "absolute -end-0.5 -top-0.5 z-10 inline-flex min-h-4 min-w-4 items-center justify-center rounded-full border px-1 text-[10px] font-semibold leading-none shadow-sm",
        badgeTone[tone ?? "primary"],
        className,
      )}
      {...props}
    />
  );
}
AvatarBadge.displayName = "AvatarBadge";
