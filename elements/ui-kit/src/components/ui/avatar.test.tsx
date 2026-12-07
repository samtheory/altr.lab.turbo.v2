import { describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
  avatarInitials,
} from "./avatar";

describe("avatarInitials", () => {
  it("takes the first two letters from alt-like labels", () => {
    expect(avatarInitials("Felixdddd")).toBe("FE");
    expect(avatarInitials("Mina Tor")).toBe("MT");
    expect(avatarInitials("  ")).toBe("?");
  });
});

describe("Avatar", () => {
  it("shows the fallback when there is no loaded image", () => {
    render(
      <Avatar>
        <AvatarFallback>SA</AvatarFallback>
      </Avatar>,
    );
    expect(screen.getByText("SA")).toBeTruthy();
    expect(screen.getByText("SA").getAttribute("data-slot")).toBe(
      "avatar-fallback",
    );
  });

  it("derives centered initials from AvatarImage alt when fallback is empty", async () => {
    render(
      <Avatar appearance="ring" size="lg">
        <AvatarImage src="/__missing-avatar__" alt="Felixdddd" title="Felixdddd" />
        <AvatarFallback />
      </Avatar>,
    );

    await waitFor(() => {
      expect(screen.getByText("FE")).toBeTruthy();
    });
    const fallback = screen.getByText("FE");
    expect(fallback.getAttribute("data-slot")).toBe("avatar-fallback");
    expect(fallback.className).toContain("items-center");
    expect(fallback.className).toContain("justify-center");
  });

  it("reloads a good src after a failed src (force-fallback toggle)", async () => {
    const good =
      "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
    const { rerender } = render(
      <Avatar size="lg">
        <AvatarImage src="/__missing-avatar__" alt="Felixdddd" />
        <AvatarFallback />
      </Avatar>,
    );

    await waitFor(() => {
      expect(screen.getByText("FE")).toBeTruthy();
    });

    rerender(
      <Avatar size="lg">
        <AvatarImage src={good} alt="Felixdddd" />
        <AvatarFallback />
      </Avatar>,
    );

    await waitFor(() => {
      expect(screen.getByRole("img", { name: "Felixdddd" })).toBeTruthy();
    });
  });

  it("marks cached images loaded so fallback does not cover the face", async () => {
    const good =
      "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
    render(
      <Avatar size="lg">
        <AvatarImage src={good} alt="Cached Face" />
        <AvatarFallback />
      </Avatar>,
    );

    await waitFor(() => {
      const img = screen.getByRole("img", { name: "Cached Face" });
      expect(img.className).toContain("z-[2]");
      expect(screen.queryByText("CA")).toBeNull();
    });
  });

  it("applies appearance and renders badge outside media clip", () => {
    render(
      <Avatar appearance="half" size="md" data-testid="root">
        <AvatarFallback>FX</AvatarFallback>
        <AvatarBadge tone="success">3</AvatarBadge>
      </Avatar>,
    );
    const root = screen.getByTestId("root");
    expect(root.getAttribute("data-appearance")).toBe("half");
    expect(root.querySelector('[data-slot="avatar-half-ring"]')).toBeTruthy();
    expect(screen.getByText("3").getAttribute("data-slot")).toBe("avatar-badge");
  });
});
