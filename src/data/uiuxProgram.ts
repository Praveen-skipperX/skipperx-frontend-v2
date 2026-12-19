export const UIUX_INTEREST = "UI/UX & Creative Design Pro";

export const UIUX_GLANCE = [
  { value: "12 weeks", label: "Duration", icon: "clock" },
  { value: "40+", label: "Live sessions", icon: "live" },
  { value: "6", label: "Design projects", icon: "projects" },
  { value: "Certified", label: "NSDC and Skill India recognised", icon: "award" },
  { value: "5 Jan 2027", label: "Next batch", icon: "calendar" },
  { value: "₹40,000", label: "Fees", icon: "rupee" },
] as const;

export const UIUX_WHY_STATS = [
  { value: "4.8", label: "Google rating" },
  { value: "50K+", label: "Mentees trained" },
  { value: "85%", label: "Career growth rate" },
] as const;

export const UIUX_REASONS = [
  {
    title: "Industry mentorship",
    body: "Learn from experienced UI/UX professionals.",
    kind: "mentor",
  },
  {
    title: "Hands-on projects",
    body: "Work on real-world design projects and case studies.",
    kind: "projects",
  },
  {
    title: "Future-ready skills",
    body: "Master Figma, UX research, wireframing and prototyping.",
    kind: "skills",
  },
  {
    title: "A portfolio that gets you hired",
    body: "Build 3 to 5 portfolio-ready UI/UX case studies.",
    kind: "portfolio",
  },
] as const;

export const UIUX_ROLES = [
  "Product Designer",
  "UX Designer",
  "UI Designer",
  "Interaction Designer",
  "Design System Specialist",
  "UX Researcher",
  "UX Writer",
] as const;

export const UIUX_WEEK_STATS = [
  { value: "40+", label: "Live sessions" },
  { value: "6", label: "Design projects" },
  { value: "10+", label: "Case studies" },
  { value: "3", label: "Design sprints" },
  { value: "3", label: "Portfolio projects" },
] as const;

export const UIUX_WEEKS = [
  {
    week: "Week 01",
    title: "Foundations of UI/UX + Design Thinking",
    topics: ["UI vs UX & why it matters", "Design Thinking & UX Process", "Intro to Figma & tools"],
  },
  {
    week: "Week 02",
    title: "User Research + Personas + UX Strategy",
    topics: ["User Research Methods", "Empathy Mapping & Personas", "Problem Statements"],
  },
  {
    week: "Week 03",
    title: "User Journeys + Information Architecture",
    topics: ["User Journey Maps & Flows", "Sitemap & IA", "Content Structuring"],
  },
  {
    week: "Week 04",
    title: "Wireframing & Low-Fidelity Design",
    topics: ["Lo-Fi & Mid-Fi Wireframes", "Layout Planning & Grids", "Mobile & Web Wireframing"],
  },
  {
    week: "Week 05",
    title: "Design Systems + Visual Design",
    topics: ["Typography, Color & Spacing", "Components & Variants", "Auto Layout & UI Kits"],
  },
  {
    week: "Week 06",
    title: "High-Fidelity UI Design + Prototyping",
    topics: ["Hi-Fi UI for Mobile & Web", "Interactive Prototypes", "Micro Interactions"],
  },
  {
    week: "Week 07",
    title: "Usability Testing + UX Analysis",
    topics: ["Usability Heuristics & UX Audits", "Prototype Testing (Maze)", "Feedback Analysis & Iteration"],
  },
  {
    week: "Week 08",
    title: "SaaS Product & Landing Page Design",
    topics: ["SaaS Product Design", "Landing Page Structure", "Conversion-focused UI"],
  },
  {
    week: "Week 09",
    title: "Advanced Prototyping & Animation",
    topics: ["Smart Animate & Interactions", "Jitter video & Lottie", "Dribbble-style Motion Shots"],
  },
  {
    week: "Week 10",
    title: "Portfolio Case Studies + Branding",
    topics: ["Behance Case Study Design", "Dribbble Presentation", "Personal Branding & Resume"],
  },
  {
    week: "Week 11",
    title: "Portfolio Project Sprint",
    topics: ["End-to-End Product Design", "UX Documentation & UI Polish", "Mentor Reviews & Strategy"],
  },
  {
    week: "Week 12",
    title: "Final Portfolio + Career Preparation",
    topics: ["Portfolio Finalization", "Mock Interviews & Freelancing", "Career Roadmap in UI/UX"],
  },
] as const;

export const UIUX_TOOLS = [
  { name: "Figma", tag: "Core tool", body: "UI design, components, auto layout, prototyping and handoff", color: "#A259FF" },
  { name: "FigJam", tag: "Core tool", body: "Whiteboarding, user journey maps, affinity diagrams and brainstorming", color: "#A259FF" },
  { name: "Notion", tag: "Planning", body: "UX documentation, case study writing and research organisation", color: "#FFFFFF" },
  { name: "Maze", tag: "Testing", body: "Prototype testing, usability studies and quantitative UX research", color: "#0C3DF4" },
  { name: "Jitter.video", tag: "Motion", body: "Micro-interactions, animated UI components and motion design", color: "#FF5C00" },
  { name: "Lottie", tag: "Animation", body: "Exporting animations for apps and web, integrating with Figma", color: "#00DDB3" },
  { name: "Claude AI", tag: "AI", body: "UX writing, content strategy, design critique and ideation workflows", color: "#D97757" },
  { name: "Midjourney", tag: "AI", body: "Moodboarding, visual exploration and AI-assisted concept generation", color: "#FFFFFF" },
  { name: "Webflow", tag: "Publishing", body: "No-code web publishing for portfolio and landing page projects", color: "#146EF5" },
  { name: "Hotjar", tag: "Analytics", body: "Heatmaps, session recording and real-user behaviour analysis", color: "#FF3C00" },
  { name: "Canva Pro", tag: "Presentation", body: "Presentation design, case study decks and social portfolio assets", color: "#00C4CC" },
  { name: "Zeplin", tag: "Handoff", body: "Handing designs over to developers", color: "#FDBD39" },
] as const;

export const UIUX_LOGOS: Record<string, string> = {
  Figma: "/uiux/logos/figma.svg",
  FigJam: "/uiux/logos/figjam.svg",
  Notion: "/uiux/logos/notion.svg",
  Maze: "/uiux/logos/maze.svg",
  "Jitter.video": "/uiux/logos/jitter.svg",
  Lottie: "/uiux/logos/lottie.svg",
  "Claude AI": "/uiux/logos/claude.svg",
  Midjourney: "/uiux/logos/midjourney.svg",
  Webflow: "/uiux/logos/webflow.svg",
  Hotjar: "/uiux/logos/hotjar.svg",
  "Canva Pro": "/uiux/logos/canva.svg",
  Zeplin: "/uiux/logos/zeplin.svg",
};

export const UIUX_AFTER_KIND = ["nsdc", "dice", "crew", "career", "mentor"] as const;

export const UIUX_OTHERS = ["Tools", "Tutorials", "Button placement"] as const;

export const UIUX_TEACH = [
  { title: "Thinking", line: "Design Thinking and the UX process", art: "thinking" },
  { title: "Research", line: "User research methods, empathy mapping and personas", art: "research" },
  { title: "Systems", line: "Typography, color, components and auto layout", art: "systems" },
  { title: "Craft", line: "High-fidelity UI, interactive prototypes and micro interactions", art: "craft" },
  { title: "Delivery", line: "Portfolio case studies, mock interviews and a career roadmap", art: "delivery" },
] as const;

export const UIUX_AFTER = [
  {
    title: "Recognised by NSDC and Skill India",
    body: "Official recognition from the Government of India, showing the program meets national standards for skill development.",
  },
  {
    title: "Unique SkipperX DiceID",
    body: "Every certificate has a DiceID that recruiters and employers can use to verify it online.",
  },
  {
    title: "Learn with the crew",
    body: "Work on real-world challenges with your peers and grow together through practical, team-based learning.",
  },
  {
    title: "Career growth circle",
    body: "Be part of a network that helps you find job opportunities, collaborations and freelance gigs.",
  },
  {
    title: "Mentor talks",
    body: "Join live sessions with top mentors and industry leaders, ask questions, and move forward faster.",
  },
] as const;

export const UIUX_FAQS = [
  {
    q: "Do I need design experience to join?",
    a: "No. The program starts from the basics in Week 1: UI vs UX, design thinking and an intro to Figma.",
  },
  {
    q: "How long is the program?",
    a: "12 weeks. You get 40+ live sessions, 6 design projects and a weekly mini project plus an outcome goal.",
  },
  {
    q: "Which tools will I use?",
    a: "Figma and FigJam as the core stack, plus Notion, Maze, Jitter.video, Lottie, Claude AI, Midjourney, Webflow, Hotjar, Canva Pro and Zeplin.",
  },
  {
    q: "Will I get a certificate?",
    a: "Yes. The certificate is recognised by NSDC and Skill India, and every one has a unique SkipperX DiceID that employers can verify online.",
  },
  {
    q: "What will I have at the end?",
    a: "A hire-ready portfolio with 3 to 5 UI/UX case studies, 10+ case studies across the program, mock interviews and a career roadmap.",
  },
  {
    q: "What are the fees and when does the next batch start?",
    a: "Fees are ₹40,000. The next batch starts on 5 Jan 2027. Submit the form and the brochure downloads with the full 12-week plan.",
  },
  {
    q: "Who can apply?",
    a: "Beginners through career switchers who want to become product designers. No prior design experience is required if you show up committed.",
  },
] as const;
