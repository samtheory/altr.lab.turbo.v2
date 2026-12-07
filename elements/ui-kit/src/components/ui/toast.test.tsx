import { afterEach, describe, expect, it, vi } from "vitest";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { ToastCustomizer } from "./toast-customizer";
import { DEFAULT_TOAST_CONFIG, Toaster, toast } from "./toast";

afterEach(() => {
  act(() => {
    toast.dismiss();
    toast.configure({ ...DEFAULT_TOAST_CONFIG });
  });
});

describe("Toast", () => {
  it("renders into a labelled region with status/alert roles", async () => {
    render(<Toaster />);
    expect(screen.getByRole("region", { name: /notifications/i })).toBeTruthy();
    act(() => {
      toast.success("Saved");
      toast.error("Failed");
    });
    const status = await screen.findByRole("status");
    expect(status.textContent).toContain("Saved");
    expect(status.getAttribute("aria-live")).toBe("polite");
    const alert = screen.getByRole("alert");
    expect(alert.getAttribute("aria-live")).toBe("assertive");
  });

  it("caps visible toasts and dismisses via the close button", async () => {
    const user = userEvent.setup();
    render(<Toaster max={2} />);
    act(() => {
      toast("One", { duration: Infinity });
      toast("Two", { duration: Infinity });
      toast("Three", { duration: Infinity });
    });
    expect(screen.queryByText("One")).toBeNull();
    expect(screen.getByText("Three")).toBeTruthy();
    await user.click(
      screen.getAllByRole("button", { name: "Dismiss notification" })[1]!,
    );
    await waitFor(() => expect(screen.queryByText("Three")).toBeNull());
  });

  it("auto-dismisses after duration and resolves promises", async () => {
    render(<Toaster />);
    act(() => {
      toast.info("Quick", { duration: 50 });
    });
    await screen.findByText("Quick");
    await waitFor(() => expect(screen.queryByText("Quick")).toBeNull());

    let resolve!: (v: string) => void;
    act(() => {
      toast.promise(new Promise<string>((r) => (resolve = r)), {
        loading: "Uploading",
        success: (v) => `Done ${v}`,
        error: "Oops",
      });
    });
    await screen.findByText("Uploading");
    await act(async () => resolve("file"));
    await screen.findByText("Done file");
  });

  it("applies toaster position and stack attributes", () => {
    render(<Toaster position="top-left" stack="collapsed" />);
    const region = screen.getByRole("region", { name: /notifications/i });
    expect(region.getAttribute("data-position")).toBe("top-left");
    expect(region.getAttribute("data-stack")).toBe("collapsed");
  });

  it("expands collapsed stack on hover", async () => {
    const user = userEvent.setup();
    render(<Toaster stack="collapsed" max={3} />);
    act(() => {
      toast("A", { duration: Infinity });
      toast("B", { duration: Infinity });
    });
    const region = screen.getByRole("region", { name: /notifications/i });
    expect(region.getAttribute("data-stack-expanded")).toBe("false");
    await user.hover(region);
    await waitFor(() =>
      expect(region.getAttribute("data-stack-expanded")).toBe("true"),
    );
  });

  it("shows progress track when enabled", async () => {
    render(<Toaster progress duration={5000} />);
    act(() => {
      toast.success("Progressing");
    });
    const item = await screen.findByRole("status");
    expect(item.getAttribute("data-progress")).toBe("true");
    expect(item.querySelector('[data-slot="toast-progress"]')).toBeTruthy();
  });

  it("lets per-toast options override toaster defaults", async () => {
    render(<Toaster showIndicator={false} animation="default" />);
    act(() => {
      toast.info("Override", {
        showIndicator: true,
        animation: "liquid",
        duration: Infinity,
      });
    });
    const item = await screen.findByRole("status");
    expect(item.getAttribute("data-indicator")).toBe("true");
    expect(item.getAttribute("data-animation")).toBe("liquid");
    expect(item.querySelector('[data-slot="toast-indicator"]')).toBeTruthy();
  });

  it("persists without auto-dismiss and can hide the close control", async () => {
    render(<Toaster persist closable={false} />);
    act(() => {
      toast.success("Sticky");
    });
    const item = await screen.findByRole("status");
    expect(item.textContent).toContain("Sticky");
    expect(
      screen.queryByRole("button", { name: "Dismiss notification" }),
    ).toBeNull();
    await new Promise((r) => setTimeout(r, 80));
    expect(screen.getByText("Sticky")).toBeTruthy();
  });

  it("renders custom content and expandable toggle", async () => {
    const user = userEvent.setup();
    render(<Toaster expandable />);
    act(() => {
      toast("Title", {
        description: "Hidden until expand",
        content: <span>Custom body</span>,
        duration: Infinity,
      });
    });
    await screen.findByText("Title");
    expect(screen.queryByText("Hidden until expand")).toBeNull();
    expect(screen.queryByText("Custom body")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Expand details" }));
    expect(await screen.findByText("Hidden until expand")).toBeTruthy();
    expect(screen.getByText("Custom body")).toBeTruthy();
  });
});

describe("ToastCustomizer", () => {
  it("updates config through onChange and the shared store", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <>
        <Toaster />
        <ToastCustomizer onChange={onChange} showFireButtons={false} />
      </>,
    );

    const region = screen.getByRole("region", { name: /notifications/i });
    expect(region.getAttribute("data-position")).toBe("bottom-right");

    await user.click(screen.getByRole("combobox", { name: "Position" }));
    await user.click(await screen.findByRole("option", { name: "Top left" }));

    await waitFor(() => {
      expect(onChange).toHaveBeenCalled();
      expect(region.getAttribute("data-position")).toBe("top-left");
    });
  });
});
