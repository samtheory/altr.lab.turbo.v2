"use client";

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
  type AvatarAppearance,
} from "@altr/apolyx";

import {
  DICEBEAR_STYLES,
  dicebearUrl,
  initialsFromSeed,
} from "@/lib/dicebear";

const PEOPLE = [
  { seed: "Felix", label: "Felix" },
  { seed: "Mina Tor", label: "Mina" },
  { seed: "Ava Chen", label: "Ava" },
  { seed: "Sam Lake", label: "Sam" },
  { seed: "Jordan Nox", label: "Jordan" },
  { seed: "Rio Vale", label: "Rio" },
] as const;

const APPEARANCES: { value: AvatarAppearance; label: string }[] = [
  { value: "soft", label: "Soft" },
  { value: "ring", label: "Ring" },
  { value: "half", label: "Half" },
  { value: "glass", label: "Glass" },
  { value: "solid", label: "Solid" },
  { value: "outline", label: "Outline" },
  { value: "squircle", label: "Squircle" },
];

export default function AvatarDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-8">
      <section className="space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Appearances
        </p>
        <div className="flex flex-wrap items-end gap-5">
          {APPEARANCES.map((item) => (
            <div key={item.value} className="flex flex-col items-center gap-1.5">
              <Avatar appearance={item.value} size="lg">
                <AvatarImage
                  src={dicebearUrl({
                    style: "jonna",
                    seed: `look-${item.value}`,
                    backgroundColor: "b6e3f4",
                  })}
                  alt={item.label}
                />
                <AvatarFallback>
                  {item.label.slice(0, 2).toUpperCase()}
                </AvatarFallback>
                {item.value === "ring" ? (
                  <AvatarBadge tone="success">✓</AvatarBadge>
                ) : null}
                {item.value === "half" ? (
                  <AvatarBadge tone="primary">2</AvatarBadge>
                ) : null}
              </Avatar>
              <span className="text-[11px] text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Seeded faces · Jonna
        </p>
        <div className="flex flex-wrap items-end gap-4">
          {PEOPLE.map((person) => (
            <div key={person.seed} className="flex flex-col items-center gap-1.5">
              <Avatar appearance="ring" size="lg">
                <AvatarImage
                  src={dicebearUrl({ style: "jonna", seed: person.seed })}
                  alt={person.label}
                />
                <AvatarFallback>{initialsFromSeed(person.seed)}</AvatarFallback>
              </Avatar>
              <span className="text-[11px] text-muted-foreground">{person.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Face styles · same seed
        </p>
        <div className="grid grid-cols-5 gap-3 sm:grid-cols-10">
          {DICEBEAR_STYLES.map((style) => (
            <div key={style.value} className="flex flex-col items-center gap-1.5">
              <Avatar appearance="soft" size="md">
                <AvatarImage
                  src={dicebearUrl({
                    style: style.value,
                    seed: "Felixdddd",
                    backgroundColor: "b6e3f4",
                  })}
                  alt={style.label}
                />
                <AvatarFallback>{style.label.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <span className="max-w-[4.5rem] truncate text-center text-[10px] text-muted-foreground">
                {style.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Scale + stable fallback
        </p>
        <div className="flex flex-wrap items-end gap-3">
          {(["sm", "md", "lg", "xl"] as const).map((size) => (
            <Avatar key={size} appearance="outline" size={size}>
              <AvatarImage
                src={dicebearUrl({
                  style: "jonna",
                  seed: `scale-${size}`,
                  backgroundColor: "ffdfbf",
                })}
                alt={`Size ${size}`}
              />
              <AvatarFallback>{size.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
          ))}
          <Avatar appearance="glass" size="lg">
            <AvatarFallback>AL</AvatarFallback>
            <AvatarBadge tone="warning">!</AvatarBadge>
          </Avatar>
        </div>
      </section>
    </div>
  );
}
