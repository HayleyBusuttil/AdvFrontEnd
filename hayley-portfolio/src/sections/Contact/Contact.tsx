import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import styles from '../Contact/Contact.module.css';
import ContactForm from '../../components/ContactForm/ContactForm';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function ContactCTA() {
    const sectionRef = useRef<HTMLElement>(null);

    useGSAP(() => {

        if (window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches) return;

        gsap.from(`.${styles.reveal}`, {
            opacity: 0,
            y: 40,
            duration: 0.9,
            stagger: 0.15,
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
                once: true
            }
        });

    }, { scope: sectionRef });

    return (
        <section
            id="contact"
            ref={sectionRef}
            className={styles.contact}
            aria-labelledby="contact-heading"
            tabIndex={-1}
        >

            {/* Section header */}
            <div className={`${styles.header} ${styles.reveal}`}>
                <span>04 / Get In Touch</span>
                <span aria-hidden="true">✦</span>
            </div>

            {/* Decorative elements */}
            <div className={styles.decorations} aria-hidden="true">
                <div className={styles.largeRing} />
                <div className={styles.smallRing} />
                <div className={styles.dot} />
                <span className={styles.sparkle}>✦</span>
            </div>

            {/* Main content */}
            <div className={styles.content}>
                <div className={styles.textContent}>
                    <h2 id="contact-heading" className={`${styles.heading} ${styles.reveal}`}>
                        Let's create
                        <em>something</em>
                        <em>together.</em>
                    </h2>

                    <p className={`${styles.description} ${styles.reveal}`}>
                        Have a project in mind, an opportunity
                        to share, or simply want to connect?
                        I'd love to hear from you.
                    </p>

                </div>

                <div className={styles.formContainer}>
                    <ContactForm />
                </div>
            </div>

            {/* Section footer */}
            <div className={styles.footer}>
                <span>Based in Malta</span>
                <span>Design · Develop · Create</span>
            </div>
        </section>
    );
}

export default ContactCTA;