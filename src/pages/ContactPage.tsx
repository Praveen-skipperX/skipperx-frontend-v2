import { useState } from "react";
import { ContactForm } from "../components/contact/ContactForm";
import { AnnouncementBanner } from "../components/layout/AnnouncementBanner";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { Badge } from "../components/ui/Badge";
import styles from "./ContactPage.module.css";

const QUESTIONS = [
  "Which program is right for me?",
  "What will I get after the course?",
  "Fees and payment",
  "Next batch dates",
] as const;

const CHANNELS = [
  {
    label: "WhatsApp",
    value: "+91 00000 00000",
    href: "https://wa.me/910000000000",
  },
  {
    label: "Call",
    value: "+91 00000 00000",
    href: "tel:+910000000000",
  },
  {
    label: "Email",
    value: "support@skipperx.in",
    href: "mailto:support@skipperx.in",
  },
] as const;

function UsersIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="7.2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 8.5V12l2.4 1.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ContactPage() {
  const [question, setQuestion] = useState("");

  return (
    <div className={`page ${styles.page}`}>
      <AnnouncementBanner />
      <Header />
      <main>
        <section className={styles.hero} aria-labelledby="contact-hero-title">
          <div className={styles.heroCopy}>
            <Badge pulse className={styles.badge}>Contact</Badge>
            <h1 id="contact-hero-title" className={styles.heroTitle}>
              Not sure where
              <br />
              to start?
              <span>Ask us anything.</span>
            </h1>
            <p className={styles.heroLede}>
              Not sure which program fits you, or what happens after you apply? Send us your question
              and our support team will get back to you.
            </p>
          </div>
          <div className={styles.promises}>
            <article className={styles.promise}>
              <span className={styles.promiseIcon}>
                <UsersIcon />
              </span>
              <div>
                <h2>You&apos;ll hear from our support team</h2>
                <p>A real person reads every message and replies.</p>
              </div>
            </article>
            <article className={styles.promise}>
              <span className={styles.promiseIcon}>
                <ClockIcon />
              </span>
              <div>
                <h2>Usually within 24 hours</h2>
                <p>Our experts revert to every enquiry within a day.</p>
              </div>
            </article>
          </div>
        </section>

        <section id="enquiry" className={styles.enquiry} aria-label="Send us your question">
          <div className={styles.desktopIntro}>
            <p className={styles.kicker}>Send a message</p>
            <h2>
              Send us your <span>question.</span>
            </h2>
            <p className={styles.lede}>
              Share your details and tell us what you want to know. Our team will reply with the answers.
            </p>
          </div>
          <div className={styles.mobileIntro}>
            <p className={styles.kicker}>Enroll</p>
            <h2>
              Your next chapter <span>starts here.</span>
            </h2>
            <p className={styles.lede}>
              Drop your details — our team will reach out with everything you need to begin.
            </p>
          </div>

          <div className={styles.questions}>
            <p>Popular questions</p>
            <div className={styles.chips} role="group" aria-label="Popular questions">
              {QUESTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={question === item ? styles.chipOn : styles.chip}
                  aria-pressed={question === item}
                  onClick={() => setQuestion(question === item ? "" : item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.card}>
            <ContactForm question={question} />
          </div>
        </section>

        <section className={styles.channels} aria-labelledby="contact-channels-title">
          <h2 id="contact-channels-title">Prefer to talk or message?</h2>
          <div className={styles.channelGrid}>
            {CHANNELS.map((channel) => (
              <a key={channel.label} className={styles.channel} href={channel.href}>
                <span>
                  <span className={styles.channelLabel}>{channel.label}</span>
                  <span className={styles.channelValue}>{channel.value}</span>
                </span>
                <ArrowIcon />
              </a>
            ))}
          </div>
          <p className={styles.hours}>Support hours: [add days and time]</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
