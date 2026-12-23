import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useLocation } from "react-router-dom";

import Navbar from "./Navbar";
import { renderWithProviders } from "../../test/test-utils";

// Tiny helper that prints the current URL, so the test can check where a link went.
function LocationDisplay() {
  const location = useLocation();
  return <div data-testid="location">{location.pathname + location.hash}</div>;
}

describe("Navbar", () => {
  it("opens the menu and navigates when a link is clicked", async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <>
        <Navbar />
        <LocationDisplay />
      </>,
      { route: "/about" },
    );

    const menuButton = screen.getByRole("button", { name: /menu/i });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");

    await user.click(screen.getByRole("link", { name: /contact/i }));

    expect(screen.getByTestId("location")).toHaveTextContent("/#contact");
    expect(menuButton).toHaveAttribute("aria-expanded", "false"); // menu closed after navigating
  });

  it("closes the menu with the Escape key", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Navbar />);

    const menuButton = screen.getByRole("button", { name: /menu/i });
    await user.click(menuButton);
    await user.keyboard("{Escape}");

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("goes to the home page when the logo is clicked", async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <>
        <Navbar />
        <LocationDisplay />
      </>,
      { route: "/projects" },
    );

    // The logo's alt text is "Hayley Busuttil — Home"
    await user.click(screen.getByRole("link", { name: /hayley busuttil/i }));

    expect(screen.getByTestId("location")).toHaveTextContent(/^\/$/);
  });
});
