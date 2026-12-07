"use client";

import { Github, Rocket, Sparkles, Star, Zap } from "lucide-react";
import {
  Button,
  ButtonGroup,
  ButtonGroupAddon,
  ButtonGroupCardMenu,
  ButtonGroupCardRoot,
  ButtonGroupItem,
  ButtonGroupMenu,
  ButtonGroupMenuRoot,
  ButtonGroupSeparator,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  PopoverClose,
} from "@altr/apolyx";

export default function ButtonGroupDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ButtonGroupMenuRoot variant="elevated" aria-label="Publish actions">
        <ButtonGroupItem>
          <Sparkles aria-hidden />
          Publish
        </ButtonGroupItem>
        <ButtonGroupMenu>
          <DropdownMenuLabel>Ship options</DropdownMenuLabel>
          <DropdownMenuItem>Publish now</DropdownMenuItem>
          <DropdownMenuItem>Schedule…</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Save draft</DropdownMenuItem>
        </ButtonGroupMenu>
      </ButtonGroupMenuRoot>

      <ButtonGroupCardRoot variant="soft" shape="pill" aria-label="Release panel">
        <ButtonGroupItem>
          <Rocket aria-hidden />
          Release
        </ButtonGroupItem>
        <ButtonGroupCardMenu
          title="Release notes"
          description="Pick a channel, then ship under the group."
        >
          <button
            type="button"
            className="flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-accent/60"
          >
            <Sparkles className="mt-0.5 size-4 text-primary" aria-hidden />
            <span>
              <span className="block text-sm font-medium">Stable</span>
              <span className="block text-xs text-muted-foreground">
                Production-ready build
              </span>
            </span>
          </button>
          <button
            type="button"
            className="flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-accent/60"
          >
            <Zap className="mt-0.5 size-4 text-warning" aria-hidden />
            <span>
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

      <ButtonGroup variant="glass" aria-label="Star repository">
        <ButtonGroupItem>
          <Star aria-hidden />
          Star
        </ButtonGroupItem>
        <ButtonGroupSeparator />
        <ButtonGroupAddon>
          <Github aria-hidden />
          15K
        </ButtonGroupAddon>
      </ButtonGroup>
    </div>
  );
}
