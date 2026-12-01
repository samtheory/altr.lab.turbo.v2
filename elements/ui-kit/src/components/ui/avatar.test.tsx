import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Avatar, AvatarFallback } from "./avatar";

describe("Avatar", () => {
  it("shows the fallback when there is no loaded image", () => {
    render(
      <Avatar>
        <AvatarFallback>SA</AvatarFallback>
      </Avatar>,
    );
    expect(screen.getByText("SA")).toBeTruthy();
    expect(screen.getByText("SA").getAttribute("data-slot")).toBe("avatar-fallback");
  });
});
