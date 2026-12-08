import { useRef, type CSSProperties } from "react";
import { motion, useInView } from "motion/react";
import { CP_PROCESS, type ProcessStep } from "../../data/careerPaths";
import styles from "./CareerProcess.module.css";

const IN_VIEW = { once: true, amount: 0.35, margin: "0px 0px -12% 0px" } as const;

function ProcessRow({ step, index }: { step: ProcessStep; index: number }) {
  const rowRef = useRef<HTMLLIElement>(null);
  const inView = useInView(rowRef, IN_VIEW);
  const fromLeft = step.side === "left";
  const delay = index * 0.1;

  return (
    <li
      ref={rowRef}
      className={`${styles.row} ${step.side === "right" ? styles.rowRight : styles.rowLeft}`}
    >
      <motion.article
        className={styles.card}
        style={
          {
            "--accent": step.accent,
            "--border": step.border,
            "--fill": step.fill,
            "--num": step.numColor,
          } as CSSProperties
        }
        initial={{ opacity: 0, x: fromLeft ? -24 : 24 }}
        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: fromLeft ? -24 : 24 }}
        transition={{ duration: 0.5, delay }}
      >
        <div className={styles.iconBox}>
          <img src={step.icon} width={24} height={24} alt="" />
        </div>
        <div className={styles.cardBody}>
          <div className={styles.cardTitleRow}>
            <span className={styles.num}>{step.num}</span>
            <h3 className={styles.cardTitle}>{step.title}</h3>
          </div>
          <p className={styles.cardText}>{step.body}</p>
        </div>
      </motion.article>

      <div className={styles.spine} aria-hidden="true">
        <motion.span
          className={styles.spineDot}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.35, delay: delay + 0.05 }}
        >
          <img src={step.iconSmall} width={16} height={16} alt="" />
        </motion.span>
        {index < CP_PROCESS.length - 1 ? (
          <motion.span
            className={styles.spineLine}
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 0.4, delay: delay + 0.1 }}
            style={{ originY: 0 }}
          />
        ) : null}
      </div>

      <div className={styles.spacer} aria-hidden="true" />
    </li>
  );
}

export function CareerProcess() {
  return (
    <section className={styles.section} data-node-id="1012:2828">
      <div className={styles.inner}>
        <div className={styles.divider} />
        <header className={styles.header}>
          <p className={styles.eyebrow}>The Process</p>
          <h2 className={styles.title}>
            From zero to <span className={styles.gradient}>unstoppable.</span>
          </h2>
        </header>

        <ol className={styles.timeline}>
          {CP_PROCESS.map((step, index) => (
            <ProcessRow key={step.num} step={step} index={index} />
          ))}
        </ol>
      </div>
    </section>
  );
}
