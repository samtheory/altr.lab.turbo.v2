import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Alert, AlertDescription, AlertTitle } from "./alert";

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
});
