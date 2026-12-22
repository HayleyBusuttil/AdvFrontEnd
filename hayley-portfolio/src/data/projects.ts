import chefnotesImage from "../assets/images/projects/chefnotes.webp";
import nibblebuddyImage from "../assets/images/projects/nibblebuddy.webp";
import lostInTheWoodsImage from "../assets/images/projects/lost-in-the-woods.webp";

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
    id: "lost-in-the-woods",
    title: "Lost in the Woods",
    image: lostInTheWoodsImage,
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
  {
    id: "chefnotes",
    title: "ChefNotes",
    image: chefnotesImage,
    category: "Web Development",
    description:
      "A recipe app that keeps all your recipes in one place: browse, search, add your own and cook step by step.",
    technologies: ["Vue", "JavaScript", "CSS"],
    liveURL: "https://hayleybusuttil.github.io/chefnotes/",
    featured: true,
  },
  {
    id: "nibblebuddy",
    title: "NibbleBuddy",
    image: nibblebuddyImage,
    category: "Creative Technology",
    description:
      "A dashboard for a smart IoT cat feeder that recognises each cat, tracks food freshness and logs every visit.",
    technologies: ["HTML", "Tailwind CSS", "JavaScript", "IoT"],
    liveURL: "https://hayleybusuttil.github.io/nibblebuddy/",
    featured: true,
  },
];
