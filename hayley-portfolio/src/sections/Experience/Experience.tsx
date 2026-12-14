import { BriefcaseBusiness, GraduationCap, Box } from "lucide-react";

import { experienceItems } from "../../data/experience";
import styles from "./Experience.module.css";

const experienceIcons = {
  mita: BriefcaseBusiness,
  mcast: GraduationCap,
  "component-labs": Box,
};

function Experience() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <span>03 / Experience & Education</span>
        <span aria-hidden="true">✦</span>
      </div>

      <h2 className={styles.heading}>
        Learning
        <em>by doing.</em>
      </h2>

      <p className={styles.introduction}>
        The experiences that continue to shape my approach to design,
        development and problem-solving.
      </p>

      <div className={styles.experienceList}>
        {experienceItems.map((item, index) => {
          const Icon =
            experienceIcons[item.id as keyof typeof experienceIcons] ||
            BriefcaseBusiness;

          return (
            <article key={item.id} className={styles.experienceItem}>
              <div className={styles.category}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{item.category}</span>
              </div>

              <div className={styles.details}>
                <h3>{item.organisation}</h3>

                <p className={styles.role}>{item.role}</p>

                <p className={styles.description}>{item.description}</p>

                <ul className={styles.skills}>
                  {item.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.icon}>
                <Icon size={28} aria-hidden="true" />
              </div>
            </article>
          );
        })}
      </div>

    </section>
  );
}

export default Experience;
