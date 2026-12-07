import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvatarStatus } from "./avatar-status";

const dicebear = (seed: string, bg: string) =>
  `https://api.dicebear.com/11.x/jonna/svg?seed=${encodeURIComponent(seed)}&radius=50&backgroundColor=${bg}`;

const meta = {
  title: "UI/AvatarStatus",
  component: AvatarStatus,
  tags: ["autodocs"],
} satisfies Meta<typeof AvatarStatus>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Online: Story = {
  args: {
    status: "online",
    fallback: "ON",
    size: "lg",
    src: dicebear("online-rio", "c1f0c1"),
    alt: "Online",
  },
};

export const AllStatuses: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <AvatarStatus
        status="online"
        size="lg"
        appearance="soft"
        fallback="ON"
        src={dicebear("online-rio", "c1f0c1")}
        alt="Online"
      />
      <AvatarStatus
        status="away"
        size="lg"
        appearance="ring"
        fallback="AW"
        pulse={false}
        src={dicebear("away-mina", "ffdfbf")}
        alt="Away"
      />
      <AvatarStatus
        status="busy"
        size="lg"
        appearance="glass"
        fallback="BZ"
        pulse={false}
        src={dicebear("busy-ava", "ffd5dc")}
        alt="Busy"
      />
      <AvatarStatus
        status="offline"
        size="lg"
        appearance="outline"
        fallback="OF"
        pulse={false}
        src={dicebear("offline-sam", "d1d4f9")}
        alt="Offline"
      />
    </div>
  ),
};
