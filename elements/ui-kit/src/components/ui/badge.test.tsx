import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Badge } from "./badge";

describe("Badge", () => {
  it("renders status variants with the badge slot", () => {
    render(<Badge variant="success">Live</Badge>);
    const badge = screen.getByText("Live");
    expect(badge.getAttribute("data-slot")).toBe("badge");
    expect(badge.getAttribute("data-variant")).toBe("success");
    expect(badge.className).toMatch(/bg-success/);
  });

  it("supports appearance, shape, and leading dot", () => {
    render(
      <Badge variant="info" appearance="soft" shape="pill" size="lg" dot>
        Beta
      </Badge>,
    );
    const badge = screen.getByText("Beta");
    expect(badge.getAttribute("data-appearance")).toBe("soft");
    expect(badge.getAttribute("data-shape")).toBe("pill");
    expect(badge.getAttribute("data-size")).toBe("lg");
    expect(badge.querySelector('[data-slot="badge-dot"]')).toBeTruthy();
  });
});
