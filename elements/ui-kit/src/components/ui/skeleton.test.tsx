import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";

import { Skeleton } from "./skeleton";

describe("Skeleton", () => {
  it("renders a pulse placeholder slot", () => {
    const { container } = render(<Skeleton className="h-4 w-24" />);
    const el = container.querySelector('[data-slot="skeleton"]');
    expect(el).toBeTruthy();
    expect(el?.className).toMatch(/bg-muted/);
  });
});
