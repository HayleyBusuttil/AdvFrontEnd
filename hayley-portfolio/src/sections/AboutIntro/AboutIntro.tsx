import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";

import portrait from "../../assets/images/Hayley_portrait.png";
import styles from "./AboutIntro.module.css";

function AboutIntro() {
  return (
    <section className={styles.intro}>
      <div className={styles.header}>
        <span>01 / Behind the Screen</span>
        <span aria-hidden="true">✦</span>
      </div>

      <div className={styles.content}>
        <div className={styles.textContent}>
          <h1 className={styles.heading}>
            More than
            <em>just lines</em>
            <em>of code.</em>
          </h1>

          <p className={styles.lead}>
            Hi, I'm Hayley! I'm a curious and creative individual who loves
            bringing ideas to life through design and technology. 
          </p>

          <p className={styles.description}>
            I'm currently in my final year of a BSc (Hons) in Creative Computing
            at MCAST, alongside gaining practical industry experience at MITA.
            These experiences have helped me discover my interest in front-end
            development and user experience, particularly in creating digital
            experiences that are both visually engaging and intuitive to use.
          </p>

          <p className={styles.description}>
            Beyond the screen, my creativity extends to design, 3D printing and
            hands-on projects. I enjoy experimenting with new ideas, challenging
            myself and exploring different ways to turn imagination into
            reality. I'm always looking for opportunities to learn, grow and
            create something meaningful.
          </p>

          <div className={styles.actions}>
            <Link to="/projects" className={styles.projectLink}>
              Explore my work
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className={styles.portrait}>
          <img src={portrait} alt="Portrait of Hayley Busuttil" />

          <div className={styles.caption}>
            <MapPin size={14} aria-hidden="true" />
            Based in Malta
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutIntro;
