import type { Meta, StoryObj } from "@storybook/react-vite";
import { Sparkles } from "lucide-react";

import { Alert, AlertDescription, AlertIcon, AlertTitle } from "./alert";

const meta = {
  title: "UI/Alert",
  component: Alert,
  tags: ["autodocs"],
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Alert>
      <AlertTitle>Note</AlertTitle>
      <AlertDescription>Something useful.</AlertDescription>
    </Alert>
  ),
};

export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive">
      <AlertIcon />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>Something failed.</AlertDescription>
    </Alert>
  ),
};

export const CustomIcon: Story = {
  render: () => (
    <Alert variant="info" appearance="soft">
      <AlertIcon>
        <Sparkles />
      </AlertIcon>
      <AlertTitle>Custom icon</AlertTitle>
      <AlertDescription>Compose AlertIcon with any SVG.</AlertDescription>
    </Alert>
  ),
};

export const Appearances: Story = {
  render: () => (
    <div className="grid max-w-lg gap-3">
      {(
        [
          "soft",
          "solid",
          "outline",
          "glass",
          "accent",
        ] as const
      ).map((appearance) => (
        <Alert key={appearance} variant="info" appearance={appearance}>
          <AlertIcon />
          <AlertTitle className="capitalize">{appearance}</AlertTitle>
          <AlertDescription>
            Info alert with the {appearance} appearance.
          </AlertDescription>
        </Alert>
      ))}
    </div>
  ),
};
