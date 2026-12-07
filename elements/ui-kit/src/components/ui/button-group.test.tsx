import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Github } from "lucide-react";

import {
  ButtonGroup,
  ButtonGroupAddon,
  ButtonGroupCardMenu,
  ButtonGroupCardRoot,
  ButtonGroupItem,
  ButtonGroupMenu,
  ButtonGroupMenuRoot,
  ButtonGroupSeparator,
} from "./button-group";
import { DropdownMenuItem } from "./dropdown-menu";

describe("ButtonGroup", () => {
  it("keeps the action and the addon in one group, with a separator between them", () => {
    render(
      <ButtonGroup aria-label="Star repository">
        <ButtonGroupItem>Star</ButtonGroupItem>
        <ButtonGroupSeparator />
        <ButtonGroupAddon>
          <Github aria-hidden />
          15K
        </ButtonGroupAddon>
      </ButtonGroup>,
    );

    const group = screen.getByRole("group", { name: "Star repository" });
    expect(group.querySelector("[data-slot=button-group-separator]")).not.toBeNull();
    expect(screen.getByRole("button", { name: "Star" })).toBeTruthy();
    expect(group.textContent).toContain("15K");
  });

  it("does not treat the addon as a button", async () => {
    const onStar = vi.fn();
    const user = userEvent.setup();
    render(
      <ButtonGroup>
        <ButtonGroupItem onClick={onStar}>Star</ButtonGroupItem>
        <ButtonGroupSeparator />
        <ButtonGroupAddon>15K</ButtonGroupAddon>
      </ButtonGroup>,
    );

    expect(screen.getAllByRole("button")).toHaveLength(1);
    await user.click(screen.getByRole("button", { name: "Star" }));
    expect(onStar).toHaveBeenCalledTimes(1);
  });

  it("supports soft skins, pill shape, and vertical orientation", () => {
    render(
      <ButtonGroup
        variant="soft"
        shape="pill"
        orientation="vertical"
        aria-label="Stack"
      >
        <ButtonGroupItem>Top</ButtonGroupItem>
        <ButtonGroupSeparator />
        <ButtonGroupItem>Bottom</ButtonGroupItem>
      </ButtonGroup>,
    );

    const group = screen.getByRole("group", { name: "Stack" });
    expect(group.getAttribute("data-variant")).toBe("soft");
    expect(group.getAttribute("data-shape")).toBe("pill");
    expect(group.getAttribute("data-orientation")).toBe("vertical");
  });

  it("opens a dropdown menu from the chevron segment", async () => {
    const user = userEvent.setup();
    render(
      <ButtonGroupMenuRoot aria-label="Publish">
        <ButtonGroupItem>Publish</ButtonGroupItem>
        <ButtonGroupMenu>
          <DropdownMenuItem>Publish now</DropdownMenuItem>
        </ButtonGroupMenu>
      </ButtonGroupMenuRoot>,
    );

    await user.click(screen.getByRole("button", { name: "More actions" }));
    expect(await screen.findByRole("menuitem", { name: "Publish now" })).toBeTruthy();
  });

  it("opens a card menu panel under the group", async () => {
    const user = userEvent.setup();
    render(
      <ButtonGroupCardRoot aria-label="Release">
        <ButtonGroupItem>Release</ButtonGroupItem>
        <ButtonGroupCardMenu title="Channels">
          <button type="button">Stable</button>
        </ButtonGroupCardMenu>
      </ButtonGroupCardRoot>,
    );

    await user.click(screen.getByRole("button", { name: "Open panel" }));
    expect(await screen.findByText("Channels")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Stable" })).toBeTruthy();
  });
});
