import JourneyTimeline from "../../sections/JourneyTimeline/JourneyTimeline";
import styles from "./Journey.module.css";

function JourneyPage() {
  return (
    <main id="main-content" className={styles.page} tabIndex={-1}>
      <JourneyTimeline headingLevel="h1" />
    </main>
  );
}

export default JourneyPage;
