import { useEffect, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import { CP_PROCESS } from "../../data/careerPaths";
import styles from "./CareerProcess.module.css";

function useDesktopTimeline() {
  const [desktop, setDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 901px)").matches : true,
  );

  useEffect(() => {
    const query = window.matchMedia("(min-width: 901px)");
    const sync = () => setDesktop(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return desktop;
}

export function CareerProcess() {
  const desktop = useDesktopTimeline();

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
          {CP_PROCESS.map((step, index) => {
            const fromLeft = step.side === "left";
            const delay = index * 0.1;

            return (
            <li
              key={step.num}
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
                initial={{ opacity: 0, x: desktop ? (fromLeft ? -24 : 24) : 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: desktop ? delay : 0 }}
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
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: desktop ? delay + 0.05 : 0.05 }}
                >
                  <img src={step.iconSmall} width={16} height={16} alt="" />
                </motion.span>
                {index < CP_PROCESS.length - 1 ? (
                  <motion.span
                    className={styles.spineLine}
                    initial={desktop ? { scaleY: 0 } : false}
                    whileInView={desktop ? { scaleY: 1 } : undefined}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: delay + 0.1 }}
                    style={{ originY: 0 }}
                  />
                ) : null}
              </div>

              <div className={styles.spacer} aria-hidden="true" />
            </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
