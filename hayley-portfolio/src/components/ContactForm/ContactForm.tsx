import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../store/hooks"; 
import { resetContactStatus, submitContact } from "../../store/contactSlice";
import { validateContact } from "../../utils/validateContact"; 
import type { ContactFormErrors } from "../../utils/validateContact"; 
import styles from "./ContactForm.module.css";

const emptyForm = { name: "", email: "", subject: "", message: "" };

function ContactForm() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.contact.status);
  const error = useAppSelector((state) => state.contact.error);

  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState<ContactFormErrors>({});

  const isSending = status === "loading"; 

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined })); 
    if (status !== "idle") dispatch(resetContactStatus()); 
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateContact(formData);
    setErrors(validationErrors);

    const firstInvalid = Object.keys(validationErrors)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus(); // move keyboard users to the problem
      return;
    }

    const result = await dispatch(submitContact(formData));
    if (submitContact.fulfilled.match(result)) {
      setFormData(emptyForm);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="name">Full Name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Full name"
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          disabled={isSending}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && (
          <p id="name-error" className={styles.error}>
            {errors.name}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Email address"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
          disabled={isSending}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && (
          <p id="email-error" className={styles.error}>
            {errors.email}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="subject">Subject</label>
        <input
          id="subject"
          name="subject"
          type="text"
          placeholder="What's it about?"
          value={formData.subject}
          onChange={handleChange}
          disabled={isSending}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "subject-error" : undefined}
        />
        {errors.subject && (
          <p id="subject-error" className={styles.error}>
            {errors.subject}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="message">Your Message</label>
        <textarea
          id="message"
          name="message"
          placeholder="Tell me more..."
          rows={6}
          value={formData.message}
          onChange={handleChange}
          disabled={isSending}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className={styles.error}>
            {errors.message}
          </p>
        )}
      </div>

      <button type="submit" className={styles.submitButton} disabled={isSending}>
        {isSending ? "Sending..." : "Send Message"}
        <ArrowUpRight size={20} aria-hidden="true" />
      </button>

      <p aria-live="polite" className={styles.success}>
        {status === "succeeded" && "Thank you! Your message has been sent."}
      </p>

      {status === "failed" && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}
    </form>
  );
}

export default ContactForm;
