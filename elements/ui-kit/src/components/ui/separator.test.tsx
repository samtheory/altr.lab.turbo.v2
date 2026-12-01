import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";

import { Separator } from "./separator";

describe("Separator", () => {
  it("is decorative by default and exposes separator when asked", () => {
    const { container, rerender } = render(<Separator />);
    const decorative = container.querySelector('[data-slot="separator"]');
    expect(decorative?.getAttribute("role")).toBe("none");

    rerender(<Separator decorative={false} orientation="vertical" />);
    const semantic = container.querySelector('[data-slot="separator"]');
    expect(semantic?.getAttribute("role")).toBe("separator");
    expect(semantic?.getAttribute("aria-orientation")).toBe("vertical");
  });
});
