import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";

import PageLoader from "./PageLoader";

const meta = preview.meta({
  title: "Components/PageLoader",
  component: PageLoader,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    // Screen readers are told the page is loading
    await expect(canvas.getByRole("status")).toHaveTextContent("Loading");
  },
});

export const Dark = meta.story({
  globals: { theme: "dark" },
});

export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
});
