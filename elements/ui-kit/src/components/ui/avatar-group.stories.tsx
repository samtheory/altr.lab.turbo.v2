import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvatarGroup } from "./avatar-group";

const dicebear = (seed: string, bg: string) =>
  `https://api.dicebear.com/11.x/jonna/svg?seed=${encodeURIComponent(seed)}&radius=50&backgroundColor=${bg}`;

const people = [
  {
    initials: "MT",
    name: "Mina",
    src: dicebear("Mina Tor", "ffd5dc"),
  },
  {
    initials: "AC",
    name: "Ava",
    src: dicebear("Ava Chen", "b6e3f4"),
  },
  {
    initials: "SL",
    name: "Sam",
    src: dicebear("Sam Lake", "c1f0c1"),
  },
  {
    initials: "JN",
    name: "Jordan",
    src: dicebear("Jordan Nox", "ffdfbf"),
  },
];

const meta = {
  title: "UI/AvatarGroup",
  component: AvatarGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof AvatarGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    caption: "7 people editing",
    moreLabel: "+3",
    stack: "cutout",
    people,
  },
};

export const StackEdges: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <AvatarGroup
        people={people}
        stack="cutout"
        moreLabel="+3"
        caption="Cutout — covered slice hidden"
      />
      <AvatarGroup
        people={people}
        stack="ring"
        moreLabel="+3"
        caption="Ring — outline between faces"
      />
    </div>
  ),
};

export const Appearances: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <AvatarGroup
        people={people}
        appearance="ring"
        stack="cutout"
        size="lg"
        overlap="cozy"
        moreLabel="+2"
        caption="Ring chrome · cutout"
      />
      <AvatarGroup
        people={people}
        appearance="glass"
        stack="ring"
        overlap="loose"
        moreLabel="+5"
        caption="Glass · ring"
      />
      <AvatarGroup
        people={people.slice(0, 3)}
        appearance="half"
        stack="cutout"
        overlap="tight"
        moreLabel="+8"
        caption="Half · tight cutout"
      />
    </div>
  ),
};
