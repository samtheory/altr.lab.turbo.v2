"use client";

import { AvatarGroup } from "@altr/apolyx";

import { dicebearUrl } from "@/lib/dicebear";

const PEOPLE = [
  {
    initials: "MT",
    name: "Mina",
    src: dicebearUrl({
      style: "jonna",
      seed: "Mina Tor",
      backgroundColor: "ffd5dc",
    }),
  },
  {
    initials: "AC",
    name: "Ava",
    src: dicebearUrl({
      style: "jonna",
      seed: "Ava Chen",
      backgroundColor: "b6e3f4",
    }),
  },
  {
    initials: "SL",
    name: "Sam",
    src: dicebearUrl({
      style: "jonna",
      seed: "Sam Lake",
      backgroundColor: "c1f0c1",
    }),
  },
  {
    initials: "JN",
    name: "Jordan",
    src: dicebearUrl({
      style: "jonna",
      seed: "Jordan Nox",
      backgroundColor: "ffdfbf",
    }),
  },
] as const;

export default function AvatarGroupDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-8">
      <section className="space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Cutout · hide covered slice
        </p>
        <AvatarGroup
          people={[...PEOPLE]}
          stack="cutout"
          moreLabel="+3"
          caption="7 people editing"
        />
      </section>

      <section className="space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Ring · outline between faces
        </p>
        <AvatarGroup
          people={[...PEOPLE]}
          stack="ring"
          moreLabel="+3"
          caption="Same stack with ring edges"
        />
      </section>

      <section className="space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Appearances
        </p>
        <div className="flex flex-col gap-4">
          <AvatarGroup
            people={[...PEOPLE]}
            appearance="ring"
            stack="cutout"
            size="lg"
            overlap="cozy"
            moreLabel="+2"
            caption="Ring chrome · cutout stack"
          />
          <AvatarGroup
            people={[...PEOPLE]}
            appearance="glass"
            stack="ring"
            size="lg"
            overlap="loose"
            moreLabel="+5"
            caption="Glass · ring stack"
          />
          <AvatarGroup
            people={[...PEOPLE.slice(0, 3)]}
            appearance="half"
            stack="cutout"
            size="md"
            overlap="tight"
            moreLabel="+8"
            caption="Half · tight cutout"
          />
          <AvatarGroup
            people={[...PEOPLE]}
            appearance="squircle"
            stack="cutout"
            size="md"
            overlap="cozy"
            moreLabel={null}
            caption="Squircle · cutout · no overflow"
          />
        </div>
      </section>
    </div>
  );
}
