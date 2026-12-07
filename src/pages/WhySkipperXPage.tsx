import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import '../components/career/fonts.css';
import { Header } from '../components/layout/Header';
import { AnnouncementBanner } from '../components/layout/AnnouncementBanner';
import { Footer } from '../components/layout/Footer';
import { Contact } from '../components/sections/Contact';
import { SkillIndiaLogo } from '../components/accreditation/Logos';
import { Testimonials } from '../components/sections/Testimonials';
import { FAQ_ITEMS } from '../data/faq';
import s from './WhySkipperXPage.module.css';

const asset = (name: string, ext = "webp") => `/why-skipperx/${name}.${ext}`;
const principles = [
  ['building', 'Learn by building', 'Every week ends with something shipped — a landing page, a prototype, a pitch, a paying client. Theory only shows up when you need it.'],
  ['practitioners', 'Taught by practitioners', 'Founders, engineers and freelancers who’ve done the work teach the work. You learn the shortcuts, the mistakes and the real numbers.'],
  ['feedback', 'Feedback, not grades', 'Live sessions and mentor reviews replace multiple-choice quizzes. Your work gets critiqued the way it would in the real world.'],
  ['community', 'A community that stays', 'Cohort-mates become co-founders, clients and collaborators. The network keeps working long after the last session.'],
];
const comparison = [
  ['Who teaches', 'Instructors who explain', 'Practitioners who’ve built something real'],
  ['What you ship', 'Quizzes and completion badges', 'Real projects that go into your portfolio'],
  ['The certificate', 'A PDF anyone can claim', 'NSDC and Skill India recognised, verifiable online with a unique DiceID'],
  ['When you’re stuck', 'A forum post and a long wait', 'Live sessions and mentor reviews'],
  ['After the course', 'It ends and you’re on your own', 'An active community and career support that continue after you finish'],
];
const tracks = [
  ['entrepreneurs', 'Entrepreneurs', 'You have an idea and want to turn it into revenue.', '#ff6b6b'],
  ['innovators', 'Innovators', 'You want to build with drones, AI and hardware - not just read about it.', '#00d4ff'],
  ['hustlers', 'Hustlers', 'You want skills that pay — freelancing, sales, content — fast.', '#a855f7'],
];
const faqs = [
  FAQ_ITEMS[0],
  { q: 'How is SkipperX different from other online courses?', a: 'You learn by building real projects, with live mentor reviews and feedback from practitioners. Your work becomes your portfolio, and your cohort remains a community after the program.' },
  { q: 'Who teaches the programs?', a: 'Founders, engineers and freelancers who have done the work teach the programs, sharing practical experience, feedback and real-world examples.' },
  FAQ_ITEMS[2],
  { q: 'What will I walk out with?', a: 'Real projects for your portfolio, practical skills, a recognised certificate and a community of mentors and fellow builders.' },
  FAQ_ITEMS[4], FAQ_ITEMS[5], FAQ_ITEMS[6],
];
function Label({ children }: { children: React.ReactNode }) { return <span className={s.label}>● {children}</span>; }
function Check() { return <span className={s.check} aria-hidden="true">✓</span>; }

const manifestoWords = [
  { text: 'Skip', tone: 'muted', x: -60, y: -40 },
  { text: 'the', tone: 'muted', x: 40, y: 35 },
  { text: 'lectures.', tone: 'muted', x: -50, y: 30 },
  { text: 'Ship', tone: 'solid', x: 55, y: -35 },
  { text: 'the', tone: 'solid', x: -45, y: 45 },
  { text: 'work.', tone: 'accent', x: 0, y: -55 },
  { text: 'Learn', tone: 'muted', x: -55, y: 30 },
  { text: 'from', tone: 'muted', x: 50, y: -40 },
  { text: 'people', tone: 'muted', x: -35, y: -30 },
  { text: 'who', tone: 'muted', x: 60, y: 40 },
  { text: 'already', tone: 'muted', x: -45, y: -35 },
  { text: 'have.', tone: 'muted', x: 40, y: 50 },
] as const;

function Manifesto() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduceMotion) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      setVisible(true);
      observer.disconnect();
    }, { threshold: 0.6, rootMargin: '0px 0px -32% 0px' });
    observer.observe(section);
    return () => observer.disconnect();
  }, [reduceMotion]);

  return <section ref={sectionRef} className={s.manifesto} aria-label="Skip the lectures. Ship the work. Learn from people who already have.">
    <motion.p
      initial={reduceMotion ? false : 'hidden'}
      animate={reduceMotion || visible ? 'show' : 'hidden'}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.045 } },
      }}
    >
      {manifestoWords.map((word, index) => <motion.span
        key={`${word.text}-${index}`}
        className={word.tone === 'accent' ? s.manifestoAccent : word.tone === 'solid' ? s.manifestoEmphasis : s.manifestoMuted}
        variants={{
          hidden: { opacity: 0, filter: 'blur(10px)', x: word.x, y: word.y, scale: 0.75 },
          show: { opacity: 1, filter: 'blur(0px)', x: 0, y: 0, scale: 1 },
        }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >{word.text}</motion.span>)}
    </motion.p>
  </section>;
}

function TeachingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const intro = introRef.current;
    const root = stackRef.current;
    if (!intro || !root) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const layoutTop = (el: HTMLElement) => {
      let y = 0;
      let node: HTMLElement | null = el;
      while (node) {
        y += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      return y;
    };
    let frame = 0;
    const update = () => {
      frame = 0;
      const items = [...root.querySelectorAll<HTMLElement>('[data-stack]')];
      if (reduce) {
        intro.style.transform = '';
        items.forEach(card => { card.style.transform = ''; });
        return;
      }
      const scroller = document.scrollingElement ?? document.documentElement;
      const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom ?? 92;
      const stickAt = headerBottom + 8;
      const limit = layoutTop(root) + root.offsetHeight;
      const place = (el: HTMLElement, target: number) => {
        const shift = Math.round(Math.min(Math.max(0, scroller.scrollTop + target - layoutTop(el)), Math.max(0, limit - layoutTop(el) - el.offsetHeight)));
        const next = shift ? `translateY(${shift}px)` : '';
        if (el.style.transform !== next) el.style.transform = next;
      };
      if (window.innerWidth >= 768) place(intro, stickAt);
      else if (intro.style.transform) intro.style.transform = '';
      items.forEach((card, index) => place(card, stickAt + index * 12));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    const scroller = document.scrollingElement ?? document.documentElement;
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <section className={`${s.container} ${s.teaching}`} ref={sectionRef}>
    <div className={s.teachingIntro} ref={introRef}>
      <Label>How we teach</Label>
      <h2>Four ideas behind<br />every program</h2>
      <p>Whichever track you choose, these principles shape how each week is designed, taught and reviewed.</p>
      <Link className={s.button} to="/career-paths">Find your track <span>→</span></Link>
    </div>
    <div className={s.principles} ref={stackRef}>
      {principles.map(([image, title, description], index) => <div key={title} className={s.principleStack} data-stack style={{ '--stack-index': index + 1 } as CSSProperties}>
        <article className={s.principle}>
          <img loading="lazy" decoding="async" src={asset(`teach-${image}`)} alt={title} />
          <div><span className={s.number}>0{index + 1}</span><h3>{title}</h3><p>{description}</p></div>
        </article>
      </div>)}
    </div>
  </section>;
}

function ChevronDownIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>;
}

function WhyFAQItem({ item, index, open, onToggle }: { item: typeof faqs[number]; index: number; open: boolean; onToggle: () => void }) {
  const panelId = `why-faq-panel-${index}`;
  const buttonId = `why-faq-button-${index}`;

  return <article className={s.faqItem}>
    <button id={buttonId} className={s.faqTrigger} type="button" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
      <span className={`${s.faqQuestion} ${open ? s.faqQuestionOpen : ''}`}>{item.q}</span>
      <motion.span className={`${s.faqIcon} ${open ? s.faqIconOpen : ''}`} animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.24, ease: 'easeOut' }}>
        <ChevronDownIcon />
      </motion.span>
    </button>
    <motion.div id={panelId} role="region" aria-labelledby={buttonId} aria-hidden={!open} className={s.faqPanel} initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }} transition={{ duration: 0.28, ease: 'easeOut' }}>
      <p>{item.a}</p>
    </motion.div>
  </article>;
}

export function WhySkipperXPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  return <div className={`page ${s.page}`}>
    <AnnouncementBanner /><Header />
    <main>
      <section className={`${s.container} ${s.hero}`} id="why">
        <div className={s.heroCopy}><Label>Why SkipperX</Label>
          <h1>School taught you<br />to remember.<br /><em>We teach you to build.</em></h1>
          <p>SkipperX is a learn-by-doing school for entrepreneurs, innovators and hustlers.<br />No rote, no filler — just real projects, real mentors, and skills that compound.</p>
          <div className={s.actions}><a className={s.button} href="#contact">Request a Call Back <span>→</span></a><Link className={s.textLink} to="/career-paths">Explore Programs <span>→</span></Link></div>
        </div>
        <div className={s.heroPhotos}><img src={asset('hero-classroom')} alt="A live classroom session" fetchPriority="high" decoding="async" /><img src={asset('hero-team')} alt="Students collaborating on a project" decoding="async" /><img src={asset('hero-library')} alt="Builders working together in a library" decoding="async" /></div>
      </section>
      <Manifesto />
      <section className={`${s.container} ${s.comparison}`}><Label>Side by side</Label><h2>Typical online course vs SkipperX</h2>
        <div className={s.tableWrap}><table><thead><tr><th aria-label="Comparison criterion" /><th>Typical course</th><th>SkipperX</th></tr></thead><tbody>{comparison.map(([title, typical, skipper]) => <tr key={title}><th scope="row">{title}</th><td>{typical}</td><td><div><Check />{skipper}</div></td></tr>)}</tbody></table></div>
      </section>
      <TeachingSection />
      <section className={`${s.container} ${s.cohort}`} id="community"><div className={s.sectionHead}><div><Label>Inside SkipperX</Label><h2>What a cohort feels like</h2></div><p>Live builds, honest critiques, late-night launches and demo days with people who get it.</p></div>
        <div className={s.gallery}>{[['cohort-demo-days', 'Demo days'], ['cohort-live-builds', 'Live build sessions'], ['cohort-mentor-reviews', 'Mentor reviews'], ['cohort-meetups', 'Cohort meetups']].map(([image, title]) => <figure key={image}><img loading="lazy" decoding="async" src={asset(image)} alt={title} /><figcaption>{title}</figcaption></figure>)}</div>
      </section>
      <section className={`${s.container} ${s.recognition}`}><Label>Recognition</Label><h2>Officially <em>Recognised.</em> Globally Credible.</h2><div className={s.credentials}>
        <article><Check /><h3>NSDC &amp; Skill India recognized</h3><p>Official recognition from the Government of India, meeting national standards for skill development.</p><div className={s.logos}><div><img loading="lazy" decoding="async" src={asset('recognition-nsdc', 'png')} alt="National Skill Development Corporation" /></div><div><SkillIndiaLogo /></div></div></article>
        <article><Check /><h3>Built for the real world</h3><p>A credential that works beyond the classroom - recognised where it matters.</p><ul><li>Recognised by 500+ hiring partners across India.</li><li>DiceID lets any recruiter verify your skills online in seconds.</li></ul></article>
        <article><Check /><h3>Google &amp; Startup India certified</h3><p>Recognized by Google for Education and Startup India — credentials that carry weight beyond the classroom.</p><div className={s.logos}><div><img loading="lazy" decoding="async" src={asset('recognition-startup-india', 'png')} alt="Startup India" /></div><div><img loading="lazy" decoding="async" src={asset('recognition-google', 'png')} alt="Google for Education Partner" /></div></div></article>
      </div></section>
      <Testimonials id="student-voices" header={<div className={s.sectionHead}><div><Label>Student voices</Label><h2>Don’t take our word for it.</h2></div><p>These aren't success stories we picked. They're the kind of outcomes that happen when you stop studying for exams and start training for real life.</p></div>} />
      <section className={`${s.container} ${s.tracks}`} id="programs"><Label>Is this for you?</Label><h2>Built for three kinds of people</h2><div className={s.trackGrid}>{tracks.map(([key, title, description, color]) => <article key={key} style={{ '--accent': color } as CSSProperties}><img loading="lazy" decoding="async" src={asset(`track-${key}`)} alt={`${title} track`} /><div><span className={s.trackLine} /><h3>{title}</h3><p>{description}</p><Link to={`/career-paths#${key}`}>See Programs <span>→</span></Link></div></article>)}</div></section>
      <section className={`${s.container} ${s.faq}`}><div className={s.sectionHead}><div><Label>Questions? Answered.</Label><h2>Before you <em>apply.</em></h2></div><p>We get it — committing to a program is a real decision. These are the questions every serious applicant asks. If yours isn't here, we're one message away.</p></div><div className={s.questions}>{faqs.map((item, index) => <WhyFAQItem key={item.q} item={item} index={index} open={openFaq === index} onToggle={() => setOpenFaq(openFaq === index ? null : index)} />)}</div><a className={s.button} href="#contact">Still have questions? Talk to us <span>→</span></a></section>
      <Contact />
    </main><Footer />
  </div>;
}

