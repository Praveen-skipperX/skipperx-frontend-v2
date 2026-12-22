import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import type { ContactFormValues } from "../../data/contact";
import { Button } from "../ui/Button";
import { FOOTER_LEGAL } from "../../data/footer";
import { ContactButton } from "./ContactButton";
import { PhoneField } from "./PhoneField";
import { SelectField } from "./SelectField";
import { TextField } from "./TextField";
import styles from "./ContactForm.module.css";
import { submitEnquiry } from "../../lib/submitEnquiry";

type FocusKey = keyof ContactFormValues | null;

function SendIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
      <path d="m21.854 2.147-10.94 10.939" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

type ContactFormProps = {
  brochure?: boolean;
  question?: string;
  defaultInterest?: string;
  submitLabel?: string;
  onSuccess?: () => void;
};

export function ContactForm({
  brochure = false,
  question = "",
  defaultInterest = "",
  submitLabel = "Submit",
  onSuccess,
}: ContactFormProps) {
  const prefix = brochure ? "brochure" : "contact";
  const [values, setValues] = useState<ContactFormValues>({
    firstName: "",
    interest: defaultInterest,
    phone: "",
    email: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [focused, setFocused] = useState<FocusKey>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError("");
    try {
      await submitEnquiry(values, question);
      setSubmitted(true);
      onSuccess?.();
    } catch {
      setError("We couldn’t confirm your submission. Your details are still here. Please try again, or email hello@skipperx.in if you’re unsure whether it went through.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <motion.div
        className={styles.success}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        role="status"
      >
        <div className={styles.successIcon}>
          <SendIcon />
        </div>
        <h3 className={styles.successTitle}>You&apos;re in the queue.</h3>
        <p className={styles.successCopy}>
          Our experts will reach out within 24 hours. Get ready to level up.
        </p>
      </motion.div>
    );
  }

  return (
    <form className={brochure ? `${styles.form} ${styles.brochure}` : styles.form} onSubmit={onSubmit} noValidate={false} aria-busy={submitting}>
      <div className={styles.row}>
        <TextField
          id={`${prefix}-first-name`}
          label={brochure ? "Full name" : "Full Name"}
          pattern={brochure ? ".*\\S.*" : undefined}
          type="text"
          name="firstName"
          autoComplete="name"
          placeholder={brochure ? "Enter your full name" : "Ranveer Singh"}
          required
          value={values.firstName}
          focused={focused === "firstName"}
          onChange={(event) =>
            setValues({ ...values, firstName: event.target.value })
          }
          onFocus={() => setFocused("firstName")}
          onBlur={() => setFocused(null)}
        />
        <SelectField
          id={`${prefix}-interest`}
          label={brochure ? "Enquiring about" : "What would you like to enquire about?"}
          value={values.interest}
          focused={focused === "interest"}
          onChange={(interest) => setValues({ ...values, interest })}
          onFocus={() => setFocused("interest")}
          onBlur={() => setFocused(null)}
        />
      </div>
      <div className={styles.rowBottom}>
        <PhoneField
          id={`${prefix}-phone`}
          label={brochure ? "Phone number" : "Phone No."}
          name="phone"
          placeholder="00000 00000"
          required
          maxLength={10}
          minLength={10}
          pattern="[0-9]{10}"
          value={values.phone}
          focused={focused === "phone"}
          onChange={(event) =>
            setValues({
              ...values,
              phone: event.target.value.replace(/\D/g, ""),
            })
          }
          onFocus={() => setFocused("phone")}
          onBlur={() => setFocused(null)}
        />
        <TextField
          id={`${prefix}-email`}
          label={brochure ? "Email address" : "E-mail"}
          type="email"
          name="email"
          autoComplete="email"
          placeholder={brochure ? "name@email.com" : "ranveersingh@email.com"}
          required
          value={values.email}
          focused={focused === "email"}
          onChange={(event) =>
            setValues({ ...values, email: event.target.value })
          }
          onFocus={() => setFocused("email")}
          onBlur={() => setFocused(null)}
        />
      </div>
      {brochure && (
        <p className={styles.privacy}>
          By sending, you agree to our <a href={FOOTER_LEGAL[0].href}>Privacy Policy</a>.
        </p>
      )}
      <div className={styles.actions}>
        {brochure ? (
          <Button type="submit" size="lg" disabled={submitting}>
            {submitting ? "Submitting…" : submitLabel}
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M2 8h12M9 3l5 5-5 5" />
            </svg>
          </Button>
        ) : (
          <ContactButton disabled={submitting}>{submitting ? "Submitting…" : submitLabel}</ContactButton>
        )}
        {error && <p className={styles.error} role="alert">{error}</p>}
        <div className={styles.note}>
          <ClockIcon />
          <p>Our experts revert back usually within 24 hours</p>
        </div>
      </div>
    </form>
  );
}
