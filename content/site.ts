/**
 * SINGLE SOURCE OF TRUTH for every piece of copy on the site.
 *
 * Every component imports its text from here, nothing is hardcoded in the
 * JSX. To update the site, edit only this file.
 *
 * Search this file for "TODO" to see the few fields that still need input.
 *
 * House rule: no em dashes in visible copy. Use a period, comma, colon or parentheses.
 */

export const media = {
  // Hero portrait (headshot1, cropped above the belt), background removed so the code symbols can sit behind and in front of you.
  portrait: "/images/v3/ali-portrait-1.webp",
  // The short silent loop of you working (cut from raw-assets/workingVid.mp4).
  video: "/video/at-work.mp4",
  videoPoster: "/images/v3/at-work-poster.jpg",
  // The AI twin's chat bubble: head and shoulders from raw-assets/ai-avatar.jpeg, background removed.
  avatar: "/images/v3/ai-twin-avatar.jpg",
  // Opens the Work section.
  desk: "/images/v3/at-desk.jpg",
};

export const personal = {
  name: "Ali Hassan",
  firstName: "Ali",
  role: "Software Engineer",
  tagline: "Software engineer building full-stack products, automations, and AI systems.",
  email: "alihassan060104@gmail.com",
  location: "Lahore, Pakistan",
  availability: "Available for new projects",
  // The PDF lives at /public/Ali-Hassan-CV.pdf. While cv is empty the "Download CV" buttons stay hidden.
  cv: "/Ali-Hassan-CV.pdf",
  // Shown as icons in the Contact section and the footer. Entries with an empty url are hidden.
  // `icon` must be one of: linkedin, x, instagram, github.
  social: [
    { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/ali-hassan-03b930224" },
    { label: "X", icon: "x", url: "https://x.com/alihassan23" },
    // Hidden for now (empty url). Add a professional handle to show it again.
    { label: "Instagram", icon: "instagram", url: "" },
    { label: "GitHub", icon: "github", url: "https://github.com/Ali-hassan23" },
  ] as { label: string; icon: "linkedin" | "x" | "instagram" | "github"; url: string }[],
};

export const cta = {
  // Used everywhere: nav, hero, work, contact. Keep this one label consistent.
  label: "Start a Project",
  cv: "View Resume",
};

// The top navigation. `id` must match a section id below.
export const nav = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "experience", label: "Experience" },
];

export const hero = {
  greeting: "Hi, I'm Ali.",
  headline: "I build software that does real work.",
  sub: "Software engineer with 3 years of experience, building web apps, automations and AI systems for teams in the US and Europe. I take an idea from first sketch to something people use every day.",
  workLink: "See my work",
  // Small tags that float in front of your portrait. Keep them short.
  chips: ["AI agents" , "Workflows", "Automations"],
};

export const about = {
  label: "About",
  heading: "Engineer by trade. Builder by habit.",
  paragraphs: [
    "I'm a software engineer at Cloudpacer in Lahore, where I work on an AI SaaS product. Before that I freelanced for two years, building products, automations and AI systems for clients who needed something that worked, not a slide deck.",
    "I like the whole stack: the interface people touch, the logic behind it, and the quiet automations that save a team hours every week. I work remotely with clients across US and European time zones, and I take on a limited number of freelance projects alongside my day job. Most of my days look like this clip.",
  ],
  facts: [
    { label: "Based in", value: "Lahore, Pakistan" },
    { label: "Right now", value: "Software Engineer at Cloudpacer" },
    { label: "Works with", value: "US and EU clients, remote" },
    { label: "Working since", value: "2024" },
    { label: "Focus", value: "Full-stack, AI systems, automation" },
  ],
  windowTitle: "ali@desk ~ %",
};

export type Service = {
  layer: string; // the small label on the stacked planes behind this section
  title: string;
  need: string; // the visitor's problem, in their words
  deliver: string; // what you build for it
};

export const servicesSection = {
  label: "Services",
  heading: "How I can help.",
  sub: "Four things I build. Most projects need more than one.",
};

// Listed top plane first.
export const services: Service[] = [
  {
    layer: "Interface",
    title: "Web Development",
    need: "You need a site or web app that's fast, looks the part, and turns visitors into customers.",
    deliver: "Full-stack websites and web apps in Next.js and React, built to last past launch day.",
  },
  {
    layer: "Logic",
    title: "Software Engineering",
    need: "You have a process that lives in spreadsheets and people's heads.",
    deliver: "Custom software, dashboards, and internal tools shaped around how your team actually works.",
  },
  {
    layer: "Flow",
    title: "Automation Systems",
    need: "Your team loses hours every week to copy, paste, and follow-up.",
    deliver: "Automations that connect your tools and run the repetitive work on their own.",
  },
  {
    layer: "Intelligence",
    title: "AI Systems",
    need: "You want AI doing real work in your business, not just a chat window.",
    deliver: "AI agents and LLM features wired into your data and workflows, with a human in the loop where it matters.",
  },
];

export const workSection = {
  label: "Selected work",
  heading: "Things I've built.",
  sub: "Five projects, from AI copilots to automations that run on their own.",
  closing: "Have something like this in mind?",
};

export type CaseStudy = {
  slug: string;
  name: string;
  kind: string; // short fact label shown above the name
  oneLiner: string;
  problem: string;
  approach: string;
  stack: string[];
  outcome: string;
  links: {
    live?: string;
    repo?: string;
  };
  image: string; // path under /public
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "azton",
    name: "Azton",
    kind: "Web app · AI agency",
    oneLiner: "A site for an AI agency with a built-in free audit that estimates the hours a business could win back.",
    problem: "Visitors couldn't tell which AI service fit their business before booking a call.",
    approach: "A self-serve audit, a five-question fit check, and service pages that explain each offer in plain terms.",
    stack: ["Next.js", "Anthropic", "Vercel", "RAG"],
    outcome: "A first read in about ten minutes, with no sales call needed.",
    links: { live: "https://azton.vercel.app" },
    image: "/images/projects/azton.jpeg",
  },
  {
    slug: "autorad",
    name: "AutoRad",
    kind: "AI system · Healthcare demo",
    oneLiner: "An AI copilot that drafts structured chest X-ray reports for radiologists to review and sign.",
    problem: "Radiologists lose hours to repetitive report writing on routine scans.",
    approach: "A demo that turns chest X-ray scans into structured reports (Findings, Impression, Recommendations) using GenAI, Transformers and a RAG system. A clinician always reviews and signs.",
    stack: ["Next.js", "RAG", "LLM API", "Transformers", "CNNs"],
    outcome: "A working demo of a clinician-in-the-loop reporting workflow.",
    links: {},
    image: "/images/projects/autorad.jpeg",
  },
  {
    slug: "comsats-plus",
    name: "Comsats Plus",
    kind: "Web app · Education",
    oneLiner: "An installable campus companion for COMSATS University Lahore students.",
    problem: "Students hunted the campus for a free room and worked out their GPA by hand.",
    approach: "A free web app with four tools: a live room finder, a GPA and CGPA calculator, a campus memory map, and professor reviews.",
    stack: ["Next.js", "Supabase", "PWA", "Vercel"],
    outcome: "8,000+ active users, the figure shown on the live site.",
    links: { live: "https://comsatsplus.com" },
    image: "/images/projects/comsats-plus-live.jpeg",
  },
  {
    slug: "seo-blog-automation",
    name: "SEO Engine",
    kind: "Automation · Content",
    oneLiner: "An AI pipeline that researches, writes, optimizes and publishes SEO blog content on its own.",
    problem: "Keeping a blog fresh takes research, writing and publishing time most teams don't have.",
    approach: "News monitoring, keyword strategy, AI drafting, metadata, FAQs and thumbnails, then auto-publish to the CMS.",
    stack: ["n8n", "LLM API", "CMS", "Webhooks", "S3 Containers"],
    outcome: "Live for clients, publishing continuously with no manual steps.",
    links: {},
    image: "/images/projects/seo-blog-automation.jpeg",
  },
  {
    slug: "voice-agent",
    name: "Receptionist Voice Agent",
    kind: "AI agent · Scheduling",
    oneLiner: "An AI agent that books appointments end to end: availability, booking, confirmation.",
    problem: "Booking appointments by hand eats hours every week.",
    approach: "A webhook-driven agent that checks the calendar, books or suggests times, updates records and confirms by email.",
    stack: ["n8n", "OpenAI", "Google Calendar API"],
    outcome: "Live for several clients, handling routine bookings with nobody touching them.",
    links: {},
    image: "/images/projects/voice-agent.jpeg",
  },
];

export const process = {
  label: "Process",
  heading: "How I work.",
  sub: "The same four steps on every project, big or small.",
  steps: [
    { title: "Understand", text: "We talk through the problem, the people it affects, and what done looks like." },
    { title: "Design", text: "I map the system and the screens before any code, so there are no surprises later." },
    { title: "Build", text: "Short cycles with working previews you can click, not status reports." },
    { title: "Ship", text: "Launch, hand-over, and support while it settles into real use." },
  ],
};

export type ExperienceEntry = {
  org: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  current?: boolean;
};

export const experienceSection = {
  label: "Experience",
  heading: "Where I've worked.",
  stackLabel: "Tools I use most",
};

export const experience: ExperienceEntry[] = [
  {
    org: "Cloudpacer",
    role: "Software Engineer",
    period: "May 2026 to present",
    location: "Lahore, Pakistan",
    summary: "Working on an AI SaaS product.",
    current: true,
  },
  {
    org: "Freelance",
    role: "Software Engineer (Full-Stack and AI)",
    period: "2024 to 2026",
    location: "Remote",
    summary: "Delivered full-stack products, automations, and AI systems for clients as an independent freelancer.",
  },
];

export const techStack: string[] = [
  "Next.js",
  "Claude",
  "TypeScript",
  "Python",
  "PostgreSQL",
  "n8n",
  "OpenAI",
  "LangChain",
  "Pinecone",
  "Supabase",
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string; // their role and company
};

export const testimonialsSection = {
  label: "Kind words",
  heading: "What clients say.",
};

// Real client quotes only. The section stays hidden while this list is empty. Never add a made-up quote.
export const testimonials: Testimonial[] = [
  {
    quote: "It was nice working with Ali, he helped us learn a lot and gave us the best ideas to make our system better.",
    name: "Uzmaan",
    // TODO: add Uzmaan's company if you want it shown.
    role: "Lead Developer",
  },
];

export const contact = {
  label: "Contact",
  heading: "Let's build something.",
  sub: "Tell me what you're building and where it's stuck. I reply within a day or two.",
  // TODO: switch to the new professional email once it exists (also personal.email above).
  recipientEmail: "alihassan060104@gmail.com",
  emailLabel: "Or email me",
  fields: {
    name: "Name",
    email: "Email",
    projectType: "What are you building?",
    message: "Where is it stuck?",
  },
  sending: "Sending",
};

const aboutMe = "I am a software developer, I am 22 years old, I am skilled with AI systems, automations, and full stack development. I have worked on SaaS softwares and AI applications. I am open to work and help people develop their ideas. "