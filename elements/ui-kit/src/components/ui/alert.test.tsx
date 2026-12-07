import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Sparkles } from "lucide-react";

import { Alert, AlertDescription, AlertIcon, AlertTitle } from "./alert";

describe("Alert", () => {
  it("uses status role by default and alert for destructive", () => {
    const { rerender } = render(
      <Alert>
        <AlertTitle>Saved</AlertTitle>
        <AlertDescription>Your changes are live.</AlertDescription>
      </Alert>,
    );
    expect(screen.getByRole("status")).toBeTruthy();
    expect(screen.getByText("Saved")).toBeTruthy();

    rerender(
      <Alert variant="destructive">
        <AlertTitle>Failed</AlertTitle>
      </Alert>,
    );
    expect(screen.getByRole("alert")).toBeTruthy();
  });

  it("supports AlertIcon slot with default or custom icon beside title", () => {
    const { rerender } = render(
      <Alert variant="success" appearance="accent">
        <AlertIcon />
        <AlertTitle>Published</AlertTitle>
        <AlertDescription>Live now.</AlertDescription>
      </Alert>,
    );
    const root = screen.getByRole("status");
    const icon = root.querySelector('[data-slot="alert-icon"]');
    expect(icon).toBeTruthy();
    expect(icon?.className).toContain("col-start-1");
    expect(
      root.querySelector('[data-slot="alert-title"]')?.className,
    ).toContain("col-start-2");

    rerender(
      <Alert variant="info">
        <AlertIcon data-testid="custom-icon">
          <Sparkles />
        </AlertIcon>
        <AlertTitle>Custom</AlertTitle>
      </Alert>,
    );
    const custom = screen.getByTestId("custom-icon");
    expect(custom.querySelector("svg")).toBeTruthy();
    expect(custom.className).toContain("text-info");
  });

  it("lets Tailwind on AlertIcon override the variant icon color", () => {
    render(
      <Alert variant="destructive">
        <AlertIcon data-testid="tinted" className="text-amber-500">
          <Sparkles />
        </AlertIcon>
        <AlertTitle>Override</AlertTitle>
      </Alert>,
    );
    const icon = screen.getByTestId("tinted");
    expect(icon.className).toContain("text-amber-500");
    expect(icon.className).not.toContain("text-destructive");
  });
});
