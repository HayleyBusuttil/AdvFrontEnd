import FeaturedProjects from '../../sections/FeaturedProjects/FeaturedProjects';
import Hero from '../../sections/Hero/Hero';
import Introduction from '../../sections/Introduction/Introduction';
import JourneyTimeline from '../../sections/JourneyTimeline/JourneyTimeline';
import Contact from '../../sections/Contact/Contact';
import styles from './HomePage.module.css';


function HomePage() {
    return (
        <main className={styles.home}>
            <Hero />
            <Introduction />
            <FeaturedProjects />
            <JourneyTimeline />
            <Contact />
        </main>
    );
}

export default HomePage;