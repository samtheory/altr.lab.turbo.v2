import type { Meta, StoryObj } from "@storybook/react-vite";
import { Github, Rocket, Sparkles, Star } from "lucide-react";

import {
  ButtonGroup,
  ButtonGroupAddon,
  ButtonGroupCardMenu,
  ButtonGroupCardRoot,
  ButtonGroupItem,
  ButtonGroupMenu,
  ButtonGroupMenuRoot,
  ButtonGroupSeparator,
} from "./button-group";
import {
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "./dropdown-menu";

const meta = {
  title: "UI/ButtonGroup",
  component: ButtonGroup,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["outline", "default", "soft", "glass", "elevated"],
    },
    shape: {
      control: "select",
      options: ["rounded", "pill"],
    },
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg"],
    },
  },
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithSeparator: Story = {
  args: { children: null },
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <ButtonGroup variant="elevated">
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
      <ButtonGroup variant="soft" shape="pill">
        <ButtonGroupItem>Publish</ButtonGroupItem>
        <ButtonGroupSeparator />
        <ButtonGroupAddon>Live</ButtonGroupAddon>
      </ButtonGroup>
    </div>
  ),
};

export const DropdownMenu: Story = {
  args: { children: null },
  render: () => (
    <ButtonGroupMenuRoot variant="elevated">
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
  ),
};

export const CardMenu: Story = {
  args: { children: null },
  render: () => (
    <ButtonGroupCardRoot variant="soft" shape="pill">
      <ButtonGroupItem>
        <Rocket aria-hidden />
        Release
      </ButtonGroupItem>
      <ButtonGroupCardMenu
        title="Release notes"
        description="Pick a channel under the group."
      >
        <button
          type="button"
          className="flex w-full rounded-lg px-3 py-2.5 text-left text-sm hover:bg-accent/60"
        >
          Stable
        </button>
        <button
          type="button"
          className="flex w-full rounded-lg px-3 py-2.5 text-left text-sm hover:bg-accent/60"
        >
          Canary
        </button>
      </ButtonGroupCardMenu>
    </ButtonGroupCardRoot>
  ),
};

export const Flush: Story = {
  args: { children: null },
  render: () => (
    <ButtonGroup>
      <ButtonGroupItem>Day</ButtonGroupItem>
      <ButtonGroupItem>Week</ButtonGroupItem>
      <ButtonGroupItem>Month</ButtonGroupItem>
    </ButtonGroup>
  ),
};

export const Vertical: Story = {
  args: { children: null },
  render: () => (
    <ButtonGroup variant="default" orientation="vertical">
      <ButtonGroupItem>Top</ButtonGroupItem>
      <ButtonGroupSeparator />
      <ButtonGroupItem>Bottom</ButtonGroupItem>
    </ButtonGroup>
  ),
};
