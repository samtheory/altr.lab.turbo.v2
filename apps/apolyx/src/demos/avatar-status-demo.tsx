"use client";

import { AvatarStatus } from "@altr/apolyx";

import { dicebearUrl } from "@/lib/dicebear";

export default function AvatarStatusDemo() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <section className="space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Presence
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <AvatarStatus
            status="online"
            size="lg"
            appearance="soft"
            fallback="ON"
            src={dicebearUrl({
              style: "jonna",
              seed: "online-rio",
              backgroundColor: "c1f0c1",
            })}
            alt="Online"
          />
          <AvatarStatus
            status="away"
            size="lg"
            appearance="ring"
            fallback="AW"
            pulse={false}
            src={dicebearUrl({
              style: "jonna",
              seed: "away-mina",
              backgroundColor: "ffdfbf",
            })}
            alt="Away"
          />
          <AvatarStatus
            status="busy"
            size="lg"
            appearance="glass"
            fallback="BZ"
            pulse={false}
            src={dicebearUrl({
              style: "jonna",
              seed: "busy-ava",
              backgroundColor: "ffd5dc",
            })}
            alt="Busy"
          />
          <AvatarStatus
            status="offline"
            size="lg"
            appearance="outline"
            fallback="OF"
            pulse={false}
            src={dicebearUrl({
              style: "jonna",
              seed: "offline-sam",
              backgroundColor: "d1d4f9",
            })}
            alt="Offline"
          />
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Sizes
        </p>
        <div className="flex flex-wrap items-end gap-3">
          {(["sm", "md", "lg", "xl"] as const).map((size) => (
            <AvatarStatus
              key={size}
              status="online"
              size={size}
              appearance="soft"
              fallback={size.slice(0, 2).toUpperCase()}
              src={dicebearUrl({
                style: "jonna",
                seed: `size-${size}`,
                backgroundColor: "b6e3f4",
              })}
              alt={`Size ${size}`}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
