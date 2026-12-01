import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { EmptyState } from "./empty-state";

describe("EmptyState", () => {
  it("renders copy and fires the primary action", async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    render(
      <EmptyState
        title="No projects yet"
        description="Create one to begin."
        onAction={onAction}
        secondaryActionLabel={null}
      />,
    );
    expect(screen.getByText("No projects yet")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /new project/i }));
    expect(onAction).toHaveBeenCalledOnce();
  });
});
