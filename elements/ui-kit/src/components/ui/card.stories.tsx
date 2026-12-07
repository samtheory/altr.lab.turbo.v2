import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";
import { Button } from "./button";

const meta = {
  title: "UI/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "soft",
        "outline",
        "glass",
        "elevated",
        "ghost",
        "accent",
      ],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    interactive: { control: "boolean" },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: { variant: "default", size: "md" },
  render: (args) => (
    <Card className="w-[360px]" {...args}>
      <CardHeader>
        <CardTitle>Card title</CardTitle>
        <CardDescription>Shared card from @altr/apolyx</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Use this surface for grouped content in apps and Storybook.
        </p>
      </CardContent>
      <CardFooter>
        <Button size="sm">Action</Button>
      </CardFooter>
    </Card>
  ),
};

export const Skins: Story = {
  render: () => (
    <div className="grid max-w-3xl gap-4 sm:grid-cols-2">
      {(
        ["default", "soft", "outline", "glass", "elevated", "accent"] as const
      ).map((variant) => (
        <Card key={variant} variant={variant} size="sm">
          <CardHeader>
            <CardTitle>{variant}</CardTitle>
            <CardDescription>Card skin preview</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  ),
};

export const Interactive: Story = {
  args: { variant: "elevated", interactive: true },
  render: (args) => (
    <Card className="w-[320px] cursor-pointer" {...args}>
      <CardHeader>
        <CardTitle>Hover me</CardTitle>
        <CardDescription>Interactive lift on pointer.</CardDescription>
      </CardHeader>
    </Card>
  ),
};
