import preview from "../../../.storybook/preview";
import { expect, fn } from "storybook/test";

import NavigationMenu from "./NavigationMenu";

const meta = preview.meta({
  title: "Components/NavigationMenu",
  component: NavigationMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: { story: { inline: false, height: "520px" } },
  },
  // fn() records calls in the Actions panel, so you can see onClose / onEscape fire
  args: {
    isOpen: true,
    onClose: fn(),
    onEscape: fn(),
  },
});

// Default: menu open
export const Open = meta.story();

// Closed: hidden and inert (not reachable by keyboard)
export const Closed = meta.story({
  args: { isOpen: false },
  play: async ({ canvasElement }) => {
    const menu = canvasElement.querySelector("#editorial-menu");
    await expect(menu).toHaveAttribute("inert");
  },
});

// Active state: on the /projects page, the Projects link is highlighted
export const ActiveLink = meta.story({
  parameters: { route: "/projects" },
});

// Hover state on the links
export const LinkHover = meta.story({
  parameters: { pseudo: { hover: true } },
});

// Interaction test: Escape calls onEscape
export const EscapeKey = meta.story({
  play: async ({ args, userEvent }) => {
    await userEvent.keyboard("{Escape}");
    await expect(args.onEscape).toHaveBeenCalled();
  },
});

export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
});
