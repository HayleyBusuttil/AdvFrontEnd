import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import ThemeToggle from "./ThemeToggle";
import { renderWithProviders } from "../../test/test-utils";

describe("ThemeToggle", () => {
  it("switches from light to dark in the Redux store", async () => {
    const user = userEvent.setup();
    const { store } = renderWithProviders(<ThemeToggle />, {
      preloadedState: { theme: { mode: "light" } },
    });

    const toggle = screen.getByRole("button", { name: /dark mode/i });
    expect(toggle).toHaveAttribute("aria-pressed", "false");

    await user.click(toggle);

    expect(store.getState().theme.mode).toBe("dark");
    expect(toggle).toHaveAttribute("aria-pressed", "true");
  });

  it("starts pressed when the theme is already dark", () => {
    renderWithProviders(<ThemeToggle />, {
      preloadedState: { theme: { mode: "dark" } },
    });

    expect(screen.getByRole("button", { name: /dark mode/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
});
