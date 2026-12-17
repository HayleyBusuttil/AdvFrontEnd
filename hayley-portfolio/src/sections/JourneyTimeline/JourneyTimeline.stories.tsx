import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";

import JourneyTimeline from "./JourneyTimeline";

const meta = preview.meta({
  title: "Sections/JourneyTimeline",
  component: JourneyTimeline,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    // Own frame in Docs, so the GSAP scroll animation starts correctly
    docs: { story: { inline: false, height: "900px" } },
  },
});

// Default: first item open
export const Default = meta.story();

// Active state: open the second item, the first one closes
export const SecondItemOpen = meta.story({
  play: async ({ canvas, userEvent }) => {
    const buttons = canvas.getAllByRole("button");

    await userEvent.click(buttons[1]);

    await expect(buttons[1]).toHaveAttribute("aria-expanded", "true");
    await expect(buttons[0]).toHaveAttribute("aria-expanded", "false");
  },
});

export const Dark = meta.story({
  globals: { theme: "dark" },
});

export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
});

export const Tablet = meta.story({
  globals: { viewport: { value: "tablet", isRotated: false } },
});
