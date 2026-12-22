import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import "../components/career/fonts.css";
import { AnnouncementBanner } from "../components/layout/AnnouncementBanner";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { ContactFormCard } from "../components/contact/ContactFormCard";
import { Button } from "../components/ui/Button";
import { FAQItem } from "../components/faq/FAQItem";
import { scrollToId } from "../lib/scrollToId";
import {
  FigmaAfterIcon,
  FigmaArrowIcon,
  FigmaChevronDown,
  FigmaDownloadIcon,
  FigmaGlanceIcon,
  FigmaReasonArt,
  FigmaRocket,
  FigmaWeekIcon,
} from "../components/uiux/FigmaMarks";
import {
  UIUX_AFTER,
  UIUX_AFTER_KIND,
  UIUX_LOGOS,
  UIUX_FAQS,
  UIUX_GLANCE,
  UIUX_INTEREST,
  UIUX_OTHERS,
  UIUX_REASONS,
  UIUX_ROLES,
  UIUX_TOOLS,
  UIUX_WEEK_STATS,
  UIUX_WEEKS,
  UIUX_WHY_STATS,
} from "../data/uiuxProgram";
import { TeachCarousel } from "../components/uiux/TeachCarousel";
import { BrochureDialog } from "../components/uiux/BrochureDialog";
import styles from "./UiuxProgramPage.module.css";

const ease = [0.16, 1, 0.3, 1] as const;
const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5, ease },
};

function WeekCard({ week, title, topics }: { week: string; title: string; topics: readonly string[] }) {
  return (
    <article className={`${styles.card} ${styles.weekCard}`}>
      <p className={styles.weekLabel}>{week}</p>
      <h3 className={styles.weekTitle}>{title}</h3>
      <ul className={styles.topics}>
        {topics.map((topic) => (
          <li key={topic}>
            <span className={styles.dot} aria-hidden="true" />
            {topic}
          </li>
        ))}
      </ul>
      <div className={styles.deliverables}>
        <span>
          <FigmaWeekIcon name="layers" />
          1 mini project
        </span>
        <span>
          <FigmaWeekIcon name="flag" />
          1 outcome goal
        </span>
      </div>
    </article>
  );
}

export function UiuxProgramPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [unlocked, setUnlocked] = useState(false);
  const [showBrochure, setShowBrochure] = useState(false);

  function openBrochure() {
    setShowBrochure(true);
  }

  function goApply(event?: { preventDefault: () => void }) {
    event?.preventDefault();
    scrollToId("contact");
  }

  return (
    <div className={`page ${styles.page}`}>
      <AnnouncementBanner />
      <Header />
      <main>
        <section className={styles.hero}>
          <div className={styles.inner}>
            <div className={styles.heroGrid}>
              <motion.div {...fadeUp}>
                <nav className={styles.crumb} aria-label="Breadcrumb">
                  <Link to="/career-paths">Career Paths</Link>
                  <span>/</span>
                  <span className={styles.crumbCurrent}>Hustlers</span>
                </nav>
                <h1 className={styles.heroTitle}>
                  UI/UX &amp; Creative
                  <br />
                  Design Pro
                </h1>
                <p className={styles.heroSub}>From Beginner to Product Designer!</p>
                <p className={styles.heroLede}>
                  A step-by-step journey from UX foundations to advanced design, prototyping, animation, and a standout portfolio that gets you hired.
                </p>
                <div className={styles.ctas}>
                  <Button variant="primary" size="lg" href="#contact" onClick={goApply}>
                    Apply Now
                    <FigmaArrowIcon className={styles.ctaIcon} />
                  </Button>
                  <Button variant="secondary" size="lg" aria-haspopup="dialog" onClick={openBrochure}>
                    Download brochure
                    <FigmaDownloadIcon className={styles.ctaIcon} />
                  </Button>
                </div>
                {unlocked && (
                  <p className={styles.confirmation} role="status">
                    Thanks! Your enquiry is in. <a href="#curriculum">View all 12 weeks</a>
                  </p>
                )}
              </motion.div>

              <motion.div className={styles.glance} {...fadeUp} transition={{ duration: 0.55, delay: 0.08, ease }}>
                <p className={styles.glanceTitle}>Program at a glance</p>
                <div className={styles.glanceGrid}>
                  {UIUX_GLANCE.map((item) => (
                    <div key={item.label} className={styles.glanceCard}>
                      <span className={styles.iconBox}>
                        <FigmaGlanceIcon name={item.icon} />
                      </span>
                      <div>
                        <p className={styles.glanceValue}>{item.value}</p>
                        <p className={styles.glanceLabel}>{item.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <div className={styles.whyGrid}>
              <motion.div {...fadeUp}>
                <h2 className={styles.whyTitle}>Great design is more than aesthetics. It solves real user problems.</h2>
                <p className={styles.whyBody}>
                  At SkipperX, we help aspiring designers master industry-standard UI/UX skills through hands-on learning, real-world projects and expert mentorship.
                </p>
                <div className={styles.whyStats}>
                  {UIUX_WHY_STATS.map((stat) => (
                    <div key={stat.label}>
                      <p className={styles.whyStatValue}>{stat.value}</p>
                      <p className={styles.whyStatLabel}>{stat.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
              <div className={styles.reasonGrid}>
                {UIUX_REASONS.map((reason, index) => (
                  <motion.article
                    key={reason.title}
                    className={`${styles.card} ${styles.reasonCard}`}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.06, ease }}
                  >
                    <div className={styles.reasonArt}>
                      <FigmaReasonArt kind={reason.kind} />
                    </div>
                    <h3 className={styles.reasonTitle}>{reason.title}</h3>
                    <p className={styles.reasonBody}>{reason.body}</p>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <div className={styles.outlookHead}>
              <motion.h2 className={styles.sectionTitle} {...fadeUp}>Every product needs designers.</motion.h2>
              <motion.p className={styles.outlookLede} {...fadeUp}>
                From startups to global enterprises, teams need designers who can create intuitive, user-friendly and engaging experiences. This program prepares you for roles like these.
              </motion.p>
            </div>
            <div className={styles.outlookNumbers}>
              <motion.article className={`${styles.card} ${styles.salaryCard}`} {...fadeUp}>
                <div className={styles.salaryTop}>
                  <span className={styles.iconBox}><FigmaGlanceIcon name="rupee" /></span>
                  <p>Average salary for UI/UX professionals in India</p>
                </div>
                <p className={styles.salaryValue}>₹8 LPA and above</p>
                <div className={styles.salaryBar} aria-hidden="true">
                  <motion.span className={styles.salaryFill} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease }} />
                </div>
                <p className={styles.salaryMin}>₹8 LPA</p>
              </motion.article>
              <div>
                <motion.article className={`${styles.card} ${styles.outlookStat}`} {...fadeUp}>
                  <span className={styles.iconBox}>
                    <FigmaGlanceIcon name="briefcase" />
                  </span>
                  <div>
                    <p className={styles.outlookStatValue}>50,000+</p>
                    <p className={styles.outlookStatLabel}>UI/UX job openings every year, India and global</p>
                  </div>
                </motion.article>
                <motion.article className={`${styles.card} ${styles.outlookStat}`} {...fadeUp}>
                  <span className={styles.iconBox}>
                    <FigmaGlanceIcon name="trend" />
                  </span>
                  <div>
                    <p className={styles.outlookStatValue}>25%+</p>
                    <p className={styles.outlookStatLabel}>Growth in product and UX roles</p>
                  </div>
                </motion.article>
              </div>
            </div>
            <div className={`${styles.card} ${styles.rolesBand}`}>
              <p className={styles.rolesLabel}>Roles you can grow into</p>
              <div className={styles.roles}>
                {UIUX_ROLES.map((role) => (
                  <span key={role} className={styles.chip}>{role}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section} id="curriculum">
          <div className={styles.inner}>
            <motion.div {...fadeUp}>
              <h2 className={styles.sectionTitle}>What you learn, week by week</h2>
              <p className={styles.sectionLede}>A step-by-step journey from UX foundations to advanced design, prototyping, animation and a standout portfolio.</p>
              <p className={styles.weekNote}>Every week ends with 1 mini project and 1 outcome goal. The full details are in the brochure.</p>
            </motion.div>
            <div className={styles.weekStats}>
              {UIUX_WEEK_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className={styles.weekStatValue}>{stat.value}</p>
                  <p className={styles.weekStatLabel}>{stat.label}</p>
                </div>
              ))}
            </div>
            <div className={styles.weekGrid}>
              {UIUX_WEEKS.slice(0, 3).map((week) => (
                <WeekCard key={week.week} {...week} />
              ))}
            </div>
            <AnimatePresence initial={false}>
              {unlocked ? (
                <motion.div
                  className={styles.weekGrid}
                  style={{ marginTop: 24, overflow: "hidden" }}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.45, ease }}
                >
                  {UIUX_WEEKS.slice(3).map((week) => (
                    <WeekCard key={week.week} {...week} />
                  ))}
                </motion.div>
              ) : (
                <div className={styles.lockedWrap}>
                  <div className={styles.lockedFade} aria-hidden="true">
                    <div className={styles.weekGrid}>
                      {UIUX_WEEKS.slice(3, 6).map((week) => (
                        <WeekCard key={week.week} {...week} />
                      ))}
                    </div>
                  </div>
                  <button type="button" className={styles.scrollMore} aria-label="Show remaining weeks" aria-haspopup="dialog" onClick={openBrochure}>
                    <FigmaChevronDown />
                  </button>
                </div>
              )}
            </AnimatePresence>
            <div className={`${styles.card} ${styles.brochureCta}`}>
              <div>
                <h3>Get the full 12-week plan</h3>
                <p role="status">{unlocked ? "Thanks! Your enquiry is in and all 12 weeks are unlocked." : "The brochure has every week, module and project in detail."}</p>
              </div>
              <Button variant="secondary" size="lg" aria-haspopup="dialog" onClick={openBrochure}>
                Download brochure
                <FigmaDownloadIcon className={styles.ctaIcon} />
              </Button>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <motion.div {...fadeUp}>
              <h2 className={styles.sectionTitle}>The tools you will use</h2>
              <p className={styles.sectionLede}>A design stack used by product teams to research, design, prototype and ship digital experiences.</p>
            </motion.div>
            <div className={styles.toolGrid}>
              {UIUX_TOOLS.map((tool, index) => (
                <motion.article
                  key={tool.name}
                  className={`${styles.card} ${styles.toolCard}`}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (index % 4) * 0.05, ease }}
                >
                  <div className={styles.toolTop}>
                    <span className={styles.toolLogo}>
                      <img src={UIUX_LOGOS[tool.name]} alt="" width={28} height={28} />
                    </span>
                    <span className={styles.toolTag}>{tool.tag}</span>
                  </div>
                  <h3 className={styles.toolName}>{tool.name}</h3>
                  <p className={styles.toolBody}>{tool.body}</p>
                </motion.article>
              ))}
            </div>
            <p className={styles.toolMore}>+ many more industry-relevant design and AI tools</p>
          </div>
        </section>

        <section className={`${styles.section} ${styles.difference}`}>
          <div className={styles.inner}>
            <div className={styles.diffCard}>
              <motion.div {...fadeUp}>
                <span className={styles.diffIcon} aria-hidden="true">
                  <FigmaRocket />
                </span>
                <h2 className={styles.diffHeadline}>You are not just learning Figma.</h2>
                <p className={styles.diffSub}>You are learning how to think, research and ship like a product designer.</p>
                <div className={styles.diffRule} />
                <p className={styles.diffLabel}>Others teach</p>
                <div className={styles.diffChips}>
                  {UIUX_OTHERS.map((item) => (
                    <span key={item} className={styles.chip}>{item}</span>
                  ))}
                </div>
              </motion.div>
              <div>
                <p className={`${styles.diffLabel} ${styles.diffLabelAccent}`}>This program teaches</p>
                <TeachCarousel />
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <motion.h2 className={styles.sectionTitle} {...fadeUp}>A certificate you can verify, and a community to grow with</motion.h2>
            <div className={styles.certWrap}>
              <motion.div className={styles.certificate} {...fadeUp}>
                <img className={styles.certImage} src="/uiux/certificate.png" alt="SkipperX sample certificate of training" />
              </motion.div>
              <p className={styles.certCaption}>Add it to your resume, LinkedIn and portfolio.</p>
            </div>
            <div className={styles.afterGrid}>
              {UIUX_AFTER.map((item, index) => (
                <motion.article
                  key={item.title}
                  className={`${styles.card} ${styles.afterCard}`}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05, ease }}
                >
                  <span className={styles.afterIcon} aria-hidden="true">
                    <FigmaAfterIcon kind={UIUX_AFTER_KIND[index]} />
                  </span>
                  <h3 className={styles.afterTitle}>{item.title}</h3>
                  <p className={styles.afterBody}>{item.body}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <div className={styles.faqGrid}>
              <motion.h2 className={styles.sectionTitle} {...fadeUp}>Common questions</motion.h2>
              <div className={styles.faqList}>
                {UIUX_FAQS.map((item, index) => (
                  <FAQItem
                    key={item.q}
                    item={item}
                    index={index}
                    open={openFaq === index}
                    onToggle={() => setOpenFaq(openFaq === index ? null : index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.apply}`} id="contact">
          <div className={styles.inner}>
            <motion.div className={styles.applyIntro} {...fadeUp}>
              <h2 className={styles.sectionTitle}>Start your UI/UX journey</h2>
              <p className={styles.sectionLede}>
                Fill in your details and our team will get in touch with the next steps.
              </p>
            </motion.div>
            <ContactFormCard
              className={styles.formCard}
              question="UI/UX & Creative Design Pro brochure"
              defaultInterest={UIUX_INTEREST}
              submitLabel="Apply and get brochure"
              onSuccess={() => setUnlocked(true)}
            />
          </div>
        </section>
      </main>
      {showBrochure && (
        <BrochureDialog
          onDismiss={() => setShowBrochure(false)}
          onSuccess={() => {
            setUnlocked(true);
            setShowBrochure(false);
          }}
        />
      )}
      <Footer />
    </div>
  );
}
