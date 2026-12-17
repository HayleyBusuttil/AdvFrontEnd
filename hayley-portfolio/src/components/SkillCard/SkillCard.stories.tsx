import preview from "../../../.storybook/preview";

import SkillCard from "./SkillCard";
import { skillCategories } from "../../data/skills";

const meta = preview.meta({
  title: "Components/SkillCard",
  component: SkillCard,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 320 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    category: skillCategories[0],
    index: 0,
  },
});

// Default: Development (longest list)
export const Development = meta.story();

// Different props: each category shows a different icon
export const Design = meta.story({
  args: { category: skillCategories[1], index: 1 },
});

export const Testing = meta.story({
  args: { category: skillCategories[2], index: 2 },
});

// Edge case: an unknown category falls back to the code icon
export const UnknownCategory = meta.story({
  args: {
    category: { id: "other", title: "Something New", skills: ["One skill"] },
    index: 4,
  },
});

export const Hover = meta.story({
  parameters: { pseudo: { hover: true } },
});

export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
});
