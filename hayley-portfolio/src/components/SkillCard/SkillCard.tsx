import { Code2, PenTool, Terminal, Box } from "lucide-react";

import type { SkillCategory } from "../../data/skills";
import styles from "./SkillCard.module.css";

interface SkillCardProps {
  category: SkillCategory;
  index: number;
}

const categoryIcons = {
  development: Code2,
  design: PenTool,
  testing: Terminal,
  creative: Box,
};

function SkillCard({ category, index }: SkillCardProps) {
  const Icon =
    categoryIcons[category.id as keyof typeof categoryIcons] || Code2;

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <Icon size={28} aria-hidden="true" />
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>

      <h3 className={styles.title}>{category.title}</h3>

      <ul className={styles.skills}>
        {category.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </article>
  );
}

export default SkillCard;
