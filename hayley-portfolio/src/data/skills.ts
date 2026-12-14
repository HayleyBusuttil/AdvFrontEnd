export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "development",
    title: "Development",
    skills: [
      "React",
      "Python",
      "Vue.js",
      "TypeScript",
      "JavaScript",
      "HTML & CSS",
      "C#",
      "ASP.NET Core",
      "Flutter",
    ],
  },
  {
    id: "design",
    title: "Design & Research",
    skills: [
      "Figma",
      "UI/UX Design",
      "Prototyping",
      "User Research",
      "Usability Testing",
    ],
  },
  {
    id: "testing",
    title: "Testing & Tools",
    skills: [
      "Playwright",
      "GitHub",
      "Azure DevOps",
      "VS Code",
      "Visual Studio",
    ],
  },
  {
    id: "creative",
    title: "Creative Technology",
    skills: [
      "Unity",
      "XR Development",
      "Python",
      "3D Printing",
    ],
  },
];