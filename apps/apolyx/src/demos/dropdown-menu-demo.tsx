"use client";

import * as React from "react";
import {
  Copy,
  LogOut,
  MoreHorizontal,
  Rocket,
  Settings,
  Sparkles,
  Trash2,
  User,
} from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Badge,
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
  Progress,
  toast,
} from "@altr/apolyx";

export default function DropdownMenuDemo() {
  const [statusBar, setStatusBar] = React.useState(true);
  const [density, setDensity] = React.useState("comfortable");
  const [digest, setDigest] = React.useState(true);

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
          <Button variant="soft">Workspace card</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          variant="elevated"
          motion="expand"
          className="min-w-72 overflow-hidden p-0"
        >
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
          </div>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Compose</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          variant="glass"
          motion="zoom"
          className="min-w-72 overflow-hidden p-0"
        >
          <div className="space-y-3 border-b border-border/60 bg-muted/20 px-3 py-3">
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span>Coverage</span>
              <span>78%</span>
            </div>
            <Progress value={78} className="h-1.5" aria-label="Coverage" />
            <div className="flex flex-wrap gap-1.5">
              <Badge appearance="soft" size="sm">
                React
              </Badge>
              <Badge appearance="soft" size="sm">
                Motion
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
            <DropdownMenuItem>Run custom hook</DropdownMenuItem>
          </div>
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
    </div>
  );
}
