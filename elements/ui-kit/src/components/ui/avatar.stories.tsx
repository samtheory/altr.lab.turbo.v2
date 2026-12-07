import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
  type AvatarAppearance,
} from "./avatar";

const dicebear = (seed: string, style = "jonna") =>
  `https://api.dicebear.com/11.x/${style}/svg?seed=${encodeURIComponent(seed)}&radius=50&backgroundColor=b6e3f4`;

const meta = {
  title: "UI/Avatar",
  component: Avatar,
  tags: ["autodocs"],
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fallback: Story = {
  render: () => (
    <Avatar appearance="glass" size="lg">
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  ),
};

export const WithImage: Story = {
  render: () => (
    <Avatar appearance="ring" size="lg">
      <AvatarImage src={dicebear("Felixdddd")} alt="Felix" />
      <AvatarFallback>FE</AvatarFallback>
      <AvatarBadge tone="success">3</AvatarBadge>
    </Avatar>
  ),
};

export const Appearances: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {(
        [
          "soft",
          "ring",
          "half",
          "glass",
          "solid",
          "outline",
          "squircle",
        ] as AvatarAppearance[]
      ).map((appearance) => (
        <Avatar key={appearance} appearance={appearance} size="lg">
          <AvatarImage src={dicebear(`look-${appearance}`)} alt={appearance} />
          <AvatarFallback>{appearance.slice(0, 2).toUpperCase()}</AvatarFallback>
          {appearance === "half" ? (
            <AvatarBadge tone="primary">2</AvatarBadge>
          ) : null}
        </Avatar>
      ))}
    </div>
  ),
};
