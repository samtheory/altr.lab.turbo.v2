"use client";

import * as React from "react";
import { Copy, LogOut, MoreHorizontal, Settings, Trash2, User } from "lucide-react";
import {
  Button,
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
  toast,
} from "@altr/apolyx";

export default function DropdownMenuDemo() {
  const [statusBar, setStatusBar] = React.useState(true);
  const [density, setDensity] = React.useState("comfortable");

  return (
    <div className="flex flex-wrap items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Account</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent variant="elevated" motion="expand">
          <DropdownMenuLabel>My account</DropdownMenuLabel>
          <DropdownMenuItem onSelect={() => toast("Opening profile")}>
            <User /> Profile <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings /> Settings <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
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
            <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="comfortable">
              Comfortable
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <LogOut /> Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="soft">Glass zoom</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          variant="glass"
          size="lg"
          motion="zoom"
          align="center"
        >
          <DropdownMenuLabel>Preview layout</DropdownMenuLabel>
          <DropdownMenuItem>Open in new tab</DropdownMenuItem>
          <DropdownMenuItem>Share link</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Download</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" aria-label="More actions">
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          variant="accent"
          size="sm"
          motion="slide"
          side="bottom"
          align="end"
        >
          <DropdownMenuItem>
            <Copy /> Duplicate
          </DropdownMenuItem>
          <DropdownMenuItem>Rename</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive">
            <Trash2 /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost">Soft settle ↑</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          variant="soft"
          motion="settle"
          side="top"
          align="start"
        >
          <DropdownMenuItem>Insert above</DropdownMenuItem>
          <DropdownMenuItem>Insert below</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Paste</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
