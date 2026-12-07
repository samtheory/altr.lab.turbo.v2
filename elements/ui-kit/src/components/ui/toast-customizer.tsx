"use client";

import * as React from "react";

import { cn } from "../../lib/utils";
import { Button } from "./button";
import { Input } from "./input";
import { Label } from "./label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";
import { Separator } from "./separator";
import { SwitchField } from "./switch-field";
import {
  DEFAULT_TOAST_CONFIG,
  toast,
  type ToastAnimation,
  type ToastAppearance,
  type ToastPosition,
  type ToastStackMode,
  type ToastToasterConfig,
  type ToastVariant,
  type ToasterProps,
} from "./toast";

export type ToastCustomizerValue = ToasterProps;

export type ToastCustomizerProps = {
  value?: ToastCustomizerValue;
  defaultValue?: ToastCustomizerValue;
  onChange?: (value: ToastToasterConfig) => void;
  /** When true, pushes changes into the shared toaster config store. */
  syncStore?: boolean;
  /** Show fire buttons for sandbox demos. */
  showFireButtons?: boolean;
  className?: string;
};

function toConfig(partial: ToastCustomizerValue = {}): ToastToasterConfig {
  return {
    ...DEFAULT_TOAST_CONFIG,
    ...partial,
  };
}

const POSITIONS: { value: ToastPosition; label: string }[] = [
  { value: "top-left", label: "Top left" },
  { value: "top-center", label: "Top center" },
  { value: "top-right", label: "Top right" },
  { value: "bottom-left", label: "Bottom left" },
  { value: "bottom-center", label: "Bottom center" },
  { value: "bottom-right", label: "Bottom right" },
];

const STACKS: { value: ToastStackMode; label: string }[] = [
  { value: "expanded", label: "Expanded gap" },
  { value: "collapsed", label: "Collapsed pile" },
];

const ANIMATIONS: { value: ToastAnimation; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "liquid", label: "Liquid" },
];

const APPEARANCES: { value: ToastAppearance; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "soft", label: "Soft" },
  { value: "solid", label: "Solid" },
  { value: "glass", label: "Glass" },
];

const FIRE_VARIANTS: { variant: ToastVariant; label: string }[] = [
  { variant: "default", label: "Default" },
  { variant: "success", label: "Success" },
  { variant: "error", label: "Error" },
  { variant: "warning", label: "Warning" },
  { variant: "info", label: "Info" },
];

function FieldSelect({
  label,
  value,
  onValueChange,
  options,
}: {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  const id = React.useId();
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger id={id} className="w-full" aria-label={label}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function ToastCustomizer({
  value,
  defaultValue,
  onChange,
  syncStore = true,
  showFireButtons = true,
  className,
}: ToastCustomizerProps) {
  const [internal, setInternal] = React.useState<ToastToasterConfig>(() =>
    toConfig(value ?? defaultValue),
  );
  const config = value ? toConfig(value) : internal;

  const commit = React.useCallback(
    (patch: Partial<ToastToasterConfig>) => {
      const next = { ...config, ...patch };
      if (!value) setInternal(next);
      onChange?.(next);
      if (syncStore) toast.configure(next);
    },
    [config, onChange, syncStore, value],
  );

  React.useEffect(() => {
    if (syncStore) toast.configure(config);
    // Seed once on mount / when controlled value identity changes via props.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional seed
  }, []);

  React.useEffect(() => {
    if (value) {
      const next = toConfig(value);
      if (syncStore) toast.configure(next);
    }
  }, [value, syncStore]);

  function fire(variant: ToastVariant) {
    const title =
      variant === "success"
        ? "Saved"
        : variant === "error"
          ? "Something failed"
          : variant === "warning"
            ? "Check this soon"
            : variant === "info"
              ? "Heads up"
              : "Notification";
    const call =
      variant === "default"
        ? toast
        : toast[variant as "success" | "error" | "warning" | "info"];
    call(title, {
      description: "Fired from ToastCustomizer",
      content: config.expandable ? (
        <p className="text-xs">Extra detail for expandable body.</p>
      ) : undefined,
    });
  }

  function firePromise() {
    toast.promise(new Promise((resolve) => setTimeout(resolve, 1600)), {
      loading: "Working…",
      success: "Done",
      error: "Failed",
    });
  }

  return (
    <div
      data-slot="toast-customizer"
      className={cn(
        "flex h-full min-h-0 w-full max-w-md flex-col gap-4 rounded-2xl border border-border/70 bg-card/50 p-4 sm:p-5",
        className,
      )}
    >
      <div className="shrink-0 space-y-1">
        <p className="font-display text-base font-semibold tracking-tight">
          Toast setup
        </p>
        <p className="text-sm text-muted-foreground">
          Global toaster defaults. Per-toast options still override these.
        </p>
      </div>

      <div className="grid shrink-0 gap-3 sm:grid-cols-2">
        <FieldSelect
          label="Position"
          value={config.position}
          onValueChange={(v) => commit({ position: v as ToastPosition })}
          options={POSITIONS}
        />
        <FieldSelect
          label="Stack"
          value={config.stack}
          onValueChange={(v) => commit({ stack: v as ToastStackMode })}
          options={STACKS}
        />
        <FieldSelect
          label="Animation"
          value={config.animation}
          onValueChange={(v) => commit({ animation: v as ToastAnimation })}
          options={ANIMATIONS}
        />
        <FieldSelect
          label="Appearance"
          value={config.appearance}
          onValueChange={(v) => commit({ appearance: v as ToastAppearance })}
          options={APPEARANCES}
        />
      </div>

      <div className="shrink-0 space-y-3">
        <SwitchField
          label="Stay open"
          description="No auto-dismiss — toast waits until closed"
          checked={config.persist}
          onCheckedChange={(checked) =>
            commit({
              persist: checked,
              progress: checked ? false : config.progress,
              duration: checked
                ? config.duration
                : Number.isFinite(config.duration)
                  ? config.duration
                  : 4000,
            })
          }
        />
        <SwitchField
          label="Show dismiss"
          description="Close (X) button on each toast"
          checked={config.closable}
          onCheckedChange={(checked) => commit({ closable: checked })}
        />
      </div>

      <div className="grid shrink-0 gap-2">
        <div className="flex items-end justify-between gap-3">
          <Label htmlFor="toast-duration">Duration (ms)</Label>
          <span className="font-mono text-xs text-muted-foreground">
            {config.persist ? "∞ persist" : `${config.duration}ms`}
          </span>
        </div>
        <Input
          id="toast-duration"
          type="number"
          min={500}
          step={500}
          disabled={config.persist}
          value={Number.isFinite(config.duration) ? config.duration : 4000}
          onChange={(e) => {
            const n = Number(e.target.value);
            if (Number.isFinite(n) && n > 0) {
              commit({ duration: n, persist: false });
            }
          }}
        />
        <div className="flex flex-wrap gap-1.5">
          {[2000, 4000, 6000, 8000].map((ms) => (
            <Button
              key={ms}
              type="button"
              size="xs"
              variant={
                !config.persist && config.duration === ms ? "default" : "outline"
              }
              disabled={config.persist}
              onClick={() => commit({ duration: ms, persist: false })}
            >
              {ms / 1000}s
            </Button>
          ))}
        </div>
      </div>

      <Separator className="shrink-0" />

      <div className="shrink-0 space-y-3">
        <SwitchField
          label="Progress indicator"
          description="Fill bar at the bottom; dismisses when complete"
          checked={config.progress}
          disabled={config.persist}
          onCheckedChange={(checked) => commit({ progress: checked })}
        />
        <SwitchField
          label="Type icons"
          description="Success, error, warning, info, loading"
          checked={config.showIcon}
          onCheckedChange={(checked) => commit({ showIcon: checked })}
        />
        <SwitchField
          label="Side indicator"
          description="Accent stripe for toast type"
          checked={config.showIndicator}
          onCheckedChange={(checked) => commit({ showIndicator: checked })}
        />
        <SwitchField
          label="Expandable body"
          description="Collapse description/content until opened"
          checked={config.expandable}
          onCheckedChange={(checked) => commit({ expandable: checked })}
        />
      </div>

      {showFireButtons ? (
        <>
          <Separator className="shrink-0" />
          <div className="flex min-h-28 flex-1 flex-col gap-2">
            <p className="shrink-0 text-sm font-medium">Fire toast</p>
            <div className="flex min-h-0 flex-1 flex-wrap content-center items-center gap-2">
              {FIRE_VARIANTS.map(({ variant, label }) => (
                <Button
                  key={variant}
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => fire(variant)}
                >
                  {label}
                </Button>
              ))}
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={firePromise}
              >
                Promise
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => toast.dismiss()}
              >
                Dismiss all
              </Button>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
