import Hero from '../../sections/Hero/Hero';
import styles from './HomePage.module.css';

function HomePage() {
    return (
        <main className={styles.home}>
            <Hero />
        </main>
    );
}

export default HomePage;