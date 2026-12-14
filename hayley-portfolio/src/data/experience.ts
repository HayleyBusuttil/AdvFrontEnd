export interface ExperienceItem {
  id: string;
  category: string;
  organisation: string;
  role: string;
  description: string;
  skills: string[];
}

export const experienceItems: ExperienceItem[] = [
  {
    id: "mita",
    category: "Professional Experience",
    organisation: "MITA",
    role: "Software Development & Testing",
    description:
      "Gaining practical industry experience through automated software testing, user interface design and the development of internal tools. Working within a professional environment has strengthened my technical, collaborative and problem-solving skills.",
    skills: [
      "Playwright",
      "React",
      "Azure DevOps",
      "UI/UX",
      "Software Testing",
    ],
  },
  {
    id: "mcast",
    category: "Higher Education",
    organisation: "MCAST",
    role: "BSc (Hons) Creative Computing",
    description:
      "Currently in my final year, exploring software development, creative technologies, interactive applications and user experience research. My studies allow me to combine technical knowledge with creative thinking.",
    skills: [
      "Web Development",
      "Programming",
      "XR Development",
      "UX Research",
    ],
  },
  {
  id: "component-labs",
  category: "Practical Experience",
  organisation: "Component Labs",
  role: "Creative Design & 3D Printing",
  description:
    "Assisting with creative projects and 3D printing to gain practical experience in product design and additive manufacturing. This opportunity allows me to develop my creative and technical skills, explore new design techniques and gain a better understanding of customer requirements.",
  skills: [
    "3D Printing",
    "Product Design",
    "Creative Problem Solving",
    "Attention to Detail",
  ],
},
];