import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Mail } from "lucide-react";

import { Button } from "./button";

describe("Button", () => {
  it("renders variants and marks loading as busy + disabled", () => {
    const { rerender } = render(<Button variant="outline">Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toBeTruthy();

    rerender(
      <Button loading variant="secondary">
        Saving
      </Button>,
    );
    const busy = screen.getByRole("button", { name: "Saving" });
    expect(busy.getAttribute("aria-busy")).toBe("true");
    expect(busy).toHaveProperty("disabled", true);
  });

  it("supports soft skins, shapes, and icon-only sizing", () => {
    const { rerender } = render(
      <Button variant="soft" shape="pill">
        Soft
      </Button>,
    );
    expect(screen.getByRole("button", { name: "Soft" })).toBeTruthy();

    rerender(
      <Button size="icon" variant="glass" aria-label="Mail">
        <Mail aria-hidden />
      </Button>,
    );
    expect(screen.getByRole("button", { name: "Mail" })).toBeTruthy();
  });
});
