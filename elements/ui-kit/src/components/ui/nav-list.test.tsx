import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { NavList, NavListGroup, NavListItem } from "./nav-list";

describe("NavList", () => {
  it("exposes a labelled navigation with an active item", () => {
    render(
      <NavList aria-label="Workspace">
        <NavListGroup label="Main">
          <NavListItem href="#home" active>
            Home
          </NavListItem>
          <NavListItem href="#docs">Docs</NavListItem>
        </NavListGroup>
      </NavList>,
    );
    expect(screen.getByRole("navigation", { name: "Workspace" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBe(
      "page",
    );
  });
});
