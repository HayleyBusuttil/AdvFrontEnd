import preview from "../../../.storybook/preview";

import ProjectCard from "./ProjectCard";
import { projects } from "../../data/projects";
import sampleImage from "../../assets/images/malta-scrapbook.png";

const meta = preview.meta({
  title: "Components/ProjectCard",
  component: ProjectCard,
  tags: ["autodocs"],
  // Give the card a realistic width, like in the gallery
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 380 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    project: projects[0],
    index: 0,
  },
});

// Default: no image, so the placeholder with the title shows
export const Default = meta.story();

// Different props: a project with an image
export const WithImage = meta.story({
  args: {
    project: { ...projects[0], image: sampleImage },
  },
});

// Different props: another category and position in the list
export const CreativeTechnology = meta.story({
  args: {
    project: projects[2],
    index: 2,
  },
});

// Edge case: long text and many technologies
export const LongContent = meta.story({
  args: {
    project: {
      ...projects[1],
      title: "A Much Longer Project Title That Wraps Onto Two Lines",
      description:
        "A longer description to check that the card still looks good when there is a lot of text. ".repeat(
          3,
        ),
      technologies: ["React", "TypeScript", "Redux", "Vite", "GSAP", "Vitest", "Storybook"],
    },
  },
});

// Hover state: image zoom and arrow animation
export const Hover = meta.story({
  args: {
    project: { ...projects[0], image: sampleImage },
  },
  parameters: { pseudo: { hover: true } },
});

export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
});
