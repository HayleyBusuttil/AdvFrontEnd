import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { journeyItems } from '../../data/journey';

import styles from '../JourneyTimeline/JourneyRimeline.module.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function JourneyTimeline() {
    const sectionRef = useRef<HTMLElement>(null);
    const [activeId, setActiveId] = useState<string | null>(
        journeyItems[0].id
    );
    const toggleItem = (id: string) => {
        setActiveId(current => current === id ? null : id);
    };

    // Entrance animation
    useGSAP(() => {

        if (window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches) return;

        gsap.from(`.${styles.reveal}`, {
            opacity: 0,
            y: 40,
            duration: 0.8,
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
            id="journey"
            ref={sectionRef}
            className={styles.journey}
            aria-labelledby="journey-heading"
            tabIndex={-1}
        >

            {/* Section header */}
            <div className={`${styles.header} ${styles.reveal}`}>
                <span>03 / The Journey</span>
                <span aria-hidden="true">✦</span>
            </div>

            <div className={styles.content}>

                {/* Section introduction */}
                <div className={`${styles.introduction} ${styles.reveal}`}>
                    <h2 id="journey-heading" className={styles.heading}>
                        Always
                        <em>becoming.</em>
                    </h2>

                    <p>
                        Every experience has shaped the way I
                        think, design and develop.
                    </p>

                    <p>
                        A journey of curiosity, creativity
                        and continuous learning.
                    </p>

                    <Link
                        to="/about"
                        className={styles.aboutLink}
                    >
                        More about me
                        <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>

                </div>

                {/* Interactive timeline */}
                <div className={styles.timeline}>

                    {journeyItems.map((item, index) => {
                        const isActive = activeId === item.id;

                        return (
                            <article
                                key={item.id}
                                className={`
                                    ${styles.timelineItem}
                                    ${styles.reveal}
                                    ${isActive ? styles.active : ''}
                                `}
                            >

                                <span
                                    className={styles.marker}
                                    aria-hidden="true"
                                />

                                <button
                                    type="button"
                                    className={styles.itemButton}
                                    onClick={() => toggleItem(item.id)}
                                    aria-expanded={isActive}
                                    aria-controls={`journey-${item.id}`}
                                >

                                    <div className={styles.itemHeading}>

                                        <span className={styles.period}>
                                            {String(index + 1).padStart(2, '0')}
                                            {' / '}
                                            {item.period}
                                        </span>

                                        <h3>{item.title}</h3>

                                        <span className={styles.organisation}>
                                            {item.organisation}
                                        </span>

                                    </div>

                                    {isActive ? (
                                        <Minus
                                            size={22}
                                            aria-hidden="true"
                                        />
                                    ) : (
                                        <Plus
                                            size={22}
                                            aria-hidden="true"
                                        />
                                    )}

                                </button>

                                <div
                                    id={`journey-${item.id}`}
                                    className={styles.details}
                                    inert={!isActive}
                                >

                                    <div className={styles.detailsInner}>
                                        <p>{item.description}</p>
                                        <div className={styles.skills}>

                                            {item.skills.map(skill => (
                                                <span key={skill}>
                                                    {skill}
                                                </span>
                                            ))}

                                        </div>
                                    </div>
                                </div>
                            </article>
                        );
                    })}

                </div>
            </div>

            {/* Section footer */}
            <div className={styles.footer}>
                Learning · Growing · Creating
            </div>

        </section>
    );
}

export default JourneyTimeline;