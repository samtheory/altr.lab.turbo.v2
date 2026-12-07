import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "./button";
import { ToastCustomizer } from "./toast-customizer";
import { Toaster, toast } from "./toast";

const meta = {
  title: "UI/Toast",
  component: Toaster,
  tags: ["autodocs"],
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-2">
      <Toaster {...args} />
      <Button
        variant="outline"
        onClick={() =>
          toast("Event created", { description: "Sunday at 10:00" })
        }
      >
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success("Saved")}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.error("Upload failed")}>
        Error
      </Button>
      <Button variant="outline" onClick={() => toast.warning("Disk almost full")}>
        Warning
      </Button>
      <Button variant="outline" onClick={() => toast.info("New version available")}>
        Info
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.promise(new Promise((r) => setTimeout(r, 1500)), {
            loading: "Publishing…",
            success: "Published",
            error: "Publish failed",
          })
        }
      >
        Promise
      </Button>
    </div>
  ),
};

export const CustomizerSandbox: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Toaster />
      <ToastCustomizer />
    </div>
  ),
};

export const LiquidProgress: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Toaster animation="liquid" progress showIndicator appearance="soft" />
      <Button
        variant="outline"
        onClick={() =>
          toast.success("Liquid toast", {
            description: "Springy enter with progress bar",
            duration: 5000,
          })
        }
      >
        Fire liquid
      </Button>
    </div>
  ),
};

export const CollapsedStack: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Toaster stack="collapsed" max={5} position="top-right" />
      <Button
        variant="outline"
        onClick={() => {
          toast.info("One", { duration: Infinity });
          toast.success("Two", { duration: Infinity });
          toast.warning("Three", { duration: Infinity });
        }}
      >
        Stack three
      </Button>
      <Button variant="ghost" onClick={() => toast.dismiss()}>
        Clear
      </Button>
    </div>
  ),
};

export const ExpandableContent: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Toaster expandable showIndicator />
      <Button
        variant="outline"
        onClick={() =>
          toast.info("Deploy notes", {
            description: "Release 1.4 is ready",
            content: (
              <ul className="list-disc ps-4 text-xs">
                <li>Toast customization</li>
                <li>Liquid animation</li>
              </ul>
            ),
            duration: Infinity,
          })
        }
      >
        Expandable
      </Button>
    </div>
  ),
};
