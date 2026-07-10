// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to personalize your entire portfolio.
// Every component reads from here — no need to touch component code
// unless you want to change layout or animations.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Alex Rivera",
  role: "Full-Stack Software Developer",
  tagline:
    "I build fast, accessible, and thoughtfully-engineered products — from database to pixel.",
  location: "Faisalabad, Pakistan",
  email: "hello@alexrivera.dev",
  resumeUrl: "/resume.pdf",
  social: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    twitter: "https://twitter.com/yourusername",
  },
  availability: "Open to new opportunities",
};

export const stats = [
  { label: "years_experience", value: "4+" },
  { label: "projects_shipped", value: "32" },
  { label: "companies_worked_with", value: "9" },
  { label: "coffee_consumed_L", value: "∞" },
];

export const about = {
  bio: [
    "I'm a software developer who enjoys the full stack — designing schemas, wiring up APIs, and polishing the last 5px of a UI until it feels right.",
    "Over the last four years I've worked with early-stage startups and small teams to ship products end-to-end, with a focus on performance, clean architecture, and interfaces people actually enjoy using.",
    "When I'm not shipping code, I'm probably reading about distributed systems, contributing to open source, or breaking my own side projects on purpose.",
  ],
};

export const skills = [
  {
    category: "languages",
    color: "accent",
    items: ["TypeScript", "JavaScript", "Python", "Go", "SQL"],
  },
  {
    category: "frontend",
    color: "teal",
    items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Redux"],
  },
  {
    category: "backend",
    color: "amber",
    items: ["Node.js", "Express", "PostgreSQL", "Redis", "GraphQL"],
  },
  {
    category: "tools",
    color: "rose",
    items: ["Docker", "AWS", "Git", "CI/CD", "Vercel"],
  },
];

export const projects = [
  {
    slug: "01",
    title: "Streamline",
    description:
      "A real-time project management tool with live cursors, kanban boards, and async standups. Built for distributed teams.",
    tech: ["Next.js", "PostgreSQL", "WebSockets", "Tailwind"],
    gradient: "from-accent/40 via-accent-soft/20 to-transparent",
    github: "https://github.com/yourusername/streamline",
    live: "https://streamline-demo.dev",
    featured: true,
  },
  {
    slug: "02",
    title: "Ledger",
    description:
      "Self-hosted personal finance tracker with automated categorization and monthly insights, built as a privacy-first alternative to SaaS tools.",
    tech: ["Go", "React", "SQLite", "Docker"],
    gradient: "from-teal/40 via-teal/10 to-transparent",
    github: "https://github.com/yourusername/ledger",
    live: "https://ledger-demo.dev",
    featured: true,
  },
  {
    slug: "03",
    title: "Constellation",
    description:
      "A visual API explorer that turns OpenAPI specs into an interactive, navigable graph of endpoints and schemas.",
    tech: ["TypeScript", "D3.js", "Node.js"],
    gradient: "from-amber/40 via-amber/10 to-transparent",
    github: "https://github.com/yourusername/constellation",
    live: "https://constellation-demo.dev",
    featured: false,
  },
  {
    slug: "04",
    title: "Pulse",
    description:
      "Lightweight uptime & performance monitoring with Slack alerts, built to be self-hostable in under five minutes.",
    tech: ["Python", "FastAPI", "Redis"],
    gradient: "from-rose/40 via-rose/10 to-transparent",
    github: "https://github.com/yourusername/pulse",
    live: "https://pulse-demo.dev",
    featured: false,
  },
];

export const experience = [
  {
    hash: "a3f9c1e",
    role: "Senior Software Engineer",
    company: "Nimbus Labs",
    period: "2024 — Present",
    branch: "main",
    points: [
      "Led migration of the core platform to a modular Next.js architecture, cutting build times by 40%.",
      "Mentored two junior engineers and introduced a component review process adopted org-wide.",
    ],
  },
  {
    hash: "7d2b8a4",
    role: "Software Engineer",
    company: "Fieldnote",
    period: "2022 — 2024",
    branch: "main",
    points: [
      "Built the billing and subscriptions system handling 10k+ monthly transactions.",
      "Owned the design system used across 3 internal products.",
    ],
  },
  {
    hash: "1c4e6f0",
    role: "Frontend Developer",
    company: "Harbor Studio",
    period: "2021 — 2022",
    branch: "main",
    points: [
      "Shipped client marketing sites and dashboards with a focus on animation and performance.",
    ],
  },
];
