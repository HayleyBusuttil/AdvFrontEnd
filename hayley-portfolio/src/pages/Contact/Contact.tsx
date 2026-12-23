import Contact from "../../sections/Contact/Contact";
import styles from "./Contact.module.css";

function ContactPage() {
  return (
    <main id="main-content" className={styles.page} tabIndex={-1}>
      <Contact headingLevel="h1" />
    </main>
  );
}

export default ContactPage;
