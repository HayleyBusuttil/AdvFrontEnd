import { fn } from "storybook/test";

import preview from "../../../.storybook/preview";

import ProjectFilters from "./ProjectFilters";

const meta = preview.meta({
  title: "Components/ProjectFilters",
  component: ProjectFilters,
  tags: ["autodocs"],
  args: {
    categories: ["All", "Web Development", "UI/UX Design", "Creative Technology"],
    activeCategory: "All",
    // fn() records clicks in the Actions panel, so you can see onSelect fire
    onSelect: fn(),
  },
});

// Default: "All" selected
export const Default = meta.story();

// Active state: another category selected
export const WebDevelopmentSelected = meta.story({
  args: { activeCategory: "Web Development" },
});

// Different props: fewer categories
export const TwoCategories = meta.story({
  args: { categories: ["All", "Creative Technology"] },
});

export const Hover = meta.story({
  parameters: { pseudo: { hover: true } },
});

export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
});
