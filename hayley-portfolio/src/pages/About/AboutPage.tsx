import AboutIntro from "../../sections/AboutIntro/AboutIntro";
import Skills from "../../sections/Skills/Skills";
import Experience from "../../sections/Experience/Experience";
import styles from "./AboutPage.module.css";

function AboutPage() {
  return (
    <main className={styles.page}>
      <AboutIntro />
      <Skills />
      <Experience />
    </main>
  );
}

export default AboutPage;