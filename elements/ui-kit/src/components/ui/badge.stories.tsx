import type { Meta, StoryObj } from "@storybook/react-vite";

import { Badge } from "./badge";

const meta = {
  title: "UI/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "secondary",
        "outline",
        "success",
        "warning",
        "info",
        "destructive",
      ],
    },
    appearance: {
      control: "select",
      options: ["solid", "soft", "outline", "glass", "accent"],
    },
    size: { control: "select", options: ["sm", "md", "lg"] },
    shape: { control: "select", options: ["rounded", "pill"] },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Badge",
  },
};

export const SoftPill: Story = {
  args: {
    variant: "success",
    appearance: "soft",
    shape: "pill",
    dot: true,
    children: "Live",
  },
};

export const Appearances: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(["solid", "soft", "outline", "glass", "accent"] as const).map(
        (appearance) => (
          <Badge key={appearance} variant="info" appearance={appearance} dot>
            {appearance}
          </Badge>
        ),
      )}
    </div>
  ),
};
