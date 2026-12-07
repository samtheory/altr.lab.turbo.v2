"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  type AvatarAppearance,
  type AvatarSize,
} from "./avatar";

export type AvatarGroupItem = {
  initials: string;
  src?: string;
  name?: string;
};

export type AvatarGroupOverlap = "tight" | "cozy" | "loose";

/** How stacked faces meet — ring outline, or cut out the covered slice. */
export type AvatarGroupStack = "ring" | "cutout";

const LIFT = -4;
const FALLOFF = 0.45;
const SCALE = 1.06;
const EASE_IN = "cubic-bezier(0.22, 1, 0.36, 1)";
const EASE_OUT = "cubic-bezier(0.34, 1.56, 0.64, 1)";
/** Cutout face outline thickness (px). */
const CUTOUT_BORDER = 3;
/** Extra air between faces beyond the outline. */
const CUTOUT_GAP = CUTOUT_BORDER + 1;

const SIZE_PX: Record<"sm" | "md" | "lg" | "xl", number> = {
  sm: 32,
  md: 40,
  lg: 56,
  xl: 64,
};

const OVERLAP_PX: Record<AvatarGroupOverlap, number> = {
  tight: 12,
  cozy: 8,
  loose: 4,
};

const stackOverlap = cva("flex", {
  variants: {
    overlap: {
      tight: "-space-x-3",
      cozy: "-space-x-2",
      loose: "-space-x-1",
    },
  },
  defaultVariants: { overlap: "cozy" },
});

/** Animatable cut radius via CSS @property (see style below). */
function cutoutVars(
  size: "sm" | "md" | "lg" | "xl",
  overlap: AvatarGroupOverlap,
  revealed: boolean,
): React.CSSProperties {
  const box = SIZE_PX[size];
  const pull = OVERLAP_PX[overlap];
  const radius = box / 2;
  // Previous face (with thick outline) sits to the left.
  const centerX = pull - radius;
  const maskRadius = radius + CUTOUT_GAP;
  return {
    ["--ag-cx" as string]: `${centerX}px`,
    ["--ag-cut" as string]: revealed ? "0px" : `${maskRadius}px`,
  };
}

const CUTOUT_CSS = `
@property --ag-cut {
  syntax: "<length>";
  inherits: false;
  initial-value: 0px;
}
[data-slot="avatar-group-item"][data-cutout] [data-slot="avatar-group-mask"] {
  -webkit-mask-image: radial-gradient(
    circle at var(--ag-cx) 50%,
    transparent 0,
    transparent max(0px, calc(var(--ag-cut) - 0.5px)),
    #000 calc(var(--ag-cut) + 0.5px),
    #000 100%
  );
  mask-image: radial-gradient(
    circle at var(--ag-cx) 50%,
    transparent 0,
    transparent max(0px, calc(var(--ag-cut) - 0.5px)),
    #000 calc(var(--ag-cut) + 0.5px),
    #000 100%
  );
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  transition: --ag-cut 320ms var(--ag-ease, ${EASE_IN});
}
[data-slot="avatar-group-item"][data-stack="cutout"] {
  transition: transform 320ms var(--ag-ease, ${EASE_IN});
}
[data-slot="avatar-group-item"][data-stack="cutout"] [data-slot="avatar-group-frame"] {
  border-radius: 9999px;
  box-shadow:
    0 0 0 ${CUTOUT_BORDER}px var(--background),
    0 0 0 ${CUTOUT_BORDER + 1}px color-mix(in oklch, var(--border) 55%, transparent);
  transition:
    box-shadow 320ms var(--ag-ease, ${EASE_IN}),
    transform 320ms var(--ag-ease, ${EASE_IN});
}
[data-slot="avatar-group-item"][data-stack="cutout"][data-active] [data-slot="avatar-group-frame"] {
  box-shadow:
    0 0 0 ${CUTOUT_BORDER}px var(--background),
    0 0 0 ${CUTOUT_BORDER + 3}px color-mix(in oklch, var(--primary) 42%, transparent),
    0 10px 28px -14px color-mix(in oklch, var(--foreground) 35%, transparent);
}
@media (prefers-reduced-motion: reduce) {
  [data-slot="avatar-group-item"][data-cutout] [data-slot="avatar-group-mask"],
  [data-slot="avatar-group-item"][data-stack="cutout"],
  [data-slot="avatar-group-item"][data-stack="cutout"] [data-slot="avatar-group-frame"] {
    transition: none;
  }
}
`;

export type AvatarGroupProps = {
  people?: AvatarGroupItem[];
  /** Label on the last, highlighted avatar; pass `null` to hide it. */
  moreLabel?: string | null;
  caption?: React.ReactNode;
  size?: Extract<AvatarSize, "sm" | "md" | "lg" | "xl">;
  /** Face chrome — same skins as Avatar. */
  appearance?: AvatarAppearance;
  /** How hard the faces overlap. */
  overlap?: AvatarGroupOverlap;
  /**
   * Stack edge:
   * - `ring` — background ring between faces (classic)
   * - `cutout` — hide the covered slice of the face underneath (no dark line)
   */
  stack?: AvatarGroupStack;
  className?: string;
} & VariantProps<typeof stackOverlap>;

/** Overlapping avatars that lift in a wave around the one you hover. */
export function AvatarGroup({
  people = [
    { initials: "AN" },
    { initials: "BT" },
    { initials: "CL" },
    { initials: "DH" },
    { initials: "EV" },
  ],
  moreLabel = "+12",
  caption,
  size = "md",
  appearance = "soft",
  overlap = "cozy",
  stack = "ring",
  className,
}: AvatarGroupProps) {
  const [active, setActive] = React.useState<number | null>(null);
  const items: AvatarGroupItem[] = moreLabel
    ? [...people, { initials: moreLabel }]
    : people;
  const resolvedAppearance = (appearance ?? "soft") as AvatarAppearance;
  const resolvedOverlap = (overlap ?? "cozy") as AvatarGroupOverlap;
  const resolvedSize = (size ?? "md") as NonNullable<AvatarGroupProps["size"]>;
  const resolvedStack = (stack ?? "ring") as AvatarGroupStack;
  const useCutout = resolvedStack === "cutout";

  return (
    <div
      data-slot="avatar-group"
      data-appearance={resolvedAppearance}
      data-overlap={resolvedOverlap}
      data-stack={resolvedStack}
      data-size={resolvedSize}
      className={cn("flex items-center gap-3", className)}
    >
      {useCutout ? (
        <style dangerouslySetInnerHTML={{ __html: CUTOUT_CSS }} />
      ) : null}
      <div
        className={stackOverlap({ overlap: resolvedOverlap })}
        onMouseLeave={() => setActive(null)}
      >
        {items.map((person, i) => {
          const shift =
            active === null
              ? 0
              : LIFT * Math.pow(FALLOFF, Math.abs(i - active));
          const more = Boolean(moreLabel) && i === items.length - 1;
          const isActive = active === i;
          // Cutout faces (i > 0): restore full face on hover with animated --ag-cut.
          const needsCutout = useCutout && i > 0;
          const revealed = !needsCutout || isActive;

          const face = (
            <Avatar
              appearance={resolvedAppearance}
              size={resolvedSize}
              className={cn(!useCutout && "ring-2 ring-background")}
            >
              {person.src ? (
                <AvatarImage
                  src={person.src}
                  alt={person.name ?? person.initials}
                />
              ) : null}
              <AvatarFallback
                className={
                  more
                    ? "bg-primary text-xs font-medium text-primary-foreground"
                    : "bg-secondary text-xs font-medium"
                }
              >
                {person.initials}
              </AvatarFallback>
            </Avatar>
          );

          return (
            <div
              key={`${person.initials}-${i}`}
              data-slot="avatar-group-item"
              data-stack={resolvedStack}
              {...(needsCutout ? { "data-cutout": "" } : {})}
              {...(isActive ? { "data-active": "" } : {})}
              onMouseEnter={() => setActive(i)}
              className={cn(
                "will-change-transform motion-reduce:transform-none! motion-reduce:transition-none",
                !useCutout && "transition-transform duration-[320ms]",
              )}
              style={{
                transform: `translateY(${shift.toFixed(3)}px) scale(${isActive ? SCALE : 1})`,
                transitionTimingFunction:
                  active === null ? EASE_OUT : EASE_IN,
                ["--ag-ease" as string]:
                  active === null ? EASE_OUT : EASE_IN,
                zIndex: isActive ? 20 : items.length - i,
                ...(needsCutout
                  ? cutoutVars(resolvedSize, resolvedOverlap, revealed)
                  : undefined),
              }}
            >
              {useCutout ? (
                <div data-slot="avatar-group-frame">
                  <div data-slot="avatar-group-mask">{face}</div>
                </div>
              ) : (
                face
              )}
            </div>
          );
        })}
      </div>
      {caption ? (
        <p className="text-sm text-muted-foreground">{caption}</p>
      ) : null}
    </div>
  );
}
