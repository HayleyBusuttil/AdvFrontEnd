import { ArrowUpRight } from 'lucide-react';
import styles from './ContactForm.module.css';

function ContactForm() {
    return (
        <form
            className={styles.form}
            onSubmit={event => event.preventDefault()}
        >

            <div className={styles.field}>
                <label htmlFor="name">Full Name</label>
                <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Full name"
                    autoComplete="name"
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="email">Email Address</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Email address"
                    autoComplete="email"
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="subject">Subject</label>
                <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="What's it about?"
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="message">Your Message</label>
                <textarea
                    id="message"
                    name="message"
                    placeholder="Tell me more..."
                    rows={6}
                />
            </div>

            <button type="submit" className={styles.submitButton}>
                Send Message
                <ArrowUpRight size={20} aria-hidden="true" />
            </button>

        </form>
    );
}

export default ContactForm;