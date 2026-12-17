import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";

import ThemeToggle from "./ThemeToggle";

const meta = preview.meta({
  title: "Components/ThemeToggle",
  component: ThemeToggle,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
});

// Default state: light theme, not pressed
export const Light = meta.story({
  globals: { theme: "light" },
});

// Active state: dark theme, so the toggle is pressed (aria-pressed="true")
export const Dark = meta.story({
  globals: { theme: "dark" },
});

// Hover state, forced by the pseudo-states addon
export const Hover = meta.story({
  parameters: { pseudo: { hover: true } },
});

// Interaction test: clicking the toggle updates Redux and aria-pressed
export const ClickToSwitch = meta.story({
  globals: { theme: "light" },
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("button", { name: /dark mode/i });
    await expect(toggle).toHaveAttribute("aria-pressed", "false");

    await userEvent.click(toggle);

    await expect(toggle).toHaveAttribute("aria-pressed", "true");
  },
});

// Small phone screen
export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
});
