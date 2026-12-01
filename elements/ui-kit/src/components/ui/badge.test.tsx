import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Badge } from "./badge";

describe("Badge", () => {
  it("renders status variants with the badge slot", () => {
    render(<Badge variant="success">Live</Badge>);
    const badge = screen.getByText("Live");
    expect(badge.getAttribute("data-slot")).toBe("badge");
    expect(badge.className).toMatch(/bg-success/);
  });
});
