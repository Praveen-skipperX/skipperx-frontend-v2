import { useLayoutEffect, useRef } from "react";
import { ContactForm } from "../contact/ContactForm";
import { UIUX_INTEREST } from "../../data/uiuxProgram";
import styles from "./BrochureDialog.module.css";

type Props = {
  onDismiss: () => void;
  onSuccess: () => void;
};

export function BrochureDialog({ onDismiss, onSuccess }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const element = dialog.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    return () => {
      element.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="brochure-title"
      aria-describedby="brochure-description"
      className={styles.dialog}
      onCancel={onDismiss}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
    >
      <div className={styles.content}>
        <button className={styles.close} type="button" aria-label="Close" onClick={onDismiss}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M5 5l10 10M5 15 15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <h2 id="brochure-title">Start your UI/UX journey</h2>
        <p id="brochure-description">
          Fill in your details to unlock the full 12-week plan. Our team will get in touch with the next steps.
        </p>
        <ContactForm
          brochure
          question="UI/UX & Creative Design Pro brochure"
          defaultInterest={UIUX_INTEREST}
          submitLabel="Get the brochure"
          onSuccess={() => {
            if (dialog.current?.open) onSuccess();
          }}
        />
      </div>
    </dialog>
  );
}
