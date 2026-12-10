import FeaturedProjects from '../../sections/FeaturedProjects/FeaturedProjects';
import Hero from '../../sections/Hero/Hero';
import Introduction from '../../sections/Introduction/Introduction';
import styles from './HomePage.module.css';

function HomePage() {
    return (
        <main className={styles.home}>
            <Hero />
            <Introduction />
            <FeaturedProjects />
        </main>
    );
}

export default HomePage;