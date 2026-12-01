import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Spinner } from "./spinner";

describe("Spinner", () => {
  it("exposes a labelled status region", () => {
    render(<Spinner label="Saving" />);
    expect(screen.getByRole("status")).toBeTruthy();
    expect(screen.getByText("Saving")).toBeTruthy();
  });
});
