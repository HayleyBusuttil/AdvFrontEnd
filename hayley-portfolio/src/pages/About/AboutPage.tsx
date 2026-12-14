import AboutIntro from "../../sections/AboutIntro/AboutIntro";
import Skills from "../../sections/Skills/Skills";
import styles from "./AboutPage.module.css";

function AboutPage() {
  return (
    <main className={styles.page}>
      <AboutIntro />
      <Skills />
    </main>
  );
}

export default AboutPage;