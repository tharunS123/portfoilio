/**
 * Every word on the site comes from this file.
 *
 * Source: Tharun's master resume (Dec 19, 2026). Only lines the resume states
 * are used here. Lines the resume marks as still to confirm were left out
 * rather than softened, so nothing on the site claims more than the resume.
 * The phone number on the resume is deliberately not published.
 */

export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  points: string[];
  stack: string[];
  date: string;
  stats?: { value: string; label: string }[];
  links: Link[];
};

export type Role = {
  title: string;
  org: string;
  via: string;
  dates: string;
  points: string[];
  stack: string[];
};

export const profile = {
  name: "Tharun Kumar Senthilkumar",
  shortName: "Tharun",
  headline: "I build AI applications end to end.",
  intro:
    "Computer Science student at Purdue University. RAG pipelines and backends through The Data Mine, and Aster, an on-device macOS dictation app written in Swift.",
  status: "Looking for Summer 2027 internships and co-ops",
  email: "tharunsenthilkumar308@gmail.com",
  github: "https://github.com/tharunS123",
  githubHandle: "tharunS123",
  linkedin: "https://linkedin.com/in/tharun-kumar-senthilkumar",
  linkedinHandle: "tharun-kumar-senthilkumar",
};

export const education = {
  school: "Purdue University",
  college: "College of Science",
  degree: "Bachelor of Science in Computer Science",
  graduation: "Expected May 2028",
  coursework: [
    "Data Structures & Algorithms",
    "Computer Architecture",
    "Object-Oriented Programming",
    "Multivariate Calculus",
    "Statistics",
  ],
};

export const featuredProjects: Project[] = [
  {
    slug: "aster",
    name: "Aster",
    tagline: "Speak. It\u2019s written.",
    summary:
      "An open-source, on-device dictation app for macOS. Hold a shortcut in any app, and Whisper large-v3-turbo transcribes locally and inserts the text at your cursor. No account, no cloud.",
    points: [
      "Meeting notes and follow-up emails run on-device with Qwen2.5 1.5B through llama.cpp and Apple SpeechAnalyzer, in a strict-local build with one network policy layer.",
      "In-app updates use Ed25519-signed manifests, a self-signed release certificate and a DMG install-and-swap flow.",
      "An adaptive noise-floor gain stops Whisper mode from typing room noise as words, covered by 12 new tests.",
    ],
    stack: ["Swift 6", "SwiftUI", "AppKit", "whisper.cpp", "llama.cpp", "CryptoKit", "GitHub Actions"],
    date: "2026 \u2013 Present",
    stats: [
      { value: "85K", label: "lines of Swift" },
      { value: "2,130", label: "automated tests" },
      { value: "42", label: "architecture decision records" },
      { value: "v0.9.2", label: "public beta" },
    ],
    links: [{ label: "View on GitHub", href: "https://github.com/tharunS123/Aster" }],
  },
  {
    slug: "chief-of-staff",
    name: "Chief of Staff",
    tagline: "One coordinator, eight specialists.",
    summary:
      "An open-source Claude Code skill, /chief-of-staff, that batches clarifying questions, plans work in dependency order, delegates to subagents with structured briefs and checks each result against \u201cDONE WHEN\u201d criteria.",
    points: [
      "Eight specialist subagents (UX, design systems, systems and data architecture, front end, Swift/macOS, voice AI, privacy) share one report-back contract, plus a template for new agents.",
      "A Bash installer (symlink or copy, per-project install, dry run, uninstall) and a Python agent validator that runs in CircleCI and a pre-commit hook.",
    ],
    stack: ["Claude Code", "Markdown agents", "Bash", "Python", "CircleCI"],
    date: "Dec 2026",
    links: [{ label: "View on GitHub", href: "https://github.com/tharunS123/Chief-of-Staff" }],
  },
  {
    slug: "signalist",
    name: "Signalist",
    tagline: "The market, personalized.",
    summary:
      "A stock-market web app with real-time market data, personalized news and AI investment insights, built from reusable React components and a responsive Tailwind CSS interface.",
    points: [],
    stack: ["Next.js", "React", "Tailwind CSS"],
    date: "Sep 2025",
    links: [{ label: "View on GitHub", href: "https://github.com/tharunS123/stockapp" }],
  },
];

/** Chief of Staff's eight subagents, as the resume lists them. */
export const specialists = [
  "UX",
  "Design systems",
  "Systems architecture",
  "Data architecture",
  "Front end",
  "Swift/macOS",
  "Voice AI",
  "Privacy",
];

export const moreProjects: Project[] = [
  {
    slug: "easy-chat",
    name: "Easy Chat",
    tagline: "CS 180 team project",
    summary:
      "A Java social networking app with friends, posts and profiles, built as a team. Clients talk to the server over Java sockets.",
    points: [],
    stack: ["Java", "Sockets"],
    date: "Nov 2024",
    links: [{ label: "GitHub", href: "https://github.com/tharunS123/Easy-Chat" }],
  },
  {
    slug: "portalconnect",
    name: "PortalConnect",
    tagline: "Proof of concept",
    summary:
      "A single-page app with secure sign-in, authentication and authorization through Microsoft Entra ID, typed strictly across its Angular components and services.",
    points: [],
    stack: ["Angular", "TypeScript", "Entra ID"],
    date: "Apr 2023",
    links: [{ label: "GitHub", href: "https://github.com/tharunS123/PortalConnect" }],
  },
];

export const experience: Role[] = [
  {
    title: "Undergraduate Student Researcher",
    org: "Snorkel AI",
    via: "The Data Mine, Purdue University",
    dates: "Aug 2026 \u2013 May 2027",
    points: [
      "Contribute to an AI analytics project with Snorkel AI\u2019s data team, working with SQL, dbt and Snowflake.",
    ],
    stack: ["SQL", "dbt", "Snowflake"],
  },
  {
    title: "Undergraduate Data Science Researcher",
    org: "Corteva Agriscience",
    via: "The Data Mine, Purdue University",
    dates: "Jan 2026 \u2013 May 2026",
    points: [
      "Led backend engineering on an 8-person team building a RAG chatbot that answers Corteva formulation scientists\u2019 questions from internal documents.",
      "Built a 13-node LangGraph pipeline (retrieve, generate, evaluate, then retry or return) with confidence-based routing, a low-confidence fallback and Tavily web search when internal retrieval falls short.",
      "Migrated the backend from Supabase to Azure Database for PostgreSQL: a psycopg client layer and FastAPI endpoints for 7 resources, moving all front-end data access behind the API.",
    ],
    stack: ["LangGraph", "FastAPI", "PostgreSQL", "pgvector", "React", "TypeScript"],
  },
  {
    title: "Undergraduate Data Science Researcher",
    org: "Dream Center Indianapolis",
    via: "The Data Mine, Purdue University",
    dates: "Aug 2025 \u2013 Dec 2025",
    points: [
      "Analyzed participant data for the Poverty to Prosperity program on a 9-student team, measuring how single mothers and ALICE families move from \u201cAt-Risk\u201d to \u201cSelf-Sufficient\u201d.",
      "Built Python visualizations of monthly pay-stub income and government-aid reliance. The team\u2019s analysis found income gains of up to 161% and measurable income and sentiment gains for Cohort 2.",
    ],
    stack: ["Python", "Data visualization"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "Swift", "Java", "C", "SQL", "Bash"],
  },
  {
    group: "Frameworks & AI",
    items: [
      "LangGraph",
      "FastAPI",
      "React",
      "Next.js",
      "Angular",
      "Tailwind CSS",
      "SwiftUI / AppKit",
      "whisper.cpp",
      "llama.cpp",
      "RAG",
    ],
  },
  {
    group: "Data & cloud",
    items: [
      "PostgreSQL",
      "pgvector",
      "Azure Database for PostgreSQL",
      "Supabase",
      "Snowflake",
      "dbt",
      "Microsoft Entra ID",
    ],
  },
  {
    group: "Tools",
    items: ["Docker", "Docker Compose", "Git", "GitHub Actions", "CircleCI", "Claude Code", "Streamlit"],
  },
];

export const leadership = [
  {
    title: "Software Captain",
    org: "FRC Team 2338, Gear It Forward",
    dates: "2023 \u2013 2024",
    text: "Led the software sub-team programming the competition robot with WPILib, using Limelight for vision-based targeting. Ran training for new members and mentored nearby rookie teams at outreach events (15+ volunteer hours).",
  },
  {
    title: "Member",
    org: "National Technical Honor Society",
    dates: "",
    text: "10+ volunteer hours across two years.",
  },
];
