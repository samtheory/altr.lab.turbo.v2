import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Heading, Text } from "./text";

describe("Text", () => {
  it("renders as the requested element with tone classes", () => {
    render(
      <Text as="span" size="sm" tone="muted">
        Quiet
      </Text>,
    );
    const el = screen.getByText("Quiet");
    expect(el.tagName).toBe("SPAN");
    expect(el.className).toMatch(/text-muted-foreground/);
  });
});

describe("Heading", () => {
  it("defaults to an h2 and can promote to h1", () => {
    const { rerender } = render(<Heading>Title</Heading>);
    expect(screen.getByRole("heading", { level: 2, name: "Title" })).toBeTruthy();
    rerender(<Heading as="h1">Title</Heading>);
    expect(screen.getByRole("heading", { level: 1, name: "Title" })).toBeTruthy();
  });
});
