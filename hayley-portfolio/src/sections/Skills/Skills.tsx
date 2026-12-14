import SkillCard from "../../components/SkillCard/SkillCard";
import { skillCategories } from "../../data/skills";

import styles from "./Skills.module.css";

function Skills() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <span>02 / Skill Set</span>
        <span aria-hidden="true">✦</span>
      </div>

      <h2 className={styles.heading}>
        The tools behind
        <em>the ideas.</em>
      </h2>

      <p className={styles.description}>
        A growing collection of technologies, creative tools and practices that
        help me bring ideas to life.
      </p>

      <div className={styles.grid}>
        {skillCategories.map((category, index) => (
          <SkillCard key={category.id} category={category} index={index} />
        ))}
      </div>

    </section>
  );
}

export default Skills;
