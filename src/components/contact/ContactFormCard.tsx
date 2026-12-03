import { ContactForm } from "./ContactForm";
import styles from "./ContactFormCard.module.css";

type ContactFormCardProps = {
  question?: string;
  className?: string;
};

export function ContactFormCard({ question = "", className = "" }: ContactFormCardProps) {
  return (
    <div className={`${styles.card} ${className}`.trim()}>
      <div className={styles.shine} aria-hidden="true" />
      <ContactForm question={question} />
    </div>
  );
}
