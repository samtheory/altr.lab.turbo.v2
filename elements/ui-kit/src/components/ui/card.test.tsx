import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";

describe("Card", () => {
  it("composes header, content, and footer slots", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Plan</CardTitle>
          <CardDescription>Monthly</CardDescription>
        </CardHeader>
        <CardContent>Details</CardContent>
        <CardFooter>Actions</CardFooter>
      </Card>,
    );
    expect(screen.getByRole("heading", { name: "Plan" })).toBeTruthy();
    expect(screen.getByText("Details")).toBeTruthy();
    expect(screen.getByText("Actions")).toBeTruthy();
  });

  it("supports skins, sizes, and interactive lift", () => {
    render(
      <Card variant="glass" size="sm" interactive aria-label="Glass card">
        <CardHeader>
          <CardTitle>Glass</CardTitle>
        </CardHeader>
      </Card>,
    );
    const card = screen.getByLabelText("Glass card");
    expect(card.getAttribute("data-variant")).toBe("glass");
    expect(card.getAttribute("data-size")).toBe("sm");
    expect(card.getAttribute("data-interactive")).toBe("true");
  });
});
