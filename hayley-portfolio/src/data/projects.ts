export type ProjectCategory = "Web Development" | "UI/UX Design" | "Creative Technology";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  technologies: string[];
  image?: string;
  liveURL?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "ecommerce-ux",
    title: "E-Commerce UX",
    category: "Web Development",
    description:
      "Exploring guided, exploratory and hybrid interaction models in e-commerce web applications.",
    technologies: ["React", "TypeScript", "UX Research"],
    featured: true,
  },
  {
    id: "lost-in-the-woods",
    title: "Lost in the Woods",
    category: "UI/UX Design",
    description:
      "An atmospheric adventure game website concept focused on mystery, exploration and storytelling.",
    technologies: ["Figma", "UI/UX", "Prototyping"],
    liveURL: "https://antheamuscat.github.io/lost-in-the-woods/",
    featured: true,
  },
  {
    id: "printtech-vr",
    title: "PrintTech VR",
    category: "Creative Technology",
    description:
      "A virtual reality training application concept designed to teach users how to operate a 3D printer.",
    technologies: ["Unity", "XR", "Training Design"],
    featured: true,
  },
  //need to find teh actual code.. placholders so far
];
