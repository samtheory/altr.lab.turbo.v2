"use client";

import { ArrowRight, Mail, Plus, Sparkles } from "lucide-react";
import { Button } from "@altr/apolyx";

export default function ButtonDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="soft">Soft</Button>
        <Button variant="glass">Glass</Button>
        <Button variant="accent">Accent</Button>
        <Button variant="elevated">Elevated</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Delete</Button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button>
          <Sparkles aria-hidden />
          With icon
        </Button>
        <Button variant="outline" shape="pill">
          Continue
          <ArrowRight aria-hidden />
        </Button>
        <Button variant="soft" loading>
          Saving
        </Button>
        <Button size="icon" aria-label="Send email">
          <Mail aria-hidden />
        </Button>
        <Button size="icon-sm" variant="glass" shape="pill" aria-label="Add">
          <Plus aria-hidden />
        </Button>
        <Button size="icon-lg" variant="elevated" aria-label="Compose">
          <Sparkles aria-hidden />
        </Button>
      </div>
    </div>
  );
}
