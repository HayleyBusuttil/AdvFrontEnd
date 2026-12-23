import chefnotesImage from "../assets/images/projects/chefnotes.webp";
import nibblebuddyImage from "../assets/images/projects/nibblebuddy.webp";
import lostInTheWoodsImage from "../assets/images/projects/lost-in-the-woods.webp";
import studynestImage from "../assets/images/projects/studynest.webp";
import printtechImage from "../assets/images/projects/printtech-vr.webp";

export type ProjectCategory = "Web Development" | "UI/UX Design" | "Creative Technology";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  technologies: string[];
  image?: string;
  liveURL?: string;
  linkLabel?: string; // button text for liveURL; defaults to "View Live Project"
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
    technologies: ["React", "UI/UX", "Figma"],
    liveURL: "https://antheamuscat.github.io/lost-in-the-woods/",
    featured: true,
  },
  {
    id: "studynest",
    title: "StudyNest",
    image: studynestImage,
    category: "Web Development",
    description:
      "A calm study hub for students: modules, deadlines with countdowns, notes and a focus timer, all saved in the browser.",
    technologies: ["React", "React Router", "JavaScript", "Vite"],
    liveURL: "https://hayleybusuttil.github.io/StudyNest/",
    featured: true,
  },
  {
    id: "printtech-vr",
    title: "PrintTech VR",
    image: printtechImage,
    category: "Creative Technology",
    description:
      "A VR training simulation built in Unity that walks users through operating a Bambu Lab A1 3D printer, with interactive controls and live print progress.",
    technologies: ["Unity", "XR", "Training Design"],
    liveURL: "https://youtu.be/BcIgEJ7Dx4A",
    linkLabel: "Watch Gameplay", // a VR game can't run in the browser, so this links to a video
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
