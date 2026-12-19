import { ContactForm } from "./ContactForm";
import styles from "./ContactFormCard.module.css";

type ContactFormCardProps = {
  question?: string;
  className?: string;
  defaultInterest?: string;
  submitLabel?: string;
  onSuccess?: () => void;
};

export function ContactFormCard({
  question = "",
  className = "",
  defaultInterest,
  submitLabel,
  onSuccess,
}: ContactFormCardProps) {
  return (
    <div className={`${styles.card} ${className}`.trim()}>
      <div className={styles.shine} aria-hidden="true" />
      <ContactForm
        question={question}
        defaultInterest={defaultInterest}
        submitLabel={submitLabel}
        onSuccess={onSuccess}
      />
    </div>
  );
}
