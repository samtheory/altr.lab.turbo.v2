import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Kbd, KbdGroup } from "./kbd";

describe("Kbd", () => {
  it("renders a key hint and groups chords", () => {
    render(
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>,
    );
    expect(screen.getByText("Ctrl")).toBeTruthy();
    expect(screen.getByText("K")).toBeTruthy();
  });
});
