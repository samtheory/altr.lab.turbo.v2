"use client";

import * as React from "react";
import {
  Bell,
  Github,
  Heart,
  Rocket,
  Shield,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertIcon,
  AlertTitle,
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
  AvatarStatus,
  type AvatarAppearance,
  type AvatarGroupOverlap,
  type AvatarGroupStack,
  type AvatarSize,
  Badge,
  Button,
  ButtonGroup,
  ButtonGroupAddon,
  ButtonGroupCardMenu,
  ButtonGroupCardRoot,
  ButtonGroupItem,
  ButtonGroupMenu,
  ButtonGroupMenuRoot,
  ButtonGroupSeparator,
  Card,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
  type DropdownMenuMotion,
  type DropdownMenuSize,
  type DropdownMenuVariant,
  PopoverClose,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
  Progress,
  Separator,
  Skeleton,
  Spinner,
  Stamp,
  Switch,
  DiffViewer,
  toast,
  type AccordionVariant,
  type DialogAnimation,
  type DialogOverlay,
  type DialogSize,
  type DialogVariant,
  type ToastAnimation,
  type ToastAppearance,
  type ToastPosition,
  type ToastStackMode,
} from "@altr/apolyx";

import {
  DICEBEAR_BACKGROUNDS,
  DICEBEAR_STYLES,
  dicebearUrl,
} from "@/lib/dicebear";

import type { PlaygroundSchema, PlaygroundValues } from "./types";

const ALERT_CUSTOM_ICONS = {
  sparkles: { node: <Sparkles />, jsx: "<Sparkles />", label: "Sparkles" },
  rocket: { node: <Rocket />, jsx: "<Rocket />", label: "Rocket" },
  bell: { node: <Bell />, jsx: "<Bell />", label: "Bell" },
  shield: { node: <Shield />, jsx: "<Shield />", label: "Shield" },
  zap: { node: <Zap />, jsx: "<Zap />", label: "Zap" },
  heart: { node: <Heart />, jsx: "<Heart />", label: "Heart" },
} as const;

type AlertIconChoice = "none" | "default" | keyof typeof ALERT_CUSTOM_ICONS;

function alertIconChoice(values: PlaygroundValues): AlertIconChoice {
  const value = str(values, "icon", "none");
  if (value === "none" || value === "default") return value;
  if (value in ALERT_CUSTOM_ICONS) return value as keyof typeof ALERT_CUSTOM_ICONS;
  return "none";
}

function str(values: PlaygroundValues, key: string, fallback = "") {
  const v = values[key];
  return typeof v === "string" ? v : fallback;
}

function bool(values: PlaygroundValues, key: string) {
  return Boolean(values[key]);
}

function attr(
  key: string,
  value: string | boolean | undefined,
  defaults?: Record<string, string | boolean>,
) {
  if (value === undefined) return "";
  if (defaults && defaults[key] === value) return "";
  if (typeof value === "boolean") {
    return value ? ` ${key}={true}` : "";
  }
  return ` ${key}=${JSON.stringify(value)}`;
}

export const avatarPlayground: PlaygroundSchema = {
  id: "avatar-demo",
  component: "Avatar",
  installName: "avatar",
  docsPath: "/docs/components/avatar",
  controls: [
    {
      kind: "enum",
      key: "face",
      label: "Face",
      options: DICEBEAR_STYLES.map((style) => ({
        value: style.value,
        label: style.label,
      })),
    },
    {
      kind: "enum",
      key: "appearance",
      label: "Appearance",
      options: [
        "soft",
        "ring",
        "half",
        "glass",
        "solid",
        "outline",
        "squircle",
      ].map((value) => ({ value, label: value })),
    },
    {
      kind: "string",
      key: "seed",
      label: "Seed",
      placeholder: "Any phrase…",
    },
    {
      kind: "enum",
      key: "size",
      label: "Size",
      options: [
        { value: "sm", label: "sm" },
        { value: "md", label: "md" },
        { value: "lg", label: "lg" },
        { value: "xl", label: "xl" },
      ],
    },
    {
      kind: "enum",
      key: "background",
      label: "Background",
      options: DICEBEAR_BACKGROUNDS.map((bg) => ({
        value: bg.value || "none",
        label: bg.label,
      })),
    },
    {
      kind: "boolean",
      key: "badge",
      label: "Badge",
    },
    {
      kind: "boolean",
      key: "forceFallback",
      label: "Force fallback",
    },
  ],
  defaults: {
    face: "jonna",
    appearance: "ring",
    seed: "Felixdddd",
    size: "lg",
    background: "b6e3f4",
    badge: true,
    forceFallback: false,
  },
  render(values) {
    const seed = str(values, "seed", "Felixdddd");
    const face = str(values, "face", "jonna") || "jonna";
    const size = str(values, "size", "lg") as AvatarSize;
    const appearance = str(values, "appearance", "ring") as AvatarAppearance;
    const backgroundRaw = str(values, "background", "b6e3f4");
    const background = backgroundRaw === "none" ? "" : backgroundRaw;
    const forceFallback = bool(values, "forceFallback");
    const showBadge = bool(values, "badge");
    // Broken URL → onError → initials from alt, centered.
    const src = forceFallback
      ? "/__apolyx-avatar-missing__"
      : dicebearUrl({
          style: face,
          seed,
          backgroundColor: background || undefined,
        });

    return (
      <Avatar
        key={forceFallback ? "fallback" : `face-${face}-${seed}-${background}`}
        appearance={appearance}
        size={size}
      >
        <AvatarImage src={src} alt={seed} title={seed} />
        <AvatarFallback />
        {showBadge ? <AvatarBadge tone="primary">3</AvatarBadge> : null}
      </Avatar>
    );
  },
  toJsx(values) {
    const defaults = avatarPlayground.defaults;
    const seed = str(values, "seed", "Felixdddd");
    const face = str(values, "face", "jonna") || "jonna";
    const size = str(values, "size", "lg");
    const appearance = str(values, "appearance", "ring");
    const backgroundRaw = str(values, "background", "b6e3f4");
    const background = backgroundRaw === "none" ? "" : backgroundRaw;
    const forceFallback = bool(values, "forceFallback");
    const showBadge = bool(values, "badge");
    const src = forceFallback
      ? "/__apolyx-avatar-missing__"
      : dicebearUrl({
          style: face,
          seed,
          backgroundColor: background || undefined,
        });
    const badgeLine = showBadge
      ? `  <AvatarBadge tone="primary">3</AvatarBadge>\n`
      : "";

    return `<Avatar${attr("appearance", appearance, defaults)}${attr("size", size, defaults)}>
  <AvatarImage src="${src}" alt="${seed}" title="${seed}" />
  <AvatarFallback />
${badgeLine}</Avatar>`;
  },
};

const AVATAR_GROUP_PEOPLE = [
  { initials: "MT", name: "Mina Tor", bg: "ffd5dc" },
  { initials: "AC", name: "Ava Chen", bg: "b6e3f4" },
  { initials: "SL", name: "Sam Lake", bg: "c1f0c1" },
  { initials: "JN", name: "Jordan Nox", bg: "ffdfbf" },
  { initials: "RV", name: "Rio Vale", bg: "d1d4f9" },
  { initials: "KP", name: "Kai Park", bg: "c0aede" },
] as const;

export const avatarGroupPlayground: PlaygroundSchema = {
  id: "avatar-group-demo",
  component: "AvatarGroup",
  installName: "avatar-group",
  docsPath: "/docs/components/avatar-group",
  controls: [
    {
      kind: "boolean",
      key: "showImages",
      label: "Faces",
    },
    {
      kind: "enum",
      key: "face",
      label: "Face",
      options: DICEBEAR_STYLES.map((style) => ({
        value: style.value,
        label: style.label,
      })),
    },
    {
      kind: "enum",
      key: "appearance",
      label: "Appearance",
      options: [
        "soft",
        "ring",
        "half",
        "glass",
        "solid",
        "outline",
        "squircle",
      ].map((value) => ({ value, label: value })),
    },
    {
      kind: "enum",
      key: "size",
      label: "Size",
      options: [
        { value: "sm", label: "sm" },
        { value: "md", label: "md" },
        { value: "lg", label: "lg" },
        { value: "xl", label: "xl" },
      ],
    },
    {
      kind: "enum",
      key: "overlap",
      label: "Overlap",
      options: [
        { value: "tight", label: "tight" },
        { value: "cozy", label: "cozy" },
        { value: "loose", label: "loose" },
      ],
    },
    {
      kind: "enum",
      key: "stack",
      label: "Stack edge",
      options: [
        { value: "ring", label: "ring (outline)" },
        { value: "cutout", label: "cutout (hide under)" },
      ],
    },
    {
      kind: "enum",
      key: "count",
      label: "People",
      options: ["3", "4", "5", "6"].map((value) => ({ value, label: value })),
    },
    {
      kind: "boolean",
      key: "showMore",
      label: "Overflow chip",
    },
    {
      kind: "string",
      key: "moreLabel",
      label: "More label",
      placeholder: "+3",
    },
    {
      kind: "boolean",
      key: "showCaption",
      label: "Caption",
    },
    {
      kind: "string",
      key: "caption",
      label: "Caption text",
      placeholder: "7 people editing",
    },
  ],
  defaults: {
    showImages: true,
    face: "jonna",
    appearance: "soft",
    size: "md",
    overlap: "cozy",
    stack: "cutout",
    count: "4",
    showMore: true,
    moreLabel: "+3",
    showCaption: true,
    caption: "7 people editing",
  },
  render(values) {
    const appearance = str(values, "appearance", "soft") as AvatarAppearance;
    const face = str(values, "face", "jonna");
    const size = str(values, "size", "md") as AvatarSize;
    const overlap = str(values, "overlap", "cozy") as AvatarGroupOverlap;
    const stack = (str(values, "stack", "cutout") || "cutout") as AvatarGroupStack;
    const count = Math.min(
      6,
      Math.max(3, Number(str(values, "count", "4")) || 4),
    );
    // Default ON — only an explicit false turns faces off.
    const showImages = values.showImages !== false;
    const showMore = bool(values, "showMore");
    const moreLabel = str(values, "moreLabel", "+3");
    const showCaption = bool(values, "showCaption");
    const caption = str(values, "caption", "7 people editing");

    const people = AVATAR_GROUP_PEOPLE.slice(0, count).map((person) => ({
      initials: person.initials,
      name: person.name,
      src: showImages
        ? dicebearUrl({
            style: face,
            seed: person.name,
            backgroundColor: person.bg,
          })
        : undefined,
    }));

    return (
      <AvatarGroup
        people={people}
        appearance={appearance}
        size={size}
        overlap={overlap}
        stack={stack}
        moreLabel={showMore ? moreLabel : null}
        caption={showCaption ? caption : undefined}
      />
    );
  },
  toJsx(values) {
    const defaults = avatarGroupPlayground.defaults;
    const appearance = str(values, "appearance", "soft");
    const face = str(values, "face", "jonna");
    const size = str(values, "size", "md");
    const overlap = str(values, "overlap", "cozy");
    const stack = str(values, "stack", "cutout") || "cutout";
    const count = Math.min(
      6,
      Math.max(3, Number(str(values, "count", "4")) || 4),
    );
    const showImages = values.showImages !== false;
    const showMore = bool(values, "showMore");
    const moreLabel = str(values, "moreLabel", "+3");
    const showCaption = bool(values, "showCaption");
    const caption = str(values, "caption", "7 people editing");

    const peopleJsx = AVATAR_GROUP_PEOPLE.slice(0, count)
      .map((person) => {
        const src = showImages
          ? dicebearUrl({
              style: face,
              seed: person.name,
              backgroundColor: person.bg,
            })
          : undefined;
        const srcProp = src ? `\n    src: "${src}",` : "";
        return `  {\n    initials: "${person.initials}",\n    name: "${person.name.split(" ")[0]}",${srcProp}\n  }`;
      })
      .join(",\n");

    const moreProp = showMore
      ? attr("moreLabel", moreLabel, defaults)
      : ` moreLabel={null}`;
    const captionProp = showCaption
      ? attr("caption", caption, defaults)
      : "";

    return `<AvatarGroup${attr("appearance", appearance, defaults)}${attr(
      "size",
      size,
      defaults,
    )}${attr("overlap", overlap, defaults)}${attr(
      "stack",
      stack,
      defaults,
    )}${moreProp}${captionProp}
  people={[
${peopleJsx}
  ]}
/>`;
  },
};

export const avatarStatusPlayground: PlaygroundSchema = {
  id: "avatar-status-demo",
  component: "AvatarStatus",
  installName: "avatar-status",
  docsPath: "/docs/components/avatar-status",
  controls: [
    {
      kind: "boolean",
      key: "showImage",
      label: "Face",
    },
    {
      kind: "enum",
      key: "face",
      label: "Face style",
      options: DICEBEAR_STYLES.map((style) => ({
        value: style.value,
        label: style.label,
      })),
    },
    {
      kind: "enum",
      key: "status",
      label: "Status",
      options: [
        { value: "online", label: "online" },
        { value: "away", label: "away" },
        { value: "busy", label: "busy" },
        { value: "offline", label: "offline" },
      ],
    },
    {
      kind: "enum",
      key: "appearance",
      label: "Appearance",
      options: [
        "soft",
        "ring",
        "half",
        "glass",
        "solid",
        "outline",
        "squircle",
      ].map((value) => ({ value, label: value })),
    },
    {
      kind: "enum",
      key: "size",
      label: "Size",
      options: [
        { value: "sm", label: "sm" },
        { value: "md", label: "md" },
        { value: "lg", label: "lg" },
        { value: "xl", label: "xl" },
      ],
    },
    {
      kind: "string",
      key: "seed",
      label: "Seed",
      placeholder: "Any phrase…",
    },
    {
      kind: "enum",
      key: "background",
      label: "Background",
      options: DICEBEAR_BACKGROUNDS.map((bg) => ({
        value: bg.value || "none",
        label: bg.label,
      })),
    },
    {
      kind: "boolean",
      key: "pulse",
      label: "Pulse",
    },
    {
      kind: "string",
      key: "fallback",
      label: "Fallback",
      placeholder: "ON",
    },
  ],
  defaults: {
    showImage: true,
    face: "jonna",
    status: "online",
    appearance: "soft",
    size: "lg",
    seed: "Rio Vale",
    background: "c1f0c1",
    pulse: true,
    fallback: "RV",
  },
  render(values) {
    const status = str(values, "status", "online") as
      | "online"
      | "away"
      | "busy"
      | "offline";
    const appearance = str(values, "appearance", "soft") as AvatarAppearance;
    const size = str(values, "size", "lg") as AvatarSize;
    const face = str(values, "face", "jonna") || "jonna";
    const seed = str(values, "seed", "Rio Vale");
    const backgroundRaw = str(values, "background", "c1f0c1");
    const background = backgroundRaw === "none" ? "" : backgroundRaw;
    const showImage = values.showImage !== false;
    const pulse = bool(values, "pulse");
    const fallback = str(values, "fallback", "RV");
    const src = showImage
      ? dicebearUrl({
          style: face,
          seed,
          backgroundColor: background || undefined,
        })
      : undefined;

    return (
      <AvatarStatus
        status={status}
        appearance={appearance}
        size={size}
        pulse={status === "online" ? pulse : false}
        src={src}
        alt={seed}
        fallback={fallback}
      />
    );
  },
  toJsx(values) {
    const defaults = avatarStatusPlayground.defaults;
    const status = str(values, "status", "online");
    const appearance = str(values, "appearance", "soft");
    const size = str(values, "size", "lg");
    const face = str(values, "face", "jonna") || "jonna";
    const seed = str(values, "seed", "Rio Vale");
    const backgroundRaw = str(values, "background", "c1f0c1");
    const background = backgroundRaw === "none" ? "" : backgroundRaw;
    const showImage = values.showImage !== false;
    const pulse = bool(values, "pulse");
    const fallback = str(values, "fallback", "RV");
    const src = showImage
      ? dicebearUrl({
          style: face,
          seed,
          backgroundColor: background || undefined,
        })
      : undefined;
    const srcProp = src ? `\n  src="${src}"\n  alt="${seed}"` : "";
    const pulseProp =
      status === "online"
        ? attr("pulse", pulse || undefined, defaults)
        : ` pulse={false}`;

    return `<AvatarStatus${attr("status", status, defaults)}${attr(
      "appearance",
      appearance,
      defaults,
    )}${attr("size", size, defaults)}${pulseProp}${srcProp}
  fallback="${fallback}"
/>`;
  },
};

const BUTTON_ICONS = {
  sparkles: { node: <Sparkles aria-hidden />, jsx: "<Sparkles />", label: "Sparkles" },
  rocket: { node: <Rocket aria-hidden />, jsx: "<Rocket />", label: "Rocket" },
  bell: { node: <Bell aria-hidden />, jsx: "<Bell />", label: "Bell" },
  shield: { node: <Shield aria-hidden />, jsx: "<Shield />", label: "Shield" },
  zap: { node: <Zap aria-hidden />, jsx: "<Zap />", label: "Zap" },
  heart: { node: <Heart aria-hidden />, jsx: "<Heart />", label: "Heart" },
} as const;

type ButtonIconKey = keyof typeof BUTTON_ICONS;
type ButtonIconMode = "none" | "leading" | "trailing" | "only";

function buttonIconKey(values: PlaygroundValues): ButtonIconKey {
  const value = str(values, "icon", "sparkles");
  return value in BUTTON_ICONS ? (value as ButtonIconKey) : "sparkles";
}

function buttonIconMode(values: PlaygroundValues): ButtonIconMode {
  const value = str(values, "iconMode", "leading");
  if (
    value === "none" ||
    value === "leading" ||
    value === "trailing" ||
    value === "only"
  ) {
    return value;
  }
  return "leading";
}

function resolveButtonSize(
  values: PlaygroundValues,
  mode: ButtonIconMode,
): "xs" | "sm" | "md" | "lg" | "icon-xs" | "icon-sm" | "icon" | "icon-lg" {
  const raw = str(values, "size", "md");
  const textSize =
    raw === "xs" || raw === "sm" || raw === "md" || raw === "lg"
      ? raw
      : raw === "icon-xs"
        ? "xs"
        : raw === "icon-sm"
          ? "sm"
          : raw === "icon-lg"
            ? "lg"
            : "md";

  // Icon-only forces square sizes from the text size control — never expose
  // icon-* in Customize, so icon+label can't pick a square that clips text.
  if (mode === "only") {
    if (textSize === "xs") return "icon-xs";
    if (textSize === "sm") return "icon-sm";
    if (textSize === "lg") return "icon-lg";
    return "icon";
  }

  return textSize;
}

export const buttonPlayground: PlaygroundSchema = {
  id: "button-demo",
  component: "Button",
  installName: "button",
  docsPath: "/docs/components/button",
  controls: [
    {
      kind: "enum",
      key: "variant",
      label: "Variant",
      options: [
        "default",
        "secondary",
        "outline",
        "ghost",
        "soft",
        "glass",
        "accent",
        "elevated",
        "destructive",
        "link",
        "shiny",
        "status",
        "status-inset",
      ].map((value) => ({ value, label: value })),
    },
    {
      kind: "enum",
      key: "size",
      label: "Size",
      options: ["xs", "sm", "md", "lg"].map((value) => ({
        value,
        label: value,
      })),
    },
    {
      kind: "enum",
      key: "shape",
      label: "Shape",
      options: ["rounded", "pill", "square"].map((value) => ({
        value,
        label: value,
      })),
    },
    {
      kind: "enum",
      key: "iconMode",
      label: "Icon",
      options: [
        { value: "none", label: "None" },
        { value: "leading", label: "With icon (leading)" },
        { value: "trailing", label: "With icon (trailing)" },
        { value: "only", label: "Icon only" },
      ],
    },
    {
      kind: "enum",
      key: "icon",
      label: "Glyph",
      when: (values) => buttonIconMode(values) !== "none",
      options: Object.entries(BUTTON_ICONS).map(([value, icon]) => ({
        value,
        label: icon.label,
      })),
    },
    {
      kind: "enum",
      key: "shine",
      label: "Shine",
      when: (values) => str(values, "variant") === "shiny",
      options: ["rainbow", "iris", "ocean", "lime", "amber", "rose"].map(
        (value) => ({ value, label: value }),
      ),
    },
    {
      kind: "enum",
      key: "tone",
      label: "Tone",
      when: (values) => {
        const variant = str(values, "variant");
        return variant === "status" || variant === "status-inset";
      },
      options: [
        "pending",
        "progress",
        "submitted",
        "review",
        "success",
        "failed",
        "expired",
      ].map((value) => ({ value, label: value })),
    },
    { kind: "boolean", key: "loading", label: "Loading" },
    { kind: "boolean", key: "disabled", label: "Disabled" },
    { kind: "string", key: "label", label: "Label", placeholder: "Button" },
  ],
  defaults: {
    variant: "elevated",
    size: "md",
    shape: "rounded",
    iconMode: "leading",
    icon: "sparkles",
    shine: "rainbow",
    tone: "pending",
    loading: false,
    disabled: false,
    label: "Save changes",
  },
  render(values) {
    const mode = buttonIconMode(values);
    const icon = BUTTON_ICONS[buttonIconKey(values)].node;
    const label = str(values, "label", "Save changes");
    const variant = str(values, "variant", "elevated");
    const size = resolveButtonSize(values, mode);
    const shape = str(values, "shape", "rounded") as "rounded" | "pill" | "square";
    const loading = bool(values, "loading");
    const disabled = bool(values, "disabled");
    const shine =
      variant === "shiny"
        ? (str(values, "shine", "rainbow") as
            | "rainbow"
            | "iris"
            | "ocean"
            | "lime"
            | "amber"
            | "rose")
        : undefined;
    const tone =
      variant === "status" || variant === "status-inset"
        ? (str(values, "tone", "pending") as
            | "pending"
            | "progress"
            | "submitted"
            | "review"
            | "success"
            | "failed"
            | "expired")
        : undefined;

    const content =
      mode === "only" ? (
        icon
      ) : mode === "leading" ? (
        <>
          {icon}
          {label}
        </>
      ) : mode === "trailing" ? (
        <>
          {label}
          {icon}
        </>
      ) : (
        label
      );

    return (
      <Button
        variant={variant as "default"}
        size={size}
        shape={shape}
        shine={shine}
        tone={tone}
        loading={loading}
        disabled={disabled}
        aria-label={mode === "only" ? label : undefined}
      >
        {mode === "only" && loading ? null : content}
      </Button>
    );
  },
  toJsx(values) {
    const defaults = buttonPlayground.defaults;
    const mode = buttonIconMode(values);
    const iconJsx = BUTTON_ICONS[buttonIconKey(values)].jsx;
    const label = str(values, "label", "Save changes");
    const variant = str(values, "variant", "elevated");
    const size = resolveButtonSize(values, mode);
    const body =
      mode === "only"
        ? `  ${iconJsx}`
        : mode === "leading"
          ? `  ${iconJsx}\n  ${label}`
          : mode === "trailing"
            ? `  ${label}\n  ${iconJsx}`
            : `  ${label}`;
    const shineAttr =
      variant === "shiny"
        ? attr("shine", str(values, "shine"), defaults)
        : "";
    const toneAttr =
      variant === "status" || variant === "status-inset"
        ? attr("tone", str(values, "tone"), defaults)
        : "";
    const aria =
      mode === "only" ? ` aria-label=${JSON.stringify(label)}` : "";
    return `<Button${attr("variant", variant, defaults)}${attr(
      "size",
      size,
      defaults,
    )}${attr("shape", str(values, "shape"), defaults)}${shineAttr}${toneAttr}${attr(
      "loading",
      bool(values, "loading") || undefined,
    )}${attr("disabled", bool(values, "disabled") || undefined)}${aria}>
${body}
</Button>`;
  },
};

export const buttonGroupPlayground: PlaygroundSchema = {
  id: "button-group-demo",
  component: "ButtonGroup",
  installName: "button-group",
  docsPath: "/docs/components/button-group",
  controls: [
    {
      kind: "enum",
      key: "variant",
      label: "Variant",
      options: ["outline", "default", "soft", "glass", "elevated"].map(
        (value) => ({ value, label: value }),
      ),
    },
    {
      kind: "enum",
      key: "size",
      label: "Size",
      options: ["xs", "sm", "md", "lg"].map((value) => ({
        value,
        label: value,
      })),
    },
    {
      kind: "enum",
      key: "shape",
      label: "Shape",
      options: ["rounded", "pill"].map((value) => ({ value, label: value })),
    },
    {
      kind: "enum",
      key: "orientation",
      label: "Orientation",
      options: ["horizontal", "vertical"].map((value) => ({
        value,
        label: value,
      })),
    },
    {
      kind: "enum",
      key: "layout",
      label: "Layout",
      options: [
        { value: "action-addon", label: "Action + addon" },
        { value: "segmented", label: "Segmented" },
        { value: "dropdown", label: "Dropdown menu" },
        { value: "card-menu", label: "Card menu" },
      ],
    },
    {
      kind: "boolean",
      key: "separator",
      label: "Separator",
      when: (values) => {
        const layout = str(values, "layout", "action-addon");
        return layout === "action-addon" || layout === "segmented";
      },
    },
    { kind: "boolean", key: "showIcon", label: "Leading icon" },
    {
      kind: "string",
      key: "actionLabel",
      label: "Action label",
      placeholder: "Star",
    },
    {
      kind: "string",
      key: "addonLabel",
      label: "Addon label",
      placeholder: "15K",
      when: (values) => str(values, "layout", "action-addon") === "action-addon",
    },
    {
      kind: "enum",
      key: "active",
      label: "Active segment",
      when: (values) => str(values, "layout") === "segmented",
      options: [
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ],
    },
  ],
  defaults: {
    variant: "elevated",
    size: "md",
    shape: "rounded",
    orientation: "horizontal",
    layout: "dropdown",
    separator: true,
    showIcon: true,
    actionLabel: "Publish",
    addonLabel: "15K",
    active: "week",
  },
  render(values, setValue) {
    const variant = str(values, "variant", "elevated") as
      | "outline"
      | "default"
      | "soft"
      | "glass"
      | "elevated";
    const size = str(values, "size", "md") as "xs" | "sm" | "md" | "lg";
    const shape = str(values, "shape", "rounded") as "rounded" | "pill";
    const orientation = str(values, "orientation", "horizontal") as
      | "horizontal"
      | "vertical";
    const layout = str(values, "layout", "dropdown");
    const separator = bool(values, "separator");
    const showIcon = bool(values, "showIcon");
    const actionLabel = str(values, "actionLabel", "Publish");
    const addonLabel = str(values, "addonLabel", "15K");
    const active = str(values, "active", "week");

    const groupProps = {
      variant,
      size,
      shape,
      orientation,
    } as const;

    const segmentClass = (key: string) =>
      active === key
        ? "bg-accent/70 text-accent-foreground shadow-[inset_0_0_0_1px_color-mix(in_oklch,var(--border)_55%,transparent)]"
        : undefined;

    if (layout === "dropdown") {
      return (
        <ButtonGroupMenuRoot
          {...groupProps}
          aria-label={`${actionLabel} actions`}
        >
          <ButtonGroupItem>
            {showIcon ? <Sparkles aria-hidden /> : null}
            {actionLabel}
          </ButtonGroupItem>
          <ButtonGroupMenu>
            <DropdownMenuLabel>Ship options</DropdownMenuLabel>
            <DropdownMenuItem>Publish now</DropdownMenuItem>
            <DropdownMenuItem>Schedule…</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Save draft</DropdownMenuItem>
          </ButtonGroupMenu>
        </ButtonGroupMenuRoot>
      );
    }

    if (layout === "card-menu") {
      return (
        <ButtonGroupCardRoot
          {...groupProps}
          aria-label={`${actionLabel} panel`}
        >
          <ButtonGroupItem>
            {showIcon ? <Rocket aria-hidden /> : null}
            {actionLabel}
          </ButtonGroupItem>
          <ButtonGroupCardMenu
            title="Release notes"
            description="Pick a channel, then ship under the group."
          >
            <button
              type="button"
              className="flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-accent/60 active:scale-[0.99]"
            >
              <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              <span className="min-w-0">
                <span className="block text-sm font-medium">Stable</span>
                <span className="block text-xs text-muted-foreground">
                  Production-ready build
                </span>
              </span>
            </button>
            <button
              type="button"
              className="flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-accent/60 active:scale-[0.99]"
            >
              <Zap className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden />
              <span className="min-w-0">
                <span className="block text-sm font-medium">Canary</span>
                <span className="block text-xs text-muted-foreground">
                  10% traffic, auto-rollback
                </span>
              </span>
            </button>
            <div className="mt-1 border-t border-border/60 px-1 pt-2">
              <PopoverClose asChild>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  Close panel
                </Button>
              </PopoverClose>
            </div>
          </ButtonGroupCardMenu>
        </ButtonGroupCardRoot>
      );
    }

    if (layout === "segmented") {
      const segments = [
        { key: "day", label: "Day" },
        { key: "week", label: "Week" },
        { key: "month", label: "Month" },
      ] as const;
      return (
        <ButtonGroup {...groupProps} aria-label="Range">
          {segments.map((segment, index) => (
            <React.Fragment key={segment.key}>
              {separator && index > 0 ? <ButtonGroupSeparator /> : null}
              <ButtonGroupItem
                className={segmentClass(segment.key)}
                onClick={() => setValue("active", segment.key)}
              >
                {showIcon && index === 0 ? <Star aria-hidden /> : null}
                {segment.label}
              </ButtonGroupItem>
            </React.Fragment>
          ))}
        </ButtonGroup>
      );
    }

    return (
      <ButtonGroup
        {...groupProps}
        aria-label={`${actionLabel} repository`}
      >
        <ButtonGroupItem>
          {showIcon ? <Star aria-hidden /> : null}
          {actionLabel}
        </ButtonGroupItem>
        {separator ? <ButtonGroupSeparator /> : null}
        <ButtonGroupAddon>
          {showIcon ? <Github aria-hidden /> : null}
          {addonLabel}
        </ButtonGroupAddon>
      </ButtonGroup>
    );
  },
  toJsx(values) {
    const defaults = buttonGroupPlayground.defaults;
    const layout = str(values, "layout", "dropdown");
    const separator = bool(values, "separator");
    const showIcon = bool(values, "showIcon");
    const actionLabel = str(values, "actionLabel", "Publish");
    const addonLabel = str(values, "addonLabel", "15K");
    const groupAttrs = `${attr(
      "variant",
      str(values, "variant"),
      defaults,
    )}${attr("size", str(values, "size"), defaults)}${attr(
      "shape",
      str(values, "shape"),
      defaults,
    )}${attr("orientation", str(values, "orientation"), defaults)}`;

    if (layout === "dropdown") {
      return `<ButtonGroupMenuRoot${groupAttrs}>
  <ButtonGroupItem>
    ${showIcon ? "<Sparkles />\n    " : ""}${actionLabel}
  </ButtonGroupItem>
  <ButtonGroupMenu>
    <DropdownMenuItem>Publish now</DropdownMenuItem>
    <DropdownMenuItem>Schedule…</DropdownMenuItem>
  </ButtonGroupMenu>
</ButtonGroupMenuRoot>`;
    }

    if (layout === "card-menu") {
      return `<ButtonGroupCardRoot${groupAttrs}>
  <ButtonGroupItem>
    ${showIcon ? "<Rocket />\n    " : ""}${actionLabel}
  </ButtonGroupItem>
  <ButtonGroupCardMenu title="Release notes" description="Pick a channel.">
    {/* card rows */}
  </ButtonGroupCardMenu>
</ButtonGroupCardRoot>`;
    }

    if (layout === "segmented") {
      const sep = separator ? "\n  <ButtonGroupSeparator />" : "";
      return `<ButtonGroup${groupAttrs} aria-label="Range">
  <ButtonGroupItem>${showIcon ? "\n    <Star />\n    " : ""}Day</ButtonGroupItem>${sep}
  <ButtonGroupItem>Week</ButtonGroupItem>${sep}
  <ButtonGroupItem>Month</ButtonGroupItem>
</ButtonGroup>`;
    }

    return `<ButtonGroup${groupAttrs} aria-label="Range">
  <ButtonGroupItem>
    ${showIcon ? "<Star />\n    " : ""}${actionLabel}
  </ButtonGroupItem>${separator ? "\n  <ButtonGroupSeparator />" : ""}
  <ButtonGroupAddon>
    ${showIcon ? "<Github />\n    " : ""}${addonLabel}
  </ButtonGroupAddon>
</ButtonGroup>`;
  },
};

export const badgePlayground: PlaygroundSchema = {
  id: "badge-demo",
  component: "Badge",
  installName: "badge",
  docsPath: "/docs/components/badge",
  controls: [
    {
      kind: "enum",
      key: "variant",
      label: "Variant",
      options: [
        "default",
        "secondary",
        "outline",
        "success",
        "warning",
        "info",
        "destructive",
      ].map((value) => ({ value, label: value })),
    },
    {
      kind: "enum",
      key: "appearance",
      label: "Appearance",
      options: ["solid", "soft", "outline", "glass", "accent"].map((value) => ({
        value,
        label: value,
      })),
    },
    {
      kind: "enum",
      key: "size",
      label: "Size",
      options: [
        { value: "sm", label: "sm" },
        { value: "md", label: "md" },
        { value: "lg", label: "lg" },
      ],
    },
    {
      kind: "enum",
      key: "shape",
      label: "Shape",
      options: [
        { value: "rounded", label: "rounded" },
        { value: "pill", label: "pill" },
      ],
    },
    { kind: "boolean", key: "dot", label: "Dot" },
    { kind: "string", key: "label", label: "Label", placeholder: "Badge" },
  ],
  defaults: {
    variant: "success",
    appearance: "soft",
    size: "md",
    shape: "pill",
    dot: true,
    label: "Live",
  },
  render(values) {
    return (
      <Badge
        variant={str(values, "variant", "success") as "success"}
        appearance={str(values, "appearance", "soft") as "soft"}
        size={str(values, "size", "md") as "md"}
        shape={str(values, "shape", "pill") as "pill"}
        dot={bool(values, "dot")}
      >
        {str(values, "label", "Live")}
      </Badge>
    );
  },
  toJsx(values) {
    const defaults = badgePlayground.defaults;
    return `<Badge${attr("variant", str(values, "variant"), defaults)}${attr(
      "appearance",
      str(values, "appearance"),
      defaults,
    )}${attr("size", str(values, "size"), defaults)}${attr(
      "shape",
      str(values, "shape"),
      defaults,
    )}${attr("dot", bool(values, "dot") || undefined)}>
  ${str(values, "label", "Live")}
</Badge>`;
  },
};

export const alertPlayground: PlaygroundSchema = {
  id: "alert-demo",
  component: "Alert",
  installName: "alert",
  docsPath: "/docs/components/alert",
  controls: [
    {
      kind: "enum",
      key: "variant",
      label: "Variant",
      options: ["default", "success", "warning", "info", "destructive"].map(
        (value) => ({
          value,
          label: value,
        }),
      ),
    },
    {
      kind: "enum",
      key: "appearance",
      label: "Appearance",
      options: ["soft", "solid", "outline", "glass", "accent"].map((value) => ({
        value,
        label: value,
      })),
    },
    {
      kind: "enum",
      key: "icon",
      label: "Icon",
      options: [
        { value: "none", label: "None" },
        { value: "default", label: "Default (semantic)" },
        ...Object.entries(ALERT_CUSTOM_ICONS).map(([value, meta]) => ({
          value,
          label: `Custom · ${meta.label}`,
        })),
      ],
    },
    { kind: "string", key: "title", label: "Title", placeholder: "Title" },
    {
      kind: "string",
      key: "description",
      label: "Description",
      placeholder: "Description",
    },
  ],
  defaults: {
    variant: "info",
    appearance: "soft",
    icon: "sparkles",
    title: "Custom icon",
    description: "Pass any Lucide icon into AlertIcon as children.",
  },
  render(values) {
    const icon = alertIconChoice(values);
    const custom =
      icon !== "none" && icon !== "default"
        ? ALERT_CUSTOM_ICONS[icon]
        : null;

    return (
      <Alert
        variant={str(values, "variant", "default") as "default"}
        appearance={str(values, "appearance", "soft") as "soft"}
        className="w-full max-w-md"
      >
        {icon === "default" ? <AlertIcon /> : null}
        {custom ? <AlertIcon>{custom.node}</AlertIcon> : null}
        <AlertTitle>{str(values, "title", "Heads up")}</AlertTitle>
        <AlertDescription>
          {str(
            values,
            "description",
            "Deploys pause during the maintenance window.",
          )}
        </AlertDescription>
      </Alert>
    );
  },
  toJsx(values) {
    const defaults = alertPlayground.defaults;
    const icon = alertIconChoice(values);
    const custom =
      icon !== "none" && icon !== "default"
        ? ALERT_CUSTOM_ICONS[icon]
        : null;
    const iconLine =
      icon === "default"
        ? "  <AlertIcon />\n"
        : custom
          ? `  <AlertIcon>\n    ${custom.jsx}\n  </AlertIcon>\n`
          : "";

    return `<Alert${attr("variant", str(values, "variant"), defaults)}${attr(
      "appearance",
      str(values, "appearance"),
      defaults,
    )}>
${iconLine}  <AlertTitle>${str(values, "title")}</AlertTitle>
  <AlertDescription>${str(values, "description")}</AlertDescription>
</Alert>`;
  },
};

const ACCORDION_DEMO_ITEMS = [
  {
    value: "schema",
    title: "Schema",
    body: "Browse tables and columns. Live save runs migrations through Jord.",
  },
  {
    value: "jobs",
    title: "Jobs",
    body: "Schedule cron jobs and inspect last / next / failure.",
  },
  {
    value: "apis",
    title: "APIs",
    body: "Generated CRUD and custom function endpoints.",
  },
] as const;

export const accordionPlayground: PlaygroundSchema = {
  id: "accordion-demo",
  component: "Accordion",
  installName: "accordion",
  docsPath: "/docs/components/accordion",
  controls: [
    {
      kind: "enum",
      key: "variant",
      label: "Variant",
      options: [
        "default",
        "outline",
        "soft",
        "separated",
        "ghost",
        "elevated",
      ].map((value) => ({ value, label: value })),
    },
    {
      kind: "enum",
      key: "type",
      label: "Type",
      options: [
        { value: "single", label: "single" },
        { value: "multiple", label: "multiple" },
      ],
    },
    { kind: "boolean", key: "collapsible", label: "Collapsible" },
  ],
  defaults: {
    variant: "default",
    type: "single",
    collapsible: true,
  },
  render(values) {
    const variant = str(values, "variant", "default") as AccordionVariant;
    const type = str(values, "type", "single") as "single" | "multiple";
    const collapsible = bool(values, "collapsible");
    return (
      <Accordion
        type={type}
        collapsible={collapsible}
        variant={variant}
        defaultValue={type === "multiple" ? ["schema"] : "schema"}
        className="w-full max-w-md"
      >
        {ACCORDION_DEMO_ITEMS.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.title}</AccordionTrigger>
            <AccordionContent>{item.body}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    );
  },
  toJsx(values) {
    const defaults = accordionPlayground.defaults;
    return `<Accordion${attr("type", str(values, "type"), defaults)}${attr(
      "variant",
      str(values, "variant"),
      defaults,
    )}${bool(values, "collapsible") ? "" : " collapsible={false}"} defaultValue="schema">
  <AccordionItem value="schema">
    <AccordionTrigger>Schema</AccordionTrigger>
    <AccordionContent>…</AccordionContent>
  </AccordionItem>
</Accordion>`;
  },
};

export const switchPlayground: PlaygroundSchema = {
  id: "switch-demo",
  component: "Switch",
  installName: "switch",
  docsPath: "/docs/components/switch",
  controls: [
    {
      kind: "enum",
      key: "size",
      label: "Size",
      options: ["sm", "md", "lg"].map((value) => ({ value, label: value })),
    },
    {
      kind: "enum",
      key: "tone",
      label: "Tone",
      options: ["primary", "success", "warning", "info", "destructive"].map((value) => ({
        value,
        label: value,
      })),
    },
    { kind: "boolean", key: "checked", label: "Checked" },
    { kind: "boolean", key: "disabled", label: "Disabled" },
  ],
  defaults: {
    size: "md",
    tone: "primary",
    checked: true,
    disabled: false,
  },
  render(values, setValue) {
    return (
      <Switch
        size={str(values, "size", "md") as "md"}
        tone={str(values, "tone", "primary") as "primary"}
        checked={bool(values, "checked")}
        disabled={bool(values, "disabled")}
        onCheckedChange={(checked) => setValue("checked", checked)}
        aria-label="Playground switch"
      />
    );
  },
  toJsx(values) {
    const defaults = switchPlayground.defaults;
    return `<Switch${attr("size", str(values, "size"), defaults)}${attr("tone", str(values, "tone"), defaults)}${attr("checked", bool(values, "checked"))}${attr("disabled", bool(values, "disabled") || undefined)} aria-label="Notifications" />`;
  },
};

export const cardPlayground: PlaygroundSchema = {
  id: "card-demo",
  component: "Card",
  installName: "card",
  docsPath: "/docs/components/card",
  controls: [
    {
      kind: "enum",
      key: "variant",
      label: "Variant",
      options: [
        "default",
        "soft",
        "outline",
        "glass",
        "elevated",
        "ghost",
        "accent",
      ].map((value) => ({ value, label: value })),
    },
    {
      kind: "enum",
      key: "size",
      label: "Size",
      options: ["sm", "md", "lg"].map((value) => ({ value, label: value })),
    },
    { kind: "boolean", key: "interactive", label: "Interactive" },
    { kind: "boolean", key: "showField", label: "Show field" },
    { kind: "boolean", key: "showFooter", label: "Show footer" },
    {
      kind: "boolean",
      key: "showCancel",
      label: "Show cancel",
      when: (values) => bool(values, "showFooter"),
    },
    { kind: "string", key: "title", label: "Title", placeholder: "Title" },
    {
      kind: "string",
      key: "description",
      label: "Description",
      placeholder: "Description",
    },
    {
      kind: "string",
      key: "label",
      label: "Field label",
      placeholder: "Name",
      when: (values) => bool(values, "showField"),
    },
    {
      kind: "string",
      key: "placeholder",
      label: "Placeholder",
      placeholder: "apolyx-docs",
      when: (values) => bool(values, "showField"),
    },
    {
      kind: "string",
      key: "primary",
      label: "Primary action",
      placeholder: "Create",
      when: (values) => bool(values, "showFooter"),
    },
  ],
  defaults: {
    variant: "elevated",
    size: "md",
    interactive: false,
    showField: true,
    showFooter: true,
    showCancel: true,
    title: "Create project",
    description: "Deploy a new project in one click.",
    label: "Name",
    placeholder: "apolyx-docs",
    primary: "Create",
  },
  render(values) {
    const variant = str(values, "variant", "elevated") as
      | "default"
      | "soft"
      | "outline"
      | "glass"
      | "elevated"
      | "ghost"
      | "accent";
    const size = str(values, "size", "md") as "sm" | "md" | "lg";
    return (
      <Card
        className="w-full max-w-sm"
        variant={variant}
        size={size}
        interactive={bool(values, "interactive")}
      >
        <CardHeader>
          <CardTitle>{str(values, "title", "Create project")}</CardTitle>
          <CardDescription>
            {str(values, "description", "Deploy a new project in one click.")}
          </CardDescription>
        </CardHeader>
        {bool(values, "showField") ? (
          <CardContent className="space-y-2">
            <Label htmlFor="pg-card-project">
              {str(values, "label", "Name")}
            </Label>
            <Input
              id="pg-card-project"
              placeholder={str(values, "placeholder", "apolyx-docs")}
            />
          </CardContent>
        ) : (
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Grouped content lives here — metrics, copy, or controls.
            </p>
          </CardContent>
        )}
        {bool(values, "showFooter") ? (
          <CardFooter className="justify-end gap-2">
            {bool(values, "showCancel") ? (
              <Button variant="ghost">Cancel</Button>
            ) : null}
            <Button>{str(values, "primary", "Create")}</Button>
          </CardFooter>
        ) : null}
      </Card>
    );
  },
  toJsx(values) {
    const defaults = cardPlayground.defaults;
    const cancel =
      bool(values, "showFooter") && bool(values, "showCancel")
        ? `    <Button variant="ghost">Cancel</Button>\n`
        : "";
    const field = bool(values, "showField")
      ? `  <CardContent className="space-y-2">
    <Label htmlFor="card-project">${str(values, "label")}</Label>
    <Input id="card-project" placeholder=${JSON.stringify(str(values, "placeholder"))} />
  </CardContent>`
      : `  <CardContent>
    <p className="text-sm text-muted-foreground">Grouped content…</p>
  </CardContent>`;
    const footer = bool(values, "showFooter")
      ? `  <CardFooter className="justify-end gap-2">
${cancel}    <Button>${str(values, "primary")}</Button>
  </CardFooter>`
      : "";
    return `<Card className="w-full max-w-sm"${attr(
      "variant",
      str(values, "variant"),
      defaults,
    )}${attr("size", str(values, "size"), defaults)}${attr(
      "interactive",
      bool(values, "interactive") || undefined,
    )}>
  <CardHeader>
    <CardTitle>${str(values, "title")}</CardTitle>
    <CardDescription>${str(values, "description")}</CardDescription>
  </CardHeader>
${field}
${footer}
</Card>`;
  },
};

export const inputPlayground: PlaygroundSchema = {
  id: "input-demo",
  component: "Input",
  installName: "input",
  docsPath: "/docs/components/input",
  controls: [
    {
      kind: "enum",
      key: "variant",
      label: "Variant",
      options: ["outline", "filled", "underline", "ghost"].map((value) => ({ value, label: value })),
    },
    {
      kind: "enum",
      key: "size",
      label: "Size",
      options: ["sm", "md", "lg"].map((value) => ({ value, label: value })),
    },
    {
      kind: "enum",
      key: "shape",
      label: "Shape",
      options: ["default", "pill"].map((value) => ({ value, label: value })),
    },
    { kind: "string", key: "placeholder", label: "Placeholder", placeholder: "Email" },
    { kind: "boolean", key: "disabled", label: "Disabled" },
  ],
  defaults: {
    variant: "outline",
    size: "md",
    shape: "default",
    placeholder: "you@apolyx.dev",
    disabled: false,
  },
  render(values) {
    return (
      <Input
        className="max-w-sm"
        variant={str(values, "variant", "outline") as "outline"}
        size={str(values, "size", "md") as "md"}
        shape={str(values, "shape", "default") as "default"}
        placeholder={str(values, "placeholder")}
        disabled={bool(values, "disabled")}
      />
    );
  },
  toJsx(values) {
    const defaults = inputPlayground.defaults;
    return `<Input${attr("variant", str(values, "variant"), defaults)}${attr("size", str(values, "size"), defaults)}${attr("shape", str(values, "shape"), defaults)} placeholder=${JSON.stringify(str(values, "placeholder"))}${attr("disabled", bool(values, "disabled") || undefined)} />`;
  },
};

export const progressPlayground: PlaygroundSchema = {
  id: "progress-demo",
  component: "Progress",
  installName: "progress",
  docsPath: "/docs/components/progress",
  controls: [
    {
      kind: "enum",
      key: "mode",
      label: "Mode",
      options: [
        { value: "determinate", label: "determinate" },
        { value: "indeterminate", label: "indeterminate" },
      ],
    },
    { kind: "string", key: "value", label: "Value (0–100)", placeholder: "64" },
  ],
  defaults: { mode: "determinate", value: "64" },
  render(values) {
    const indeterminate = str(values, "mode") === "indeterminate";
    const raw = Number(str(values, "value", "64"));
    const value = Number.isFinite(raw) ? Math.min(100, Math.max(0, raw)) : 0;
    return (
      <Progress
        className="w-full max-w-sm"
        value={indeterminate ? undefined : value}
        aria-label="Progress"
      />
    );
  },
  toJsx(values) {
    if (str(values, "mode") === "indeterminate") {
      return `<Progress className="w-full max-w-sm" aria-label="Progress" />`;
    }
    return `<Progress className="w-full max-w-sm" value={${Number(str(values, "value", "64")) || 0}} aria-label="Progress" />`;
  },
};

export const separatorPlayground: PlaygroundSchema = {
  id: "separator-demo",
  component: "Separator",
  installName: "separator",
  docsPath: "/docs/components/separator",
  controls: [
    {
      kind: "enum",
      key: "orientation",
      label: "Orientation",
      options: ["horizontal", "vertical"].map((value) => ({ value, label: value })),
    },
  ],
  defaults: { orientation: "horizontal" },
  render(values) {
    const vertical = str(values, "orientation") === "vertical";
    return (
      <div className={cnSep(vertical)}>
        <span className="text-sm text-muted-foreground">{vertical ? "A" : "Above"}</span>
        <Separator
          orientation={str(values, "orientation", "horizontal") as "horizontal"}
          className={vertical ? "h-10 self-center" : undefined}
        />
        <span className="text-sm text-muted-foreground">{vertical ? "B" : "Below"}</span>
      </div>
    );
  },
  toJsx(values) {
    return `<Separator${attr("orientation", str(values, "orientation"), separatorPlayground.defaults)} />`;
  },
};

function cnSep(vertical: boolean) {
  return vertical
    ? "flex h-16 items-center gap-3"
    : "flex w-full max-w-sm flex-col gap-3";
}

export const spinnerPlayground: PlaygroundSchema = {
  id: "spinner-demo",
  component: "Spinner",
  installName: "spinner",
  docsPath: "/docs/components/spinner",
  controls: [
    { kind: "string", key: "label", label: "Label", placeholder: "Loading" },
  ],
  defaults: { label: "Loading" },
  render(values) {
    return <Spinner label={str(values, "label", "Loading")} />;
  },
  toJsx(values) {
    const label = str(values, "label", "Loading");
    return label === "Loading"
      ? `<Spinner />`
      : `<Spinner label=${JSON.stringify(label)} />`;
  },
};

export const skeletonPlayground: PlaygroundSchema = {
  id: "skeleton-demo",
  component: "Skeleton",
  installName: "skeleton",
  docsPath: "/docs/components/skeleton",
  controls: [
    {
      kind: "enum",
      key: "shape",
      label: "Shape",
      options: [
        { value: "line", label: "line" },
        { value: "avatar", label: "avatar" },
        { value: "block", label: "block" },
      ],
    },
  ],
  defaults: { shape: "line" },
  render(values) {
    const shape = str(values, "shape", "line");
    if (shape === "avatar") return <Skeleton className="size-12 rounded-full" />;
    if (shape === "block") return <Skeleton className="h-24 w-full max-w-sm rounded-xl" />;
    return (
      <div className="grid w-full max-w-sm gap-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    );
  },
  toJsx(values) {
    const shape = str(values, "shape", "line");
    if (shape === "avatar") return `<Skeleton className="size-12 rounded-full" />`;
    if (shape === "block") return `<Skeleton className="h-24 w-full rounded-xl" />`;
    return `<Skeleton className="h-4 w-full" />`;
  },
};

export const checkboxPlayground: PlaygroundSchema = {
  id: "checkbox-demo",
  component: "Checkbox",
  installName: "checkbox",
  docsPath: "/docs/components/checkbox",
  controls: [
    { kind: "boolean", key: "checked", label: "Checked" },
    { kind: "boolean", key: "disabled", label: "Disabled" },
    { kind: "string", key: "label", label: "Label", placeholder: "Accept terms" },
  ],
  defaults: { checked: true, disabled: false, label: "Accept terms" },
  render(values, setValue) {
    return (
      <label className="flex items-center gap-2 text-sm">
        <Checkbox
          checked={bool(values, "checked")}
          disabled={bool(values, "disabled")}
          onCheckedChange={(checked) => setValue("checked", checked === true)}
        />
        {str(values, "label", "Accept terms")}
      </label>
    );
  },
  toJsx(values) {
    return `<label className="flex items-center gap-2 text-sm">
  <Checkbox${attr("checked", bool(values, "checked"))}${attr("disabled", bool(values, "disabled") || undefined)} />
  ${str(values, "label", "Accept terms")}
</label>`;
  },
};

export const stampPlayground: PlaygroundSchema = {
  id: "stamp-demo",
  component: "Stamp",
  installName: "stamp",
  docsPath: "/docs/components/stamp",
  controls: [
    {
      kind: "enum",
      key: "shape",
      label: "Shape",
      options: [
        { value: "circle", label: "circle" },
        { value: "square", label: "square" },
      ],
    },
    {
      kind: "enum",
      key: "variant",
      label: "Variant",
      options: [
        { value: "sale", label: "sale" },
        { value: "success", label: "success" },
        { value: "warning", label: "warning" },
        { value: "muted", label: "muted" },
        { value: "outline", label: "outline" },
      ],
    },
    { kind: "string", key: "label", label: "Center label", placeholder: "Sale" },
    { kind: "boolean", key: "showOrbit", label: "Orbit text" },
    {
      kind: "string",
      key: "orbit",
      label: "Orbit text",
      placeholder: "Save now on sale",
    },
    { kind: "boolean", key: "ring", label: "Tick ring" },
    {
      kind: "enum",
      key: "duration",
      label: "Orbit speed",
      options: [
        { value: "18", label: "fast" },
        { value: "28", label: "medium" },
        { value: "48", label: "slow" },
      ],
    },
  ],
  defaults: {
    shape: "circle",
    variant: "sale",
    label: "Sale",
    showOrbit: true,
    orbit: "Save now on sale",
    ring: true,
    duration: "28",
  },
  render(values) {
    const showOrbit = bool(values, "showOrbit");
    const duration = Number(str(values, "duration", "28")) || 28;
    return (
      <Stamp
        shape={str(values, "shape", "circle") as "circle" | "square"}
        variant={
          str(values, "variant", "sale") as
            | "sale"
            | "success"
            | "warning"
            | "muted"
            | "outline"
        }
        orbit={showOrbit ? str(values, "orbit", "Save now on sale") : false}
        ring={bool(values, "ring")}
        duration={duration}
      >
        {str(values, "label", "Sale")}
      </Stamp>
    );
  },
  toJsx(values) {
    const shape = str(values, "shape", "circle");
    const variant = str(values, "variant", "sale");
    const label = str(values, "label", "Sale");
    const showOrbit = bool(values, "showOrbit");
    const orbit = str(values, "orbit", "Save now on sale");
    const ring = bool(values, "ring");
    const duration = str(values, "duration", "28");
    const parts = [
      shape !== "circle" ? ` shape=${JSON.stringify(shape)}` : "",
      variant !== "sale" ? ` variant=${JSON.stringify(variant)}` : "",
      showOrbit
        ? orbit !== "Save now on sale"
          ? ` orbit=${JSON.stringify(orbit)}`
          : ""
        : " orbit={false}",
      ring ? "" : " ring={false}",
      duration !== "28" ? ` duration={${duration}}` : "",
    ].join("");
    return `<Stamp${parts}>${label}</Stamp>`;
  },
};

const DIFF_DEMO = [
  { type: "context" as const, text: "export function greet(name: string) {", oldNo: 1, newNo: 1 },
  { type: "remove" as const, text: '  return "Hi " + name;', oldNo: 2 },
  { type: "add" as const, text: "  return `Hello, ${name}!`;", newNo: 2 },
  { type: "context" as const, text: "}", oldNo: 3, newNo: 3 },
];

function ToastPlaygroundLive({ values }: { values: PlaygroundValues }) {
  const position = str(values, "position", "bottom-right") as ToastPosition;
  const stack = str(values, "stack", "expanded") as ToastStackMode;
  const animation = str(values, "animation", "default") as ToastAnimation;
  const appearance = str(values, "appearance", "default") as ToastAppearance;
  const persist = bool(values, "persist");
  const closable = bool(values, "closable");
  const progress = bool(values, "progress");
  const showIcon = bool(values, "showIcon");
  const showIndicator = bool(values, "showIndicator");
  const expandable = bool(values, "expandable");
  const durationRaw = Number(str(values, "duration", "4000"));
  const duration =
    Number.isFinite(durationRaw) && durationRaw > 0 ? durationRaw : 4000;

  React.useEffect(() => {
    toast.configure({
      position,
      stack,
      animation,
      appearance,
      persist,
      closable,
      progress: persist ? false : progress,
      showIcon,
      showIndicator,
      expandable,
      duration,
    });
  }, [
    position,
    stack,
    animation,
    appearance,
    persist,
    closable,
    progress,
    showIcon,
    showIndicator,
    expandable,
    duration,
  ]);

  return (
    <div className="flex min-h-44 w-full flex-1 flex-wrap content-center items-center justify-center gap-2 self-stretch">
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          toast.success("Saved", {
            description: "Playground toast",
            content: expandable ? (
              <p className="text-xs">Extra expandable detail.</p>
            ) : undefined,
          })
        }
      >
        Success
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => toast.error("Failed", { description: "Try again" })}
      >
        Error
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          toast.promise(new Promise((r) => setTimeout(r, 1400)), {
            loading: "Publishing…",
            success: "Published",
            error: "Publish failed",
          })
        }
      >
        Promise
      </Button>
      <Button variant="ghost" size="sm" onClick={() => toast.dismiss()}>
        Dismiss
      </Button>
    </div>
  );
}

export const dialogPlayground: PlaygroundSchema = {
  id: "dialog-demo",
  component: "Dialog",
  installName: "dialog",
  docsPath: "/docs/components/dialog",
  controls: [
    {
      kind: "enum",
      key: "variant",
      label: "Variant",
      options: ["default", "soft", "outline", "glass", "elevated", "accent"].map(
        (value) => ({ value, label: value }),
      ),
    },
    {
      kind: "enum",
      key: "size",
      label: "Size",
      options: ["sm", "md", "lg", "xl", "full"].map((value) => ({
        value,
        label: value,
      })),
    },
    {
      kind: "enum",
      key: "animation",
      label: "Animation",
      options: ["pop", "fade", "zoom", "slide"].map((value) => ({
        value,
        label: value,
      })),
    },
    {
      kind: "enum",
      key: "overlay",
      label: "Overlay",
      options: ["dim", "soft", "strong", "clear"].map((value) => ({
        value,
        label: value,
      })),
    },
    { kind: "boolean", key: "blur", label: "Backdrop blur" },
    { kind: "boolean", key: "showClose", label: "Show close" },
    { kind: "boolean", key: "alert", label: "Alert mode" },
    { kind: "string", key: "title", label: "Title", placeholder: "Title" },
    {
      kind: "string",
      key: "description",
      label: "Description",
      placeholder: "Description",
    },
  ],
  defaults: {
    variant: "elevated",
    size: "md",
    animation: "pop",
    overlay: "dim",
    blur: true,
    showClose: true,
    alert: false,
    title: "Edit profile",
    description: "Changes are saved when you press Save.",
  },
  render(values) {
    const variant = str(values, "variant", "elevated") as DialogVariant;
    const size = str(values, "size", "md") as DialogSize;
    const animation = str(values, "animation", "pop") as DialogAnimation;
    const overlay = str(values, "overlay", "dim") as DialogOverlay;
    const blur = bool(values, "blur");
    const showClose = bool(values, "showClose");
    const alert = bool(values, "alert");
    const title = str(values, "title", "Edit profile");
    const description = str(
      values,
      "description",
      "Changes are saved when you press Save.",
    );

    return (
      <Dialog alert={alert}>
        <DialogTrigger asChild>
          <Button variant="outline">Open dialog</Button>
        </DialogTrigger>
        <DialogContent
          variant={variant}
          size={size}
          animation={animation}
          overlay={overlay}
          blur={blur}
          showClose={showClose}
        >
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="pg-dlg-name">Name</Label>
            <Input id="pg-dlg-name" defaultValue="Ada Lovelace" />
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancel</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button>Save</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  },
  toJsx(values) {
    const defaults = dialogPlayground.defaults;
    const alertAttr = bool(values, "alert") ? " alert" : "";
    return `<Dialog${alertAttr}>
  <DialogTrigger asChild>
    <Button variant="outline">Open dialog</Button>
  </DialogTrigger>
  <DialogContent${attr("variant", str(values, "variant"), defaults)}${attr(
    "size",
    str(values, "size"),
    defaults,
  )}${attr("animation", str(values, "animation"), defaults)}${attr(
    "overlay",
    str(values, "overlay"),
    defaults,
  )}${attr("blur", bool(values, "blur") || undefined)}${attr(
    "showClose",
    bool(values, "showClose") || undefined,
  )}>
    <DialogHeader>
      <DialogTitle>${str(values, "title")}</DialogTitle>
      <DialogDescription>${str(values, "description")}</DialogDescription>
    </DialogHeader>
    …
    <DialogFooter>
      <DialogClose asChild><Button variant="ghost">Cancel</Button></DialogClose>
      <DialogClose asChild><Button>Save</Button></DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`;
  },
};

const dropdownMenuLayoutLabels: Record<string, string> = {
  account: "Account",
  toolbar: "Actions",
  context: "Open menu",
  compact: "More",
  card: "Workspace",
  custom: "Compose",
};

export const dropdownMenuPlayground: PlaygroundSchema = {
  id: "dropdown-menu-demo",
  component: "DropdownMenu",
  installName: "dropdown-menu",
  docsPath: "/docs/components/dropdown-menu",
  controls: [
    {
      kind: "enum",
      key: "layout",
      label: "Layout",
      options: [
        { value: "account", label: "account" },
        { value: "toolbar", label: "toolbar" },
        { value: "context", label: "context" },
        { value: "compact", label: "compact" },
        { value: "card", label: "card" },
        { value: "custom", label: "custom" },
      ],
    },
    {
      kind: "enum",
      key: "variant",
      label: "Variant",
      options: ["default", "soft", "outline", "glass", "elevated", "accent"].map(
        (value) => ({ value, label: value }),
      ),
    },
    {
      kind: "enum",
      key: "size",
      label: "Size",
      options: ["sm", "md", "lg"].map((value) => ({ value, label: value })),
    },
    {
      kind: "enum",
      key: "motion",
      label: "Motion",
      options: ["settle", "expand", "fade", "slide", "zoom"].map((value) => ({
        value,
        label: value,
      })),
    },
    {
      kind: "enum",
      key: "side",
      label: "Side",
      options: ["top", "right", "bottom", "left"].map((value) => ({
        value,
        label: value,
      })),
    },
    {
      kind: "enum",
      key: "align",
      label: "Align",
      options: ["start", "center", "end"].map((value) => ({
        value,
        label: value,
      })),
    },
  ],
  defaults: {
    layout: "account",
    variant: "elevated",
    size: "md",
    motion: "expand",
    side: "bottom",
    align: "start",
  },
  render(values) {
    const layout = str(values, "layout", "account");
    const variant = str(values, "variant", "elevated") as DropdownMenuVariant;
    const size = str(values, "size", "md") as DropdownMenuSize;
    const motion = str(values, "motion", "expand") as DropdownMenuMotion;
    const side = str(values, "side", "bottom") as
      | "top"
      | "right"
      | "bottom"
      | "left";
    const align = str(values, "align", "start") as "start" | "center" | "end";

    return (
      <DropdownMenuPlaygroundPreview
        layout={layout}
        triggerLabel={dropdownMenuLayoutLabels[layout] ?? "Account"}
        variant={variant}
        size={size}
        motion={motion}
        side={side}
        align={align}
      />
    );
  },
  toJsx(values) {
    const defaults = dropdownMenuPlayground.defaults;
    const layout = str(values, "layout", "account");
    const label = dropdownMenuLayoutLabels[layout] ?? "Account";
    const wide =
      layout === "card" || layout === "custom"
        ? ' className="min-w-72 overflow-hidden p-0"'
        : "";
    return `<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">${label}</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent${attr("variant", str(values, "variant"), defaults)}${attr(
    "size",
    str(values, "size"),
    defaults,
  )}${attr("motion", str(values, "motion"), defaults)}${attr(
    "side",
    str(values, "side"),
    defaults,
  )}${attr("align", str(values, "align"), defaults)}${wide}>
    ${
      layout === "card"
        ? "{/* Avatar header + descriptive card rows */}"
        : layout === "custom"
          ? "{/* Mixed kit parts: Avatar, Badge, Progress, items */}"
          : "…"
    }
  </DropdownMenuContent>
</DropdownMenu>`;
  },
};

function DropdownMenuPlaygroundPreview({
  layout,
  triggerLabel,
  variant,
  size,
  motion,
  side,
  align,
}: {
  layout: string;
  triggerLabel: string;
  variant: DropdownMenuVariant;
  size: DropdownMenuSize;
  motion: DropdownMenuMotion;
  side: "top" | "right" | "bottom" | "left";
  align: "start" | "center" | "end";
}) {
  const [statusBar, setStatusBar] = React.useState(true);
  const [density, setDensity] = React.useState("comfortable");
  const [digest, setDigest] = React.useState(true);
  const widePanel = layout === "card" || layout === "custom";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size={size === "sm" ? "sm" : size === "lg" ? "lg" : "md"}
        >
          {triggerLabel}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        variant={variant}
        size={size}
        motion={motion}
        side={side}
        align={align}
        className={widePanel ? "min-w-72 overflow-hidden p-0" : undefined}
      >
        {layout === "toolbar" ? (
          <>
            <DropdownMenuLabel>Ship</DropdownMenuLabel>
            <DropdownMenuItem>
              <Rocket /> Publish now
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Sparkles /> Schedule…
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Save draft</DropdownMenuItem>
          </>
        ) : layout === "context" ? (
          <>
            <DropdownMenuItem>
              <Star /> Star
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Zap /> Duplicate
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">
              Delete
            </DropdownMenuItem>
          </>
        ) : layout === "compact" ? (
          <>
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem>Rename</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Archive</DropdownMenuItem>
          </>
        ) : layout === "card" ? (
          <>
            <div className="flex items-center gap-3 border-b border-border/60 bg-muted/25 px-3 py-3">
              <Avatar size="md" appearance="ring">
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold tracking-tight">
                  Ada Lovelace
                </div>
                <p className="truncate text-xs text-muted-foreground">
                  ada@analytical.engine
                </p>
              </div>
              <Badge appearance="soft" size="sm">
                Pro
              </Badge>
            </div>
            <div className="p-1.5">
              <DropdownMenuItem className="items-start gap-3 py-2.5">
                <Rocket className="mt-0.5 size-4 shrink-0 text-primary" />
                <span className="min-w-0">
                  <span className="block font-medium">Deploy workspace</span>
                  <span className="block text-xs font-normal text-muted-foreground">
                    Ship the latest preview to production
                  </span>
                </span>
              </DropdownMenuItem>
              <DropdownMenuItem className="items-start gap-3 py-2.5">
                <Sparkles className="mt-0.5 size-4 shrink-0 text-warning" />
                <span className="min-w-0">
                  <span className="block font-medium">Invite collaborators</span>
                  <span className="block text-xs font-normal text-muted-foreground">
                    Share edit access with your team
                  </span>
                </span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Shield /> Security settings
              </DropdownMenuItem>
              <DropdownMenuItem>Billing & plans</DropdownMenuItem>
            </div>
          </>
        ) : layout === "custom" ? (
          <>
            <div className="space-y-3 border-b border-border/60 bg-muted/20 px-3 py-3">
              <div className="flex items-center gap-3">
                <Avatar size="sm" appearance="soft">
                  <AvatarFallback>JX</AvatarFallback>
                  <AvatarBadge tone="success" />
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium">Nightly build</div>
                  <p className="text-xs text-muted-foreground">Queue healthy</p>
                </div>
                <Badge variant="outline" size="sm">
                  v2.4
                </Badge>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>Coverage</span>
                  <span>78%</span>
                </div>
                <Progress value={78} className="h-1.5" aria-label="Coverage" />
              </div>
              <div className="flex flex-wrap gap-1.5">
                <Badge appearance="soft" size="sm">
                  React
                </Badge>
                <Badge appearance="soft" size="sm">
                  Motion
                </Badge>
                <Badge appearance="soft" size="sm">
                  A11y
                </Badge>
              </div>
            </div>
            <div className="p-1.5">
              <DropdownMenuCheckboxItem
                checked={digest}
                onCheckedChange={setDigest}
              >
                Email digest
              </DropdownMenuCheckboxItem>
              <DropdownMenuItem>
                <Bell /> Notification rules
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Zap /> Run custom hook
              </DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">
                Tear down sandbox
              </DropdownMenuItem>
            </div>
          </>
        ) : (
          <>
            <DropdownMenuLabel>My account</DropdownMenuLabel>
            <DropdownMenuItem>
              Profile <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              Settings <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem disabled>Billing</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem
              checked={statusBar}
              onCheckedChange={setStatusBar}
            >
              Show status bar
            </DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel inset>Density</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={density} onValueChange={setDensity}>
              <DropdownMenuRadioItem value="compact">
                Compact
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="comfortable">
                Comfortable
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Log out</DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export const toastPlayground: PlaygroundSchema = {
  id: "toast-demo",
  component: "Toaster",
  installName: "toast",
  docsPath: "/docs/components/toast",
  controls: [
    {
      kind: "enum",
      key: "position",
      label: "Position",
      options: [
        "top-left",
        "top-center",
        "top-right",
        "bottom-left",
        "bottom-center",
        "bottom-right",
      ].map((value) => ({ value, label: value })),
    },
    {
      kind: "enum",
      key: "stack",
      label: "Stack",
      options: [
        { value: "expanded", label: "expanded" },
        { value: "collapsed", label: "collapsed" },
      ],
    },
    {
      kind: "enum",
      key: "animation",
      label: "Animation",
      options: [
        { value: "default", label: "default" },
        { value: "liquid", label: "liquid" },
      ],
    },
    {
      kind: "enum",
      key: "appearance",
      label: "Appearance",
      options: ["default", "soft", "solid", "glass"].map((value) => ({
        value,
        label: value,
      })),
    },
    {
      kind: "enum",
      key: "duration",
      label: "Duration",
      options: [
        { value: "2000", label: "2s" },
        { value: "4000", label: "4s" },
        { value: "6000", label: "6s" },
        { value: "8000", label: "8s" },
      ],
    },
    { kind: "boolean", key: "persist", label: "Stay open (no auto-dismiss)" },
    { kind: "boolean", key: "closable", label: "Show dismiss" },
    { kind: "boolean", key: "progress", label: "Progress" },
    { kind: "boolean", key: "showIcon", label: "Icons" },
    { kind: "boolean", key: "showIndicator", label: "Side indicator" },
    { kind: "boolean", key: "expandable", label: "Expandable" },
  ],
  defaults: {
    position: "bottom-right",
    stack: "expanded",
    animation: "liquid",
    appearance: "glass",
    duration: "4000",
    persist: false,
    closable: true,
    progress: true,
    showIcon: true,
    showIndicator: false,
    expandable: false,
  },
  render(values) {
    return <ToastPlaygroundLive values={values} />;
  },
  toJsx(values) {
    const defaults = toastPlayground.defaults;
    const persist = bool(values, "persist");
    const duration = str(values, "duration", "4000");
    return `<Toaster${attr("position", str(values, "position"), defaults)}${attr(
      "stack",
      str(values, "stack"),
      defaults,
    )}${attr("animation", str(values, "animation"), defaults)}${attr(
      "appearance",
      str(values, "appearance"),
      defaults,
    )    }${
      persist
        ? " persist"
        : duration !== "4000"
          ? ` duration={${duration}}`
          : ""
    }${bool(values, "closable") ? "" : " closable={false}"}${attr(
      "progress",
      bool(values, "progress") || undefined,
    )}${attr(
      "showIndicator",
      bool(values, "showIndicator") || undefined,
    )}${attr("expandable", bool(values, "expandable") || undefined)} />`;
  },
};

export const diffViewerPlayground: PlaygroundSchema = {
  id: "diff-viewer-demo",
  component: "DiffViewer",
  installName: "diff-viewer",
  docsPath: "/docs/components/diff-viewer",
  controls: [
    {
      kind: "enum",
      key: "mode",
      label: "Layout",
      options: [
        { value: "unified", label: "unified" },
        { value: "split", label: "side-by-side" },
      ],
    },
    { kind: "string", key: "title", label: "File title", placeholder: "greet.ts" },
  ],
  defaults: { mode: "unified", title: "greet.ts" },
  render(values) {
    const mode = str(values, "mode", "unified") as "unified" | "split";
    return (
      <DiffViewer
        title={str(values, "title", "greet.ts")}
        lines={DIFF_DEMO}
        mode={mode}
        className="max-w-2xl"
      />
    );
  },
  toJsx(values) {
    const mode = str(values, "mode", "unified");
    const title = str(values, "title", "greet.ts");
    return `<DiffViewer${mode !== "unified" ? ` mode=${JSON.stringify(mode)}` : ""}${
      title !== "greet.ts" ? ` title=${JSON.stringify(title)}` : ""
    } />`;
  },
};
